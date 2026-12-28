/* Fixed Semantic SVGs matching PDFs accurately: Training Center, Schema Mapping, Lec 3 HW, Hospital */
(function (DBRef) {
  'use strict';

  function wrapSvg(viewBox, ariaLabel, inner) {
    return '<svg class="diagram-svg" viewBox="' + viewBox + '" role="img" aria-label="' +
      DBRef.escapeHtml(ariaLabel) + '">' + inner + '</svg>';
  }

  DBRef.registerDiagram('trainingCenter', function () {
    var inner = [
      /* Trainee attribute links (separate from Trainer!) */
      '<path class="svg-edge" d="M165 75 L105 32 M165 75 L222 32 M220 96 L282 96"/>',
      /* Trainer attribute links (own phone ellipse!) */
      '<path class="svg-edge" d="M510 75 L455 32 M510 75 L580 32 M565 96 L628 96"/>',
      /* M:N relationship links */
      '<path class="svg-edge" d="M165 120 V160 M165 216 V268 H282"/>',
      '<path class="svg-edge" d="M510 120 V160 M510 216 V268 H402"/>',
      /* Course attribute links */
      '<path class="svg-edge" d="M282 290 L195 316 M402 290 L488 316"/>',
      /* Entities */
      '<rect x="110" y="72" width="110" height="48" class="svg-node"/><text x="165" y="97" class="svg-label">المتدرب</text>',
      '<rect x="455" y="72" width="110" height="48" class="svg-node"/><text x="510" y="97" class="svg-label">المدرب</text>',
      '<rect x="282" y="246" width="120" height="48" class="svg-node"/><text x="342" y="271" class="svg-label">الدورة</text>',
      /* Relationships */
      '<polygon points="165,160 222,188 165,216 108,188" class="svg-rel"/><text x="165" y="188" class="svg-label-sm">يسجل</text>',
      '<polygon points="510,160 567,188 510,216 453,188" class="svg-rel"/><text x="510" y="188" class="svg-label-sm">يدرّب</text>',
      '<text x="148" y="144" class="svg-mono">M</text><text x="242" y="258" class="svg-mono">N</text>',
      '<text x="528" y="144" class="svg-mono">M</text><text x="440" y="258" class="svg-mono">N</text>',
      /* Trainee attrs */
      '<ellipse cx="82" cy="24" rx="58" ry="16" class="svg-attr-key"/><text x="82" y="25" class="svg-label-key">السجل (PK)</text>',
      '<ellipse cx="222" cy="24" rx="58" ry="16" class="svg-attr"/><text x="222" y="25" class="svg-label-sm">الاسم (مركب)</text>',
      '<ellipse cx="322" cy="96" rx="48" ry="19" class="svg-attr-multi"/><ellipse cx="322" cy="96" rx="41" ry="13" class="svg-attr-multi"/>',
      '<text x="322" y="97" class="svg-label-sm">هاتف المتدرب</text>',
      /* Trainer attrs */
      '<ellipse cx="445" cy="24" rx="58" ry="16" class="svg-attr-key"/><text x="445" y="25" class="svg-label-key">رقم المدرب</text>',
      '<ellipse cx="590" cy="24" rx="54" ry="16" class="svg-attr"/><text x="590" y="25" class="svg-label-sm">التخصص</text>',
      '<ellipse cx="645" cy="96" rx="50" ry="19" class="svg-attr-multi"/><ellipse cx="645" cy="96" rx="43" ry="13" class="svg-attr-multi"/>',
      '<text x="645" y="97" class="svg-label-sm">هاتف المدرب</text>',
      /* Course attrs */
      '<ellipse cx="165" cy="322" rx="64" ry="16" class="svg-attr-key"/><text x="165" y="323" class="svg-label-key">رقم الدورة (PK)</text>',
      '<ellipse cx="515" cy="322" rx="62" ry="16" class="svg-attr"/><text x="515" y="323" class="svg-label-sm">عدد الساعات</text>'
    ].join('');
    return wrapSvg('0 0 715 352', 'مخطط ERD لمركز التدريب', inner);
  });

  DBRef.registerDiagram('schemaMapping', function () {
    var inner = [
      '<text x="95" y="24" class="svg-label">القسم</text>',
      '<rect x="40" y="38" width="110" height="34" class="svg-node-alt"/><text x="95" y="56" class="svg-label-key">رقم القسم</text>',
      '<rect x="150" y="38" width="105" height="34" class="svg-node"/><text x="202" y="56" class="svg-label-sm">اسم القسم</text>',
      '<rect x="255" y="38" width="90" height="34" class="svg-node"/><text x="300" y="56" class="svg-label-sm">الهاتف</text>',
      '<text x="95" y="122" class="svg-label">الموظف</text>',
      '<rect x="40" y="136" width="115" height="34" class="svg-node-alt"/><text x="97" y="154" class="svg-label-key">رقم الموظف</text>',
      '<rect x="155" y="136" width="105" height="34" class="svg-node"/><text x="207" y="154" class="svg-label-sm">الاسم الأول</text>',
      '<rect x="260" y="136" width="105" height="34" class="svg-node"/><text x="312" y="154" class="svg-label-sm">اسم العائلة</text>',
      '<rect x="365" y="136" width="120" height="34" class="svg-node-weak"/><text x="425" y="154" class="svg-label-sm">رقم القسم (FK)</text>',
      '<text x="95" y="212" class="svg-label">الهاتف</text>',
      '<rect x="40" y="226" width="135" height="34" class="svg-node-alt"/><text x="107" y="244" class="svg-label-key">رقم الموظف (FK)</text>',
      '<rect x="175" y="226" width="110" height="34" class="svg-node-alt"/><text x="230" y="244" class="svg-label-key">الهاتف</text>',
      '<path class="svg-edge-dashed" d="M95 72 V96 H425 V136"/>',
      '<path class="svg-edge-accent" d="M97 170 V226"/>',
      '<text x="542" y="154" class="svg-label-sm">1:N → FK</text>',
      '<text x="408" y="244" class="svg-label-sm">متعدد القيم → جدول مستقل</text>'
    ].join('');
    return wrapSvg('0 0 610 282', 'مخطط تحويل Schema لتمرين ص6', inner);
  });

  DBRef.registerDiagram('lec3Homework', function () {
    var inner = [
      /* Student attributes (separate from Instructor!) */
      '<path class="svg-edge" d="M135 72 L75 30 M135 72 L195 30 M190 95 L268 95 M310 77 L345 44 M310 113 L345 142"/>',
      /* Instructor attributes */
      '<path class="svg-edge" d="M525 72 L475 30 M525 72 L595 30 M580 95 L635 95"/>',
      /* Relationship links (properly connected to Course!) */
      '<path class="svg-edge" d="M135 120 V162 M135 218 V276 H282"/>',
      '<path class="svg-edge" d="M525 120 V162 M525 218 V276 H402"/>',
      /* Junction box attached cleanly to dashed line */
      '<path class="svg-edge-dashed" d="M192 190 H245 V208"/>',
      '<path class="svg-edge" d="M245 242 V258"/>',
      /* 3 SEPARATE Course attribute links */
      '<path class="svg-edge" d="M298 300 L185 338 M342 300 L342 338 M386 300 L505 338"/>',
      /* Entities */
      '<rect x="80" y="72" width="110" height="48" class="svg-node"/><text x="135" y="97" class="svg-label">الطالب</text>',
      '<rect x="470" y="72" width="110" height="48" class="svg-node"/><text x="525" y="97" class="svg-label">المدرس</text>',
      '<rect x="282" y="252" width="120" height="48" class="svg-node"/><text x="342" y="277" class="svg-label">المادة</text>',
      /* Junction box */
      '<rect x="205" y="208" width="80" height="34" class="svg-node-weak"/><text x="245" y="226" class="svg-label-sm">التسجيل</text>',
      '<text x="245" y="268" class="svg-label-sm">تاريخ + شعبة</text>',
      /* Relationships */
      '<polygon points="135,162 192,190 135,218 78,190" class="svg-rel"/><text x="135" y="190" class="svg-label-sm">يدرس</text>',
      '<polygon points="525,162 582,190 525,218 468,190" class="svg-rel"/><text x="525" y="190" class="svg-label-sm">يُدرّس</text>',
      '<text x="118" y="144" class="svg-mono">M</text><text x="255" y="294" class="svg-mono">N</text>',
      '<text x="542" y="144" class="svg-mono">M</text><text x="430" y="266" class="svg-mono">1</text>',
      /* Student attrs */
      '<ellipse cx="66" cy="22" rx="54" ry="15" class="svg-attr-key"/><text x="66" y="23" class="svg-label-key">رقم الطالب</text>',
      '<ellipse cx="195" cy="22" rx="58" ry="15" class="svg-attr"/><text x="195" y="23" class="svg-label-sm">الاسم / الميلاد</text>',
      '<ellipse cx="298" cy="95" rx="46" ry="16" class="svg-attr"/><text x="298" y="96" class="svg-label-sm">العنوان</text>',
      '<ellipse cx="362" cy="40" rx="34" ry="13" class="svg-attr"/><text x="362" y="41" class="svg-label-sm">الحي</text>',
      '<ellipse cx="366" cy="146" rx="38" ry="13" class="svg-attr"/><text x="366" y="147" class="svg-label-sm">المدينة</text>',
      /* Instructor attrs */
      '<ellipse cx="478" cy="22" rx="54" ry="15" class="svg-attr-key"/><text x="478" y="23" class="svg-label-key">رقم المدرس</text>',
      '<ellipse cx="604" cy="22" rx="50" ry="15" class="svg-attr"/><text x="604" y="23" class="svg-label-sm">التخصص</text>',
      '<ellipse cx="652" cy="95" rx="48" ry="19" class="svg-attr-multi"/><ellipse cx="652" cy="95" rx="41" ry="13" class="svg-attr-multi"/>',
      '<text x="652" y="96" class="svg-label-sm">الهاتف</text>',
      /* 3 SEPARATE Course attrs */
      '<ellipse cx="170" cy="348" rx="56" ry="16" class="svg-attr-key"/><text x="170" y="349" class="svg-label-key">رقم المادة</text>',
      '<ellipse cx="342" cy="348" rx="56" ry="16" class="svg-attr"/><text x="342" y="349" class="svg-label-sm">اسم المادة</text>',
      '<ellipse cx="515" cy="348" rx="62" ry="16" class="svg-attr"/><text x="515" y="349" class="svg-label-sm">عدد الساعات</text>'
    ].join('');
    return wrapSvg('0 0 715 378', 'مخطط وظيفة الجلسة الثالثة ص7', inner);
  });

  DBRef.registerDiagram('hospitalOverview', function () {
    var inner = [
      '<path class="svg-edge" d="M145 62 H265 M375 62 H495 M320 84 V170"/>',
      '<path class="svg-edge" d="M90 84 V170 M155 192 H265"/>',
      '<path class="svg-edge-accent" d="M375 192 H422 M542 192 H590"/>',
      '<rect x="35" y="40" width="110" height="44" class="svg-node"/><text x="90" y="63" class="svg-label">الأطباء</text>',
      '<rect x="265" y="40" width="110" height="44" class="svg-node-alt"/><text x="320" y="63" class="svg-label">الأقسام</text>',
      '<rect x="495" y="40" width="110" height="44" class="svg-node"/><text x="550" y="63" class="svg-label">العاملون</text>',
      '<rect x="265" y="170" width="110" height="44" class="svg-node"/><text x="320" y="193" class="svg-label">المرضى</text>',
      '<rect x="422" y="170" width="120" height="44" class="svg-node-weak"/><text x="482" y="193" class="svg-label-sm">الوصفة (وسيط)</text>',
      '<rect x="590" y="170" width="105" height="44" class="svg-node"/><text x="642" y="193" class="svg-label">الأدوية</text>',
      '<rect x="35" y="170" width="120" height="44" class="svg-node-weak"/><text x="95" y="193" class="svg-label-sm">كشف / إشراف</text>',
      '<text x="205" y="50" class="svg-mono">N:1</text>',
      '<text x="435" y="50" class="svg-mono">1:N</text>',
      '<text x="342" y="130" class="svg-mono">1:N</text>',
      '<text x="210" y="180" class="svg-mono">M:N</text>',
      '<text x="398" y="180" class="svg-mono">1:N</text>',
      '<text x="566" y="180" class="svg-mono">N:1</text>'
    ].join('');
    return wrapSvg('0 0 715 236', 'نظرة إرشادية لقاعدة بيانات مشفى', inner);
  });
})(window.DBRef);
