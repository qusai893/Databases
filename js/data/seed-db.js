/* Unified sample database: 6 PDF core tables + 4 store tables + soft-DROP schema support */
(function (DBRef) {
  'use strict';

  var CORE_SCHEMA = {
    Department: [
      { name: 'DeptID', type: 'INT', pk: true, nullable: false },
      { name: 'DeptName', type: 'VARCHAR(50)', nullable: false }
    ],
    Employee: [
      { name: 'EmpID', type: 'INT', pk: true, nullable: false },
      { name: 'FirstName', type: 'VARCHAR(50)', nullable: false },
      { name: 'Birthday', type: 'DATE', nullable: true },
      { name: 'Sex', type: 'VARCHAR(10)', nullable: true },
      { name: 'Salary', type: 'DECIMAL(10,2)', nullable: true },
      { name: 'DeptID', type: 'INT', fk: 'Department.DeptID', nullable: true },
      { name: 'ManagerID', type: 'INT', fk: 'Employee.EmpID', nullable: true }
    ],
    Children: [
      { name: 'ChildID', type: 'INT', pk: true, nullable: false },
      { name: 'ChildName', type: 'VARCHAR(50)', nullable: false },
      { name: 'Birthday', type: 'DATE', nullable: true },
      { name: 'Sex', type: 'VARCHAR(10)', nullable: true },
      { name: 'EmpID', type: 'INT', fk: 'Employee.EmpID', nullable: false }
    ],
    Students: [
      { name: 'StudentID', type: 'INT', pk: true, nullable: false },
      { name: 'Name', type: 'VARCHAR(50)', nullable: false },
      { name: 'Major', type: 'VARCHAR(50)', nullable: false }
    ],
    Courses: [
      { name: 'CourseID', type: 'INT', pk: true, nullable: false },
      { name: 'CourseName', type: 'VARCHAR(50)', nullable: false }
    ],
    Enrollments: [
      { name: 'StudentID', type: 'INT', pk: true, fk: 'Students.StudentID', nullable: false },
      { name: 'CourseID', type: 'INT', pk: true, fk: 'Courses.CourseID', nullable: false },
      { name: 'Grade', type: 'INT', nullable: true }
    ]
  };

  var CORE_DATA = {
    Department: [
      { DeptID: 10, DeptName: 'Accounting' },
      { DeptID: 20, DeptName: 'Administration' },
      { DeptID: 30, DeptName: 'Finance' },
      { DeptID: 40, DeptName: 'Marketing' }
    ],
    Employee: [
      { EmpID: 1, FirstName: 'Omar', Birthday: '1990-03-08', Sex: 'male', Salary: 4800, DeptID: 10, ManagerID: null },
      { EmpID: 2, FirstName: 'Tarek', Birthday: '1985-09-26', Sex: 'male', Salary: 5000, DeptID: 40, ManagerID: 1 },
      { EmpID: 3, FirstName: 'Somia', Birthday: '2000-06-06', Sex: 'female', Salary: 2300, DeptID: 40, ManagerID: 2 },
      { EmpID: 4, FirstName: 'Hanan', Birthday: '1999-03-02', Sex: 'female', Salary: 10000, DeptID: null, ManagerID: 2 },
      { EmpID: 5, FirstName: 'Joly', Birthday: '1980-03-04', Sex: 'female', Salary: 6000, DeptID: 30, ManagerID: null },
      { EmpID: 6, FirstName: 'Hend', Birthday: '1997-04-30', Sex: 'female', Salary: 2000, DeptID: 30, ManagerID: 5 }
    ],
    Children: [
      { ChildID: 1, ChildName: 'Sahar', Birthday: '2007-03-08', Sex: 'female', EmpID: 1 },
      { ChildID: 2, ChildName: 'Tony', Birthday: '2001-09-26', Sex: 'male', EmpID: 2 },
      { ChildID: 3, ChildName: 'Reham', Birthday: '2024-06-06', Sex: 'female', EmpID: 1 },
      { ChildID: 4, ChildName: 'Lamis', Birthday: '2008-03-02', Sex: 'female', EmpID: 3 },
      { ChildID: 5, ChildName: 'Wasim', Birthday: '2020-03-04', Sex: 'male', EmpID: 4 },
      { ChildID: 6, ChildName: 'hasan', Birthday: '2024-04-30', Sex: 'male', EmpID: 1 },
      { ChildID: 7, ChildName: 'mohammad', Birthday: '2024-04-30', Sex: 'male', EmpID: 3 }
    ],
    Students: [
      { StudentID: 101, Name: 'أحمد', Major: 'معلوماتية' },
      { StudentID: 102, Name: 'سارة', Major: 'معلوماتية' },
      { StudentID: 103, Name: 'محمد سنبل', Major: 'مدنية' }
    ],
    Courses: [
      { CourseID: 10, CourseName: 'قواعد البيانات' },
      { CourseID: 20, CourseName: 'البرمجة' },
      { CourseID: 30, CourseName: 'الرياضيات' }
    ],
    Enrollments: [
      { StudentID: 101, CourseID: 10, Grade: 90 },
      { StudentID: 101, CourseID: 20, Grade: 85 },
      { StudentID: 102, CourseID: 10, Grade: 95 },
      { StudentID: 103, CourseID: 30, Grade: 88 }
    ]
  };

  var BASE_SCHEMA = Object.assign({}, CORE_SCHEMA, DBRef.storeSeed ? DBRef.storeSeed.SCHEMA : {});
  var INITIAL_DATA = Object.assign({}, CORE_DATA, DBRef.storeSeed ? DBRef.storeSeed.INITIAL_DATA : {});

  var activeDb = null;
  var customSchemas = null;
  var activeSchema = {};
  var undoStack = [];

  function loadCustomSchemas() {
    if (customSchemas) return customSchemas;
    if (DBRef.storage) {
      var saved = DBRef.storage.getJSON(DBRef.storage.KEYS.CUSTOM_SCHEMA, {});
      customSchemas = (saved && typeof saved === 'object') ? saved : {};
    } else {
      customSchemas = {};
    }
    return customSchemas;
  }

  function saveCustomSchemas() {
    if (DBRef.storage && customSchemas) {
      DBRef.storage.setJSON(DBRef.storage.KEYS.CUSTOM_SCHEMA, customSchemas);
    }
  }

  function rebuildActiveSchema() {
    var all = Object.assign({}, BASE_SCHEMA, loadCustomSchemas());
    Object.keys(activeSchema).forEach(function (k) { delete activeSchema[k]; });
    Object.keys(all).forEach(function (tName) {
      if (DBRef.tx && DBRef.tx.isTableDropped(tName)) return;
      activeSchema[tName] = all[tName];
    });
    return activeSchema;
  }

  function makeSeedClone() {
    return DBRef.cloneDeep(INITIAL_DATA);
  }

  function migrateLoadedDb(candidate) {
    if (!candidate || typeof candidate !== 'object') return false;
    var coreOk = Object.keys(CORE_DATA).every(function (tName) {
      return Array.isArray(candidate[tName]);
    });
    if (!coreOk) return false;
    /* Auto-hydrate newly added store tables without erasing saved edits */
    Object.keys(INITIAL_DATA).forEach(function (tName) {
      if (DBRef.tx && DBRef.tx.isTableDropped(tName)) return;
      if (!Array.isArray(candidate[tName])) {
        candidate[tName] = DBRef.cloneDeep(INITIAL_DATA[tName]);
      }
    });
    return true;
  }

  function loadDb() {
    if (activeDb) return activeDb;
    loadCustomSchemas();
    if (DBRef.storage) {
      var saved = DBRef.storage.getJSON(DBRef.storage.KEYS.DB, null);
      if (migrateLoadedDb(saved)) {
        activeDb = saved;
        rebuildActiveSchema();
        return activeDb;
      }
    }
    activeDb = makeSeedClone();
    rebuildActiveSchema();
    return activeDb;
  }

  function saveDb() {
    if (DBRef.storage && activeDb) {
      DBRef.storage.setJSON(DBRef.storage.KEYS.DB, activeDb);
    }
    saveCustomSchemas();
  }

  function pushSnapshot() {
    undoStack.push(DBRef.cloneDeep(loadDb()));
    if (undoStack.length > 15) undoStack.shift();
  }

  function replaceAll(newDb, newCustom) {
    activeDb = DBRef.cloneDeep(newDb);
    customSchemas = DBRef.cloneDeep(newCustom || {});
    rebuildActiveSchema();
    saveDb();
  }

  function undo() {
    if (DBRef.tx && DBRef.tx.canUndo()) {
      return Boolean(DBRef.tx.undoLast(DBRef.db));
    }
    if (undoStack.length === 0) return false;
    activeDb = undoStack.pop();
    saveDb();
    return true;
  }

  function resetDb() {
    var prevDb = DBRef.cloneDeep(loadDb());
    var prevCustom = DBRef.cloneDeep(loadCustomSchemas());
    if (DBRef.tx) {
      DBRef.tx.clearAll();
      DBRef.tx.recordReset(prevDb, prevCustom, 'RESET DB');
    } else {
      pushSnapshot();
    }
    activeDb = makeSeedClone();
    customSchemas = {};
    rebuildActiveSchema();
    saveDb();
    return activeDb;
  }

  function resolveTableName(name, includeDropped) {
    var lower = String(name || '').toLowerCase();
    var source = includeDropped ? Object.assign({}, BASE_SCHEMA, loadCustomSchemas()) : activeSchema;
    var names = Object.keys(source);
    for (var i = 0; i < names.length; i++) {
      if (names[i].toLowerCase() === lower) return names[i];
    }
    return null;
  }

  function getColumns(tableName) {
    var real = resolveTableName(tableName, true);
    var map = Object.assign({}, BASE_SCHEMA, loadCustomSchemas());
    return real && map[real] ? map[real].map(function (c) { return c.name; }) : [];
  }

  function registerCustomSchema(tableName, cols) {
    loadCustomSchemas()[tableName] = DBRef.cloneDeep(cols);
    rebuildActiveSchema();
    saveCustomSchemas();
  }

  function unregisterCustomSchema(tableName) {
    delete loadCustomSchemas()[tableName];
    rebuildActiveSchema();
    saveCustomSchemas();
  }

  rebuildActiveSchema();

  DBRef.db = {
    SCHEMA: activeSchema,
    BASE_SCHEMA: BASE_SCHEMA,
    INITIAL_DATA: INITIAL_DATA,
    get: loadDb,
    save: saveDb,
    replaceAll: replaceAll,
    rebuildActiveSchema: rebuildActiveSchema,
    pushSnapshot: pushSnapshot,
    undo: undo,
    canUndo: function () { return (DBRef.tx && DBRef.tx.canUndo()) || undoStack.length > 0; },
    reset: resetDb,
    resolveTableName: resolveTableName,
    getColumns: getColumns,
    getCustomSchemas: loadCustomSchemas,
    isCustomTable: function (t) { return Object.prototype.hasOwnProperty.call(loadCustomSchemas(), t); },
    registerCustomSchema: registerCustomSchema,
    unregisterCustomSchema: unregisterCustomSchema,
    makeSeedClone: makeSeedClone
  };
})(window.DBRef);
