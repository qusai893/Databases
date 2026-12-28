/* Persistent Soft-Delete, Soft-DROP & Bounded Undo Transaction History */
(function (DBRef) {
  'use strict';

  var MAX_HISTORY = 20;
  var MAX_BYTES = 220000;
  var txState = null;

  function emptyState() {
    return {
      history: [],
      deletedRows: {},
      droppedTables: {},
      dbDropped: false,
      dbDroppedAt: null
    };
  }

  function makeId(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object') return emptyState();
    return {
      history: Array.isArray(raw.history) ? raw.history : [],
      deletedRows: (raw.deletedRows && typeof raw.deletedRows === 'object') ? raw.deletedRows : {},
      droppedTables: (raw.droppedTables && typeof raw.droppedTables === 'object') ? raw.droppedTables : {},
      dbDropped: Boolean(raw.dbDropped),
      dbDroppedAt: raw.dbDroppedAt || null
    };
  }

  function getState() {
    if (txState) return txState;
    if (DBRef.storage) {
      txState = normalizeState(DBRef.storage.getJSON(DBRef.storage.KEYS.TX, null));
    } else {
      txState = emptyState();
    }
    return txState;
  }

  function pruneHistory(st) {
    while (st.history.length > MAX_HISTORY) st.history.shift();
    if (!DBRef.storage || !DBRef.storage.getByteSize) return;
    while (st.history.length > 1 && DBRef.storage.getByteSize(JSON.stringify(st)) > MAX_BYTES) {
      st.history.shift();
    }
  }

  function save() {
    var st = getState();
    pruneHistory(st);
    if (DBRef.storage) {
      DBRef.storage.setJSON(DBRef.storage.KEYS.TX, st);
    }
  }

  function pushHistory(kind, table, summary, payload) {
    var st = getState();
    var txId = makeId('tx');
    st.history.push({
      id: txId,
      kind: kind,
      table: table || null,
      summary: summary || kind,
      ts: new Date().toISOString(),
      payload: payload || {}
    });
    save();
    return txId;
  }

  function recordInsert(table, insertedRows, summary) {
    var cloned = DBRef.cloneDeep(insertedRows || []);
    return pushHistory('INSERT', table, summary || ('INSERT ' + table), { rows: cloned });
  }

  function recordUpdate(table, changes, summary) {
    return pushHistory('UPDATE', table, summary || ('UPDATE ' + table), { changes: DBRef.cloneDeep(changes || []) });
  }

  function softDelete(table, rowsToHide, summary) {
    var st = getState();
    var txId = makeId('del');
    if (!Array.isArray(st.deletedRows[table])) st.deletedRows[table] = [];
    var entryIds = [];
    var now = new Date().toISOString();
    (rowsToHide || []).forEach(function (row) {
      var eid = makeId('row');
      entryIds.push(eid);
      st.deletedRows[table].push({
        id: eid,
        txId: txId,
        deletedAt: now,
        row: DBRef.cloneDeep(row)
      });
    });
    st.history.push({
      id: txId,
      kind: 'DELETE',
      table: table,
      summary: summary || ('DELETE ' + table),
      ts: now,
      payload: { entryIds: entryIds }
    });
    save();
    return txId;
  }

  function restoreDeletedRow(table, entryId, activeDb) {
    var st = getState();
    var bucket = st.deletedRows[table];
    if (!Array.isArray(bucket) || !bucket.length) return false;
    var idx = bucket.findIndex(function (it) { return it.id === entryId; });
    if (idx < 0) return false;
    var entry = bucket[idx];
    if (!Array.isArray(activeDb[table])) return false;
    activeDb[table].push(DBRef.cloneDeep(entry.row));
    bucket.splice(idx, 1);
    if (!bucket.length) delete st.deletedRows[table];
    save();
    return true;
  }

  function restoreAllDeletedRows(table, activeDb) {
    var st = getState();
    var tables = table ? [table] : Object.keys(st.deletedRows);
    var restored = 0;
    tables.forEach(function (tName) {
      var bucket = st.deletedRows[tName];
      if (!Array.isArray(bucket) || !Array.isArray(activeDb[tName])) return;
      bucket.forEach(function (entry) {
        activeDb[tName].push(DBRef.cloneDeep(entry.row));
        restored++;
      });
      delete st.deletedRows[tName];
    });
    if (restored > 0) save();
    return restored;
  }

  function recordCreateTable(table, summary) {
    return pushHistory('CREATE_TABLE', table, summary || ('CREATE ' + table), { table: table });
  }

  function softDropTable(table, rowsSnapshot, schemaMeta, isCustom, summary) {
    var st = getState();
    var now = new Date().toISOString();
    var txId = makeId('drop');
    st.droppedTables[table] = {
      txId: txId,
      droppedAt: now,
      isCustom: Boolean(isCustom),
      schema: DBRef.cloneDeep(schemaMeta || []),
      rows: DBRef.cloneDeep(rowsSnapshot || [])
    };
    st.history.push({
      id: txId,
      kind: 'DROP_TABLE',
      table: table,
      summary: summary || ('DROP TABLE ' + table),
      ts: now,
      payload: { table: table }
    });
    save();
    return txId;
  }

  function restoreTable(table, dbApi) {
    var st = getState();
    var item = st.droppedTables[table];
    if (!item) return false;
    var db = dbApi.get();
    db[table] = DBRef.cloneDeep(item.rows || []);
    if (item.isCustom && dbApi.registerCustomSchema) {
      dbApi.registerCustomSchema(table, DBRef.cloneDeep(item.schema || []));
    }
    delete st.droppedTables[table];
    dbApi.rebuildActiveSchema();
    dbApi.save();
    save();
    return true;
  }

  function softDropDatabase(summary) {
    var st = getState();
    st.dbDropped = true;
    st.dbDroppedAt = new Date().toISOString();
    return pushHistory('DROP_DB', null, summary || 'DROP DATABASE', {});
  }

  function restoreDatabase() {
    var st = getState();
    if (!st.dbDropped) return false;
    st.dbDropped = false;
    st.dbDroppedAt = null;
    save();
    return true;
  }

  function recordReset(prevDb, prevCustomSchema, summary) {
    var serialized = JSON.stringify(prevDb || {});
    if (DBRef.storage && DBRef.storage.getByteSize && DBRef.storage.getByteSize(serialized) > 150000) {
      return null;
    }
    return pushHistory('RESET_DB', null, summary || 'RESET DB', {
      prevDb: DBRef.cloneDeep(prevDb),
      prevCustomSchema: DBRef.cloneDeep(prevCustomSchema || {})
    });
  }

  function removeRowsMatching(list, targets) {
    targets.forEach(function (tRow) {
      var sig = JSON.stringify(tRow);
      for (var i = list.length - 1; i >= 0; i--) {
        if (JSON.stringify(list[i]) === sig) {
          list.splice(i, 1);
          break;
        }
      }
    });
  }

  function undoLast(dbApi) {
    var st = getState();
    if (!st.history.length) return false;
    var entry = st.history.pop();
    var db = dbApi.get();

    if (entry.kind === 'INSERT' && Array.isArray(db[entry.table])) {
      removeRowsMatching(db[entry.table], entry.payload.rows || []);
    } else if (entry.kind === 'UPDATE' && Array.isArray(db[entry.table])) {
      (entry.payload.changes || []).forEach(function (ch) {
        if (ch && ch.prevRow && db[entry.table][ch.index] !== undefined) {
          db[entry.table][ch.index] = DBRef.cloneDeep(ch.prevRow);
        }
      });
    } else if (entry.kind === 'DELETE') {
      var bucket = st.deletedRows[entry.table];
      var idSet = new Set(entry.payload.entryIds || []);
      if (Array.isArray(bucket) && Array.isArray(db[entry.table])) {
        var keep = [];
        bucket.forEach(function (item) {
          if (idSet.has(item.id)) db[entry.table].push(DBRef.cloneDeep(item.row));
          else keep.push(item);
        });
        if (keep.length) st.deletedRows[entry.table] = keep;
        else delete st.deletedRows[entry.table];
      }
    } else if (entry.kind === 'CREATE_TABLE') {
      delete db[entry.table];
      if (dbApi.unregisterCustomSchema) dbApi.unregisterCustomSchema(entry.table);
      dbApi.rebuildActiveSchema();
    } else if (entry.kind === 'DROP_TABLE') {
      restoreTable(entry.table, dbApi);
      dbApi.save();
      save();
      return entry;
    } else if (entry.kind === 'DROP_DB') {
      st.dbDropped = false;
      st.dbDroppedAt = null;
    } else if (entry.kind === 'RESET_DB' && entry.payload && entry.payload.prevDb) {
      dbApi.replaceAll(entry.payload.prevDb, entry.payload.prevCustomSchema || {});
      save();
      return entry;
    }

    dbApi.save();
    save();
    return entry;
  }

  function getTrashCounts() {
    var st = getState();
    var rowCount = 0;
    Object.keys(st.deletedRows).forEach(function (t) {
      rowCount += (st.deletedRows[t] || []).length;
    });
    return {
      rows: rowCount,
      tables: Object.keys(st.droppedTables).length,
      dbDropped: st.dbDropped
    };
  }

  function clearAll() {
    txState = emptyState();
    save();
  }

  DBRef.tx = {
    getState: getState,
    save: save,
    recordInsert: recordInsert,
    recordUpdate: recordUpdate,
    softDelete: softDelete,
    restoreDeletedRow: restoreDeletedRow,
    restoreAllDeletedRows: restoreAllDeletedRows,
    recordCreateTable: recordCreateTable,
    softDropTable: softDropTable,
    restoreTable: restoreTable,
    softDropDatabase: softDropDatabase,
    restoreDatabase: restoreDatabase,
    recordReset: recordReset,
    undoLast: undoLast,
    canUndo: function () { return getState().history.length > 0; },
    getHistory: function () { return getState().history.slice().reverse(); },
    getTrashCounts: getTrashCounts,
    isTableDropped: function (t) { return Object.prototype.hasOwnProperty.call(getState().droppedTables, t); },
    isDbDropped: function () { return Boolean(getState().dbDropped); },
    clearAll: clearAll
  };
})(window.DBRef);
