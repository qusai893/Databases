/* Lecture 6: Aggregates, GROUP BY, HAVING, ORDER BY + all 8 exercises (PDF #2 — 10 pages) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec06',
    order: 6,
    shortTitle: '٦. التجميع',
    title: 'الجلسة السادسة: التوابع الجامعة وتجميع البيانات',
    subtitle: 'AVG, MAX, MIN, SUM, COUNT، GROUP BY، HAVING، ORDER BY، والتمارين الثمانية',
    meta: { pages: '10 صفحات', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'التمييز الدقيق بين COUNT(*) و COUNT(col) و COUNT(DISTINCT col).',
      'تطبيق القاعدة الذهبية لـ GROUP BY وتصحيح أخطاء الأعمدة غير المجمّعة.',
      'التفريق القاطع بين WHERE و HAVING ومتى يُستخدم كل منهما.',
      'ترتيب النتائج بـ ORDER BY وحل تمارين الجلسة الثمانية بخطوات منطقية.'
    ],
    sections: [
      {
        id: 'l6-aggregates',
        title: '1. التوابع الجامعة (Aggregate Functions)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تحسب التوابع الجامعة قيمة تلخيصية واحدة على مجموعة من الصفوف داخل SELECT أو HAVING:'
          },
          {
            type: 'table',
            caption: 'مقارنة التوابع الجامعة (على جدول Employee — 6 صفوف)',
            headers: ['التابع', 'الوظيفة وسلوك NULL', 'النتيجة على بياناتنا'],
            rows: [
              ['AVG(Salary)', 'المتوسط الحسابي (يتجاهل NULL)', '5016.67'],
              ['MAX(Salary)', 'أكبر قيمة (يتجاهل NULL)', '10000'],
              ['MIN(Salary)', 'أصغر قيمة (يتجاهل NULL)', '2000'],
              ['SUM(Salary)', 'مجموع القيم (يتجاهل NULL)', '30100'],
              ['COUNT(*)', 'إجمالي كل الصفوف بما فيها NULL والمكرر', '6'],
              ['COUNT(DeptID)', 'عدد القيم غير الفارغة NOT NULL فقط (حنان مستبعدة)', '5'],
              ['COUNT(DISTINCT DeptID)', 'عدد القيم الفريدة غير الفارغة (10، 30، 40)', '3']
            ]
          },
          {
            type: 'code',
            label: 'مقارنة الأنواع الثلاثة لـ COUNT في استعلام واحد',
            lang: 'sql',
            runnable: true,
            code: 'SELECT COUNT(*) AS TotalRows,\n       COUNT(DeptID) AS NonNullDepts,\n       COUNT(DISTINCT DeptID) AS UniqueDepts\nFROM Employee;'
          }
        ]
      },
      {
        id: 'l6-order-syntax',
        title: '2. الترتيب الصحيح لكتابة SELECT',
        badge: 'note',
        blocks: [
          {
            type: 'code',
            label: 'الصيغة العامة (مع تصحيح القوس الزائد في Having [condition]] بص3)',
            lang: 'sql',
            runnable: false,
            code: 'SELECT * / Field1 [AS alias], ...\nFROM Table_name [T_Alias]\n[WHERE condition]\n[GROUP BY field1, field2, ...]\n[HAVING condition]\n[ORDER BY field [ASC | DESC]];'
          },
          {
            type: 'p',
            text: 'يحفظ SQL ترتيب الكتابة الصارم أعلاه، لكنه ينفّذ منطقياً بالترتيب: FROM ← WHERE ← GROUP BY ← HAVING ← SELECT ← ORDER BY. لذلك لا يمكن استخدام Alias مُعرّف في SELECT داخل WHERE أو GROUP BY، لكن يمكن استخدامه في ORDER BY!'
          }
        ]
      },
      {
        id: 'l6-groupby',
        title: '3. التجميع (GROUP BY) والقاعدة الذهبية',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تُقسّم GROUP BY الصفوف المتشابهة في مجموعات لتطبيق التوابع الجامعة على كل مجموعة على حدة.'
          },
          {
            type: 'code',
            label: 'مجموع رواتب الموظفين في كل قسم (ص4)',
            lang: 'sql',
            runnable: true,
            code: 'SELECT DeptID, SUM(Salary) AS total_salary\nFROM Employee\nGROUP BY DeptID;'
          },
          {
            type: 'table',
            caption: 'النتيجة المطابقة للقطة المصدر ص4',
            headers: ['DeptID', 'total_salary'],
            rows: [
              ['NULL', '10000'],
              ['10', '4800'],
              ['30', '8000'],
              ['40', '7300']
            ]
          },
          {
            type: 'callout',
            variant: 'danger',
            title: 'القاعدة الذهبية (ص5) — خطأ شائع جداً في الامتحان!',
            text: 'أي حقل يظهر في SELECT خارج تابع جامع يجب وجوباً أن يُذكر داخل GROUP BY. الاستعلام: SELECT DeptID, FirstName, COUNT(*) FROM Employee GROUP BY DeptID؛ يُعطي خطأً لأن FirstName غير مجمّع. التصحيح: إما إضافة FirstName لـ GROUP BY أو حذفه من SELECT.'
          }
        ]
      },
      {
        id: 'l6-where-vs-having',
        title: '4. HAVING والفرق الجوهري بينها وبين WHERE',
        badge: 'source',
        blocks: [
          {
            type: 'table',
            caption: 'مقارنة WHERE و HAVING',
            headers: ['وجه المقارنة', 'WHERE', 'HAVING'],
            rows: [
              ['ماذا تصفّي؟', 'الصفوف الفردية قبل التجميع', 'المجموعات الناتجة بعد GROUP BY'],
              ['التوابع الجامعة (SUM/AVG)', 'غير مسموحة أبداً فيها', 'مسموحة وهي استخدامها الأساسي'],
              ['الأداء', 'أسرع لتقليص البيانات باكراً', 'تأتي بعد تكلفة التجميع']
            ]
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'تحسين أداء لمثال ص4',
            text: 'كتب المصدر HAVING DeptID IS NOT NULL لإخفاء مجموعة القسم الفارغ. النتيجة صحيحة، لكن الأفضل أداءً كتابة WHERE DeptID IS NOT NULL لتصفية الصفوف قبل عملية التجميع أصلاً.'
          },
          {
            type: 'code',
            label: 'الأقسام التي يتجاوز متوسط رواتبها 2500 (ص5)',
            lang: 'sql',
            runnable: true,
            code: 'SELECT DeptID, AVG(Salary) AS AvgSalary\nFROM Employee\nGROUP BY DeptID\nHAVING AVG(Salary) > 2500;'
          }
        ]
      },
      {
        id: 'l6-orderby',
        title: '5. الترتيب (ORDER BY)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'يُرتب ORDER BY النتيجة النهائية تصاعدياً (ASC وهو الافتراضي) أو تنازلياً (DESC)، ويمكن الترتيب بأكثر من عمود (مثل: ORDER BY DeptID ASC, Salary DESC).'
          },
          {
            type: 'code',
            label: 'مثال ص6: عدد موظفي كل قسم (أكثر من موظف) تنازلياً',
            lang: 'sql',
            runnable: true,
            code: 'SELECT DeptID, COUNT(*) AS Empl_Count\nFROM Employee\nGROUP BY DeptID\nHAVING COUNT(*) > 1\nORDER BY Empl_Count DESC;'
          }
        ]
      },
      {
        id: 'l6-exercises',
        title: '6. تمارين الجلسة السادسة الثمانية (ص7–10)',
        badge: 'note',
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظات تدقيق على بيانات وصور تمارين ص7–10',
            text: 'استخدم النص عبارتي «القسم 1» و«القسم 3» بينما الكود والجدول يستخدمان 10 و30. كما أن لقطتَي نتيجة تمرين 3 و5 في PDF مأخوذتان من نسخة بيانات قديمة تختلف عن جدول ص7 (حيث يظهر DeptID=20 وSalary=4800 لطارق). هنا كل الحلول متوافقة مع جدول ص7 الموحّد.'
          },
          {
            type: 'disclosure',
            summary: 'التمرين 1–4 (التصفية الأساسية، المجال، IN، وLIKE)',
            blocks: [
              { type: 'p', text: '1) موظفو القسم 10: تصفية بسيطة على DeptID = 10.' },
              { type: 'code', label: 'التمرين 1', lang: 'sql', runnable: true, code: 'SELECT * FROM Employee WHERE DeptID = 10;' },
              { type: 'p', text: '2) أسماء وأرقام من راتبه بين 2000 و5000 مرتبين أبجدياً.' },
              { type: 'code', label: 'التمرين 2', lang: 'sql', runnable: true, code: 'SELECT FirstName, EmpID FROM Employee\nWHERE Salary BETWEEN 2000 AND 5000\nORDER BY FirstName;' },
              { type: 'p', text: '3) موظفو الأرقام 1 أو 2 أو 4.' },
              { type: 'code', label: 'التمرين 3', lang: 'sql', runnable: true, code: 'SELECT * FROM Employee WHERE EmpID IN (1, 2, 4);' },
              { type: 'p', text: '4) من ينتهي اسمه بحرف a (Somia).' },
              { type: 'code', label: 'التمرين 4', lang: 'sql', runnable: true, code: "SELECT * FROM Employee WHERE FirstName LIKE '%a';" }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 5–8 (النمط _a%، المكافأة، HAVING، وعدد المدراء)',
            blocks: [
              { type: 'p', text: '5) ثاني حرف a (طلب النص الاسم والراتب بينما كتب كود PDF النجمة SELECT *).' },
              { type: 'code', label: 'التمرين 5 (مطابق للنص المطلوب)', lang: 'sql', runnable: true, code: "SELECT FirstName, Salary FROM Employee WHERE FirstName LIKE '_a%';" },
              { type: 'p', text: '6) رواتب القسم 30 بعد مكافأة 9% (Joly: 6540، Hend: 2180).' },
              { type: 'code', label: 'التمرين 6', lang: 'sql', runnable: true, code: 'SELECT FirstName, Salary * 1.09 AS AfterBonus FROM Employee WHERE DeptID = 30;' },
              { type: 'p', text: '7) مجموع رواتب الأقسام عدا 10 والأكبر من 6000 تصاعدياً. انتبه: WHERE DeptID <> 10 تستبعد NULL (حنان) تلقائياً!' },
              { type: 'code', label: 'التمرين 7', lang: 'sql', runnable: true, code: 'SELECT DeptID, SUM(Salary) AS Total_salary\nFROM Employee\nWHERE DeptID <> 10\nGROUP BY DeptID\nHAVING SUM(Salary) > 6000\nORDER BY SUM(Salary);' },
              { type: 'p', text: '8) عدد المدراء الفريدين في الشركة (المدراء 1، 2، 5 = 3 مدراء).' },
              { type: 'code', label: 'التمرين 8', lang: 'sql', runnable: true, code: 'SELECT COUNT(DISTINCT ManagerID) AS Total_mang FROM Employee;' }
            ]
          }
        ]
      }
    ],
    commonErrors: [
      'استخدام SUM أو COUNT أو AVG داخل WHERE بدلاً من HAVING.',
      'كتابة عمود عادي في SELECT مع تابع جامع دون إضافته إلى GROUP BY.',
      'افتراض أن COUNT(DeptID) يساوي COUNT(*) رغم وجود قيم NULL.'
    ],
    summary: [
      'COUNT(*) يحسب جميع الصفوف، وCOUNT(col) يتجاهل NULL، وCOUNT(DISTINCT col) يلغي التكرار أيضاً.',
      'WHERE تصفّي الصفوف قبل التجميع، وHAVING تصفّي المجموعات بعده.',
      'الترتيب الافتراضي في ORDER BY تصاعدي (ASC) ويقبل الاسم البديل.'
    ]
  });
})(window.DBRef);
