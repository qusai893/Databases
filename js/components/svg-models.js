/* Semantic theme-aware inline SVGs: Hierarchical, Network, ERD Symbols, Cardinalities, Participation */
(function (DBRef) {
  'use strict';

  function wrapSvg(viewBox, ariaLabel, inner) {
    return '<svg class="diagram-svg" viewBox="' + viewBox + '" role="img" aria-label="' +
      DBRef.escapeHtml(ariaLabel) + '">' + inner + '</svg>';
  }

  DBRef.registerDiagram('hierarchical', function () {
    var inner = [
      '<path class="svg-edge" d="M300 58 V92 M115 92 H485 M115 92 V112 M300 92 V112 M485 92 V112"/>',
      '<path class="svg-edge" d="M115 152 V175 M68 175 H162 M68 175 V192 M162 175 V192"/>',
      '<path class="svg-edge" d="M300 152 V175 M253 175 H347 M253 175 V192 M347 175 V192"/>',
      '<path class="svg-edge" d="M485 152 V175 M438 175 H532 M438 175 V192 M532 175 V192"/>',
      '<rect x="215" y="18" width="170" height="40" rx="6" class="svg-node-alt"/>',
      '<text x="300" y="39" class="svg-mono">Root (Parent)</text>',
      '<rect x="55" y="112" width="120" height="40" rx="6" class="svg-node"/>',
      '<text x="115" y="133" class="svg-label">إدارة 1</text>',
      '<rect x="240" y="112" width="120" height="40" rx="6" class="svg-node"/>',
      '<text x="300" y="133" class="svg-label">إدارة 2</text>',
      '<rect x="425" y="112" width="120" height="40" rx="6" class="svg-node"/>',
      '<text x="485" y="133" class="svg-label">إدارة 3</text>',
      '<rect x="30" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="68" y="210" class="svg-label-sm">قسم أ</text>',
      '<rect x="124" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="162" y="210" class="svg-label-sm">قسم ب</text>',
      '<rect x="215" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="253" y="210" class="svg-label-sm">قسم ج</text>',
      '<rect x="309" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="347" y="210" class="svg-label-sm">قسم د</text>',
      '<rect x="400" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="438" y="210" class="svg-label-sm">قسم هـ</text>',
      '<rect x="494" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="532" y="210" class="svg-label-sm">قسم و</text>'
    ].join('');
    return wrapSvg('0 0 600 245', 'مخطط قاعدة بيانات هرمية', inner);
  });

  DBRef.registerDiagram('network', function () {
    var inner = [
      '<path class="svg-edge-accent" d="M165 82 L275 152"/>',
      '<path class="svg-edge-accent" d="M435 82 L325 152"/>',
      '<rect x="75" y="34" width="180" height="48" rx="6" class="svg-node-alt"/>',
      '<text x="165" y="58" class="svg-mono">Department A</text>',
      '<rect x="345" y="34" width="180" height="48" rx="6" class="svg-node-alt"/>',
      '<text x="435" y="58" class="svg-mono">Project X</text>',
      '<rect x="210" y="152" width="180" height="48" rx="6" class="svg-node"/>',
      '<text x="300" y="176" class="svg-mono">Employee E1</text>',
      '<text x="180" y="124" class="svg-mono">Belongs_To</text>',
      '<text x="422" y="124" class="svg-mono">Works_On</text>'
    ].join('');
    return wrapSvg('0 0 600 220', 'مخطط قاعدة بيانات شبكية', inner);
  });

  DBRef.registerDiagram('erdSymbols', function () {
    var inner = [
      /* Row 1: Entity & Weak Entity */
      '<rect x="30" y="22" width="130" height="44" class="svg-node"/>',
      '<text x="95" y="84" class="svg-label-sm">كيان قوي (Entity)</text>',
      '<rect x="195" y="22" width="130" height="44" class="svg-node-weak"/>',
      '<rect x="202" y="29" width="116" height="30" class="svg-node-weak"/>',
      '<text x="260" y="84" class="svg-label-sm">كيان ضعيف (Weak)</text>',
      /* Relationship & Identifying */
      '<polygon points="425,14 485,44 425,74 365,44" class="svg-rel"/>',
      '<text x="425" y="88" class="svg-label-sm">علاقة (Relationship)</text>',
      '<polygon points="585,12 648,44 585,76 522,44" class="svg-node-weak"/>',
      '<polygon points="585,20 634,44 585,68 536,44" class="svg-node-weak"/>',
      '<text x="585" y="90" class="svg-label-sm">علاقة معرّفة</text>',
      /* Row 2: Attributes */
      '<ellipse cx="95" cy="145" rx="60" ry="26" class="svg-attr"/>',
      '<text x="95" y="146" class="svg-label-sm">صفة بسيطة</text>',
      '<ellipse cx="260" cy="145" rx="60" ry="26" class="svg-attr-key"/>',
      '<text x="260" y="146" class="svg-label-key">مفتاحية (Key)</text>',
      '<ellipse cx="425" cy="145" rx="62" ry="28" class="svg-attr-multi"/>',
      '<ellipse cx="425" cy="145" rx="54" ry="21" class="svg-attr-multi"/>',
      '<text x="425" y="146" class="svg-label-sm">متعددة القيم</text>',
      '<ellipse cx="585" cy="145" rx="60" ry="26" class="svg-attr-derived"/>',
      '<text x="585" y="146" class="svg-label-sm">صفة مشتقة</text>'
    ].join('');
    return wrapSvg('0 0 680 198', 'رموز مخطط ERD القياسية الثمانية', inner);
  });

  DBRef.registerDiagram('cardinalities', function () {
    var inner = [
      /* 1:1 */
      '<line x1="150" y1="45" x2="265" y2="45" class="svg-edge"/>',
      '<line x1="355" y1="45" x2="470" y2="45" class="svg-edge"/>',
      '<rect x="50" y="25" width="110" height="40" class="svg-node"/><text x="105" y="46" class="svg-label">مستخدم</text>',
      '<polygon points="310,18 360,45 310,72 260,45" class="svg-rel"/><text x="310" y="46" class="svg-label-sm">يملك</text>',
      '<rect x="460" y="25" width="110" height="40" class="svg-node"/><text x="515" y="46" class="svg-label">إعدادات</text>',
      '<text x="210" y="34" class="svg-mono">1</text><text x="410" y="34" class="svg-mono">1</text>',
      /* 1:N */
      '<line x1="150" y1="120" x2="265" y2="120" class="svg-edge"/>',
      '<line x1="355" y1="120" x2="470" y2="120" class="svg-edge"/>',
      '<rect x="50" y="100" width="110" height="40" class="svg-node"/><text x="105" y="121" class="svg-label">قسم</text>',
      '<polygon points="310,93 360,120 310,147 260,120" class="svg-rel"/><text x="310" y="121" class="svg-label-sm">يضم</text>',
      '<rect x="460" y="100" width="110" height="40" class="svg-node"/><text x="515" y="121" class="svg-label">موظف</text>',
      '<text x="210" y="109" class="svg-mono">1</text><text x="410" y="109" class="svg-mono">N</text>',
      /* M:N */
      '<line x1="150" y1="195" x2="265" y2="195" class="svg-edge"/>',
      '<line x1="355" y1="195" x2="470" y2="195" class="svg-edge"/>',
      '<rect x="50" y="175" width="110" height="40" class="svg-node"/><text x="105" y="196" class="svg-label">طالب</text>',
      '<polygon points="310,168 360,195 310,222 260,195" class="svg-rel"/><text x="310" y="196" class="svg-label-sm">يدرس</text>',
      '<rect x="460" y="175" width="110" height="40" class="svg-node"/><text x="515" y="196" class="svg-label">مادة</text>',
      '<text x="210" y="184" class="svg-mono">M</text><text x="410" y="184" class="svg-mono">N</text>'
    ].join('');
    return wrapSvg('0 0 620 238', 'أنواع العلاقات 1:1 و 1:N و M:N', inner);
  });

  DBRef.registerDiagram('participation', function () {
    var inner = [
      /* Total Participation (double line) */
      '<line x1="165" y1="45" x2="265" y2="45" class="svg-edge-accent"/>',
      '<line x1="165" y1="53" x2="265" y2="53" class="svg-edge-accent"/>',
      '<line x1="360" y1="49" x2="460" y2="49" class="svg-edge"/>',
      '<rect x="55" y="29" width="110" height="40" class="svg-node"/><text x="110" y="50" class="svg-label">موظف</text>',
      '<polygon points="312,22 365,49 312,76 260,49" class="svg-rel"/><text x="312" y="50" class="svg-label-sm">يعمل في</text>',
      '<rect x="460" y="29" width="110" height="40" class="svg-node"/><text x="515" y="50" class="svg-label">قسم</text>',
      '<text x="212" y="28" class="svg-label-sm">اشتراك كلي (خط مزدوج)</text>',
      /* Partial Participation (single line) */
      '<line x1="165" y1="138" x2="260" y2="138" class="svg-edge"/>',
      '<line x1="365" y1="138" x2="460" y2="138" class="svg-edge"/>',
      '<rect x="55" y="118" width="110" height="40" class="svg-node"/><text x="110" y="139" class="svg-label">موظف</text>',
      '<polygon points="312,111 365,138 312,165 260,138" class="svg-rel"/><text x="312" y="139" class="svg-label-sm">يدير</text>',
      '<rect x="460" y="118" width="110" height="40" class="svg-node"/><text x="515" y="139" class="svg-label">قسم</text>',
      '<text x="212" y="117" class="svg-label-sm">اشتراك جزئي (خط مفرد)</text>'
    ].join('');
    return wrapSvg('0 0 620 185', 'قيود الاشتراك الكلي والجزئي', inner);
  });
})(window.DBRef);
