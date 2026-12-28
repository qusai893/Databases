/* Lecture 7: Joining Tables — INNER/LEFT/RIGHT/FULL/SELF + all 4 exercises (PDF #1 — 10 pages) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec07',
    order: 7,
    shortTitle: '٧. ربط JOIN',
    title: 'الجلسة السابعة: ربط الجداول (Joining Tables)',
    subtitle: 'INNER, LEFT, RIGHT, FULL OUTER, SELF JOIN، الأسماء المستعارة، ومقارنة بصرية حية',
    meta: { pages: '10 صفحات', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'فهم سبب ربط الجداول عبر المفاتيح المشتركة وكلمة ON والأسماء المستعارة Alias.',
      'التمييز البصري والعملي التام بين INNER و LEFT و RIGHT و FULL JOIN.',
      'إتقان ربط الجدول بنفسه (SELF JOIN) وتمثيل علاقة الموظف بالمدير.',
      'حل تمارين الجلسة السابعة الأربعة وشرح سبب اختيار نوع الربط لكل سؤال.'
    ],
    sections: [
      {
        id: 'l7-concept-alias',
        title: '1. مفهوم الربط (JOIN) وقاعدة Alias',
        badge: 'note',
        blocks: [
          {
            type: 'p',
            text: 'تُوزَّع البيانات في القواعد العلائقية على عدة جداول لمنع التكرار؛ ويجمع الربط (JOIN) بيانات جدولين أو أكثر بناءً على حقل مشترك (غالباً PK في جدول وFK في الآخر) عبر شرط ON.'
          },
          {
            type: 'code',
            label: 'الصيغة العامة مع الأسماء المستعارة Alias (ص2–3)',
            lang: 'sql',
            runnable: false,
            code: 'SELECT a.column1, b.column2\nFROM Table1 a  join_type  Table2 b\nON a.Shared_column = b.Shared_column;'
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظات تدقيق وتوحيد بيانات الجلسة 7 (ص4–5)',
            text: '1) كُتب جنس البنات خطأً إملائياً famale في جدول Children؛ صححناه إلى female في المحاكي. 2) غاب عمود Salary عن جدول الموظفين في ص4 رغم ظهوره بتمرين ص9؛ فوحّدناه مع جدول الجلسة 6 لتعمل كل الاستعلامات معاً. 3) تفاوت إملاء MangerID/ManagerID و Somia/Samia.'
          }
        ]
      },
      {
        id: 'l7-interactive-viz',
        title: '2. مقارنة بصرية تفاعلية لأنواع JOIN',
        badge: 'extra',
        blocks: [
          {
            type: 'joinViz'
          },
          {
            type: 'table',
            caption: 'ملخص الفروقات بين أنواع الربط الخمسة',
            headers: ['النوع', 'ما الصفوف التي يعيدها؟', 'نتيجة جدولينا', 'أين يظهر NULL؟'],
            rows: [
              ['INNER JOIN', 'الصفوف المتطابقة في الجدولين فقط', '5 صفوف (تختفي Hanan وAdministration)', 'لا يظهر لعدم التطابق'],
              ['LEFT JOIN', 'كل صفوف الجدول الأيسر + المطابق من الأيمن', '6 صفوف (تظهر Hanan)', 'في عمود DeptName لـ Hanan'],
              ['RIGHT JOIN', 'كل صفوف الجدول الأيمن + المطابق من الأيسر', '6 صفوف (يظهر Administration)', 'في عمود FirstName لـ Administration'],
              ['FULL JOIN', 'كل صفوف الجدولين مطابقةً وغير مطابقة', '7 صفوف (الكل)', 'في كلا الجانبين عند غياب المطابقة'],
              ['SELF JOIN', 'ربط الجدول بنفسه باستخدام اسمين مستعارين', '6 صفوف (الموظف ومديره)', 'لمن لا يوجد له مدير (Omar و Joly)']
            ]
          }
        ]
      },
      {
        id: 'l7-outer-null',
        title: '3. ماذا يعني NULL في الربط الخارجي؟',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'في INNER JOIN إذا لم يجد السجل مقابلاً في الجدول الآخر يُحذف من النتيجة (لهذا اختفت Hanan لأن DeptID لديها فارغ، واختفى قسم Administration لأنه بلا موظفين). أما في الربط الخارجي (LEFT/RIGHT/FULL) فيُحتفظ بالسجل غير المتطابق وتُمْلأ أعمدة الجدول المقابل بقيمة NULL لإخبارك صراحةً: «لا يوجد سجل مقابل هنا».'
          },
          {
            type: 'code',
            label: 'الربط الداخلي مقابل الخارجي (ص5–8)',
            lang: 'sql',
            runnable: true,
            code: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nFULL JOIN Department d ON e.DeptID = d.DeptID;'
          }
        ]
      },
      {
        id: 'l7-self-join',
        title: '4. الربط الذاتي (SELF JOIN)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'المدير في جدول Employee هو موظف موجود في الجدول نفسه! نكتب اسم الجدول مرتين بأسماء مستعارة مختلفة (Emp للموظف، mgr للمدير) ليعامله المحرك كجدولين مستقلين.'
          },
          {
            type: 'code',
            label: 'عرض اسم الموظف ومديره (ص9) مع أفضل ممارسة لـ Alias',
            lang: 'sql',
            runnable: true,
            code: 'SELECT Emp.FirstName AS EmployeeName,\n       mgr.FirstName AS ManagerName\nFROM Employee Emp\nLEFT JOIN Employee mgr ON Emp.ManagerID = mgr.EmpID;'
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'لماذا استخدمنا LEFT JOIN وليس INNER JOIN هنا؟',
            text: 'لأن Omar و Joly ليس لهما مدير (ManagerID = NULL). لو استخدمنا INNER JOIN لاختفيا من القائمة! واستخدام AS يميّز العمودين بدلاً من ظهور عمودين بنفس الاسم FirstName كما في لقطة ص9.'
          }
        ]
      },
      {
        id: 'l7-exercises',
        title: '5. تمارين الجلسة السابعة الأربعة (ص9–10)',
        badge: 'note',
        blocks: [
          {
            type: 'disclosure',
            summary: 'التمرين 1: مجموع رواتب الموظفين في كل قسم',
            blocks: [
              { type: 'p', text: 'التفكير: نحتاج اسم القسم من Department والراتب من Employee. استخدم المصدر LEFT JOIN فظهرت مجموعة NULL لـ Hanan (10000) ولم يظهر قسم Administration الفارغ. لإظهار كل الأقسام أيضاً استخدم RIGHT أو FULL JOIN.' },
              { type: 'code', label: 'حل المصدر (ص9)', lang: 'sql', runnable: true, code: 'SELECT d.DeptName, SUM(e.Salary) AS TotalSalary\nFROM Employee e\nLEFT JOIN Department d ON e.DeptID = d.DeptID\nGROUP BY d.DeptName;' }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 2: الموظفون الذين لديهم ولد اسمه وسيم',
            blocks: [
              { type: 'p', text: 'التفكير: نربط Employee مع Children بـ INNER JOIN لأن المطلوب من لديهم ولد فقط، ثم نصفّي ChildName = \'wasim\' (تعمل غير حساسة لحالة الأحرف في SQL Server فتطابق Wasim ← Hanan).' },
              { type: 'code', label: 'حل المصدر (ص9)', lang: 'sql', runnable: true, code: "SELECT e.FirstName\nFROM Employee e\nINNER JOIN Children c ON e.EmpID = c.EmpID\nWHERE c.ChildName = 'wasim';" }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 3: الأبناء الذكور لموظفي قسم التسويق (ربط 3 جداول)',
            blocks: [
              { type: 'p', text: 'التفكير: القسم في Department والأبناء في Children ولا رابط مباشراً بينهما، لذا نربط عبر الجسر Employee! ثم نضيف شرطَي c.Sex = \'male\' و d.DeptName = \'marketing\'. النتيجة: Tony (Tarek) و mohammad (Somia).' },
              { type: 'code', label: 'حل المصدر (ص10)', lang: 'sql', runnable: true, code: "SELECT c.ChildName, e.FirstName\nFROM Department d\nINNER JOIN Employee e ON e.DeptID = d.DeptID\nINNER JOIN Children c ON e.EmpID = c.EmpID\nWHERE c.Sex = 'male' AND d.DeptName = 'marketing';" }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 4: أسماء وأعداد أولاد الموظفين (مع تنبيه INNER مقابل LEFT)',
            blocks: [
              { type: 'p', text: 'استخدم المصدر INNER JOIN فأظهر 4 موظفين فقط (Omar: 3، Somia: 2، Tarek: 1، Hanan: 1) واستبعد Joly و Hend. لإظهار جميع الموظفين مع العدد 0 لمن لا أولاد له، نغيّر إلى LEFT JOIN مع COUNT(c.ChildID) وليس COUNT(*)!' },
              { type: 'code', label: 'الحل المحسّن بـ LEFT JOIN', lang: 'sql', runnable: true, code: 'SELECT e.FirstName, COUNT(c.ChildID) AS child_num\nFROM Employee e\nLEFT JOIN Children c ON e.EmpID = c.EmpID\nGROUP BY e.FirstName\nORDER BY child_num DESC;' }
            ]
          }
        ]
      }
    ],
    commonErrors: [
      'نسيان شرط ON أو عكس الحقلين في SELF JOIN.',
      'استخدام نفس الاسم المستعار مرتين في SELF JOIN.',
      'استخدام COUNT(*) مع LEFT JOIN عند حساب الأبناء فتظهر النتيجة 1 بدلاً من 0!'
    ],
    summary: [
      'INNER يعيد المتطابق فقط؛ LEFT يحفظ الأيسر؛ RIGHT يحفظ الأيمن؛ FULL يحفظ الكل.',
      'NULL في الربط الخارجي يعني عدم وجود سجل مطابق في الجدول المقابل.',
      'SELF JOIN يتطلب اسمين مستعارين مختلفين للجدول نفسه ويفضّل تسمية الأعمدة بـ AS.'
    ]
  });
})(window.DBRef);
