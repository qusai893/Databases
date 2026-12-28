/* Lecture 5: DML & DQL (PDF #5 — 9 pages, إعداد م. لوزان صغير) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec05',
    order: 5,
    shortTitle: '٥. DML وDQL',
    title: 'الجلسة الخامسة: معالجة البيانات (DML) والاستعلام (DQL)',
    subtitle: 'تعليمات INSERT و UPDATE و DELETE ثم SELECT والشروط والأنماط LIKE',
    meta: { pages: '9 صفحات', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'تنفيذ الإدخال والتعديل والحذف بأمان والتمييز بين DML و DDL.',
      'استخدام SELECT و DISTINCT و AS والعمليات الحسابية والمقارنات المنطقية.',
      'التفريق بين IS NULL و BETWEEN و IN و NOT IN.',
      'إتقان البحث بالأنماط عبر LIKE مع الرمزين % و _.'
    ],
    sections: [
      {
        id: 'l5-insert',
        title: '1. تعليمة إدخال السجلات (INSERT)',
        badge: 'note',
        blocks: [
          {
            type: 'p',
            text: 'تُستخدم INSERT لإضافة صف جديد أو أكثر بعد إنشاء الجدول (ويمكن أيضاً عبر Edit Top 200 Rows في SSMS). لها صيغتان:'
          },
          {
            type: 'code',
            label: 'صيغتا INSERT من المحاضرة (على جدول Emp)',
            lang: 'sql',
            runnable: false,
            code: "-- الصيغة 1: إدخال القيم بنفس ترتيب أعمدة الجدول\nINSERT INTO Emp VALUES (5, 'mona', 0965471238, 3);\n\n-- الصيغة 2: تحديد أسماء الأعمدة (أوضح وأكثر أماناً)\nINSERT INTO Emp (EmpID, lastName, Phone, DeptID)\nVALUES (6, 'rami', 0965671739, 3);"
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'تنبيه رقم الهاتف (ص2)',
            text: 'إدخال رقم هاتف يبدأ بصفر كعدد صحيح (0965471238 دون اقتباس) يُسقط الصفر الأول في الأنظمة العددية. الأفضل حفظ أرقام الهواتف بنوع VARCHAR ووضعها بين علامتَي اقتباس مفردتَين.'
          }
        ]
      },
      {
        id: 'l5-update-delete',
        title: '2. تعديل السجلات (UPDATE) وحذفها (DELETE)',
        badge: 'source',
        blocks: [
          {
            type: 'code',
            label: 'أمثلة UPDATE و DELETE',
            lang: 'sql',
            runnable: false,
            code: "-- تعديل اسم الموظف رقم 6 فقط\nUPDATE Emp\nSET lastName = 'Ahmad'\nWHERE EmpID = 6;\n\n-- حذف سجل محدد\nDELETE FROM Emp\nWHERE lastName = 'Ahmad';"
          },
          {
            type: 'callout',
            variant: 'danger',
            title: 'خطر نسيان شرط WHERE',
            text: 'كتابة UPDATE دون WHERE تغيّر قيمة العمود في جميع صفوف الجدول دفعة واحدة! وكتابة DELETE FROM Table دون WHERE تحذف كافة السجلات وتفرغ الجدول تماماً.'
          },
          {
            type: 'table',
            caption: 'مقارنة سريعة: بيانات السجل أم بنية الجدول؟',
            headers: ['الأمر', 'التصنيف', 'الأثر الفعلي'],
            rows: [
              ['UPDATE', 'DML', 'يعدّل قيم بيانات داخل الصفوف (يبقي بنية الجدول)'],
              ['ALTER TABLE', 'DDL', 'يعدّل هيكل الجدول نفسه (نوع/إضافة/حذف عمود)'],
              ['DELETE', 'DML', 'يحذف صفوفاً ويُبقي الجدول وأعمدته'],
              ['DROP TABLE', 'DDL', 'يزيل الجدول بالكامل مع بنيته وبياناته']
            ]
          }
        ]
      },
      {
        id: 'l5-select-basics',
        title: '3. أساسيات SELECT و AS و DISTINCT',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تُعد SELECT عماد لغة الاستعلام عن البيانات (DQL). يمكنك جلب كل الأعمدة بعلامة * أو تحديد الأعمدة المطلوبة فقط، واستخدام AS (أو فراغ مباشر) لإعطاء العمود اسماً بديلاً في العرض.'
          },
          {
            type: 'code',
            label: 'SELECT * و الاسم البديل و DISTINCT',
            lang: 'sql',
            runnable: true,
            code: "SELECT FirstName AS name, Salary\nFROM Employee;\n\n-- إزالة القيم المكررة في النتيجة\nSELECT DISTINCT DeptID\nFROM Employee;"
          },
          {
            type: 'table',
            caption: 'المعاملات الحسابية والمقارنة والمنطقية',
            headers: ['الفئة', 'الرموز (LTR)', 'الاستخدام'],
            rows: [
              ['حسابية', '+  -  *  /', 'إجراء حسابات مثل Salary * 1.09'],
              ['مقارنة', '=  <>  <  >  <=  >=', 'اختبار الشروط داخل WHERE (الرمز <> يعني لا يساوي)'],
              ['منطقية', 'AND  OR  NOT', 'دمج أو عكس أكثر من شرط']
            ]
          },
          {
            type: 'code',
            label: 'دمج شرطَين بـ AND',
            lang: 'sql',
            runnable: true,
            code: 'SELECT FirstName, Salary, Birthday\nFROM Employee\nWHERE DeptID = 40 AND Salary >= 5000;'
          }
        ]
      },
      {
        id: 'l5-predicates',
        title: '4. شروط IS NULL و BETWEEN و IN',
        badge: 'note',
        blocks: [
          {
            type: 'table',
            caption: 'متى نستخدم كل شرط خاص؟',
            headers: ['الشرط', 'وظيفته', 'مثال'],
            rows: [
              ['IS NULL / IS NOT NULL', 'فحص القيمة الفارغة أو غير الفارغة (لا يُستخدم = NULL أبداً)', 'WHERE DeptID IS NULL'],
              ['BETWEEN a AND b', 'تحديد مجال مغلق (يشمل الحدين a و b)', 'WHERE Salary BETWEEN 5000 AND 10000'],
              ['IN (...) / NOT IN (...)', 'مطابقة العمود مع قائمة قيم محددة أو استبعادها', 'WHERE Salary IN (2300, 3000, 5000)']
            ]
          },
          {
            type: 'code',
            label: 'تجربة IS NULL و BETWEEN و IN على البيانات الموحدة',
            lang: 'sql',
            runnable: true,
            code: 'SELECT FirstName, DeptID\nFROM Employee\nWHERE DeptID IS NULL;'
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظة تطابق المصدر (ص7–8)',
            text: 'ذكر النص العربي في مثال IN و NOT IN الرواتب «4800 و3000 و2300»، بينما كُتب في كود SQL المقابل IN (2300, 3000, 5000). انتبه للفرق عند المقارنة.'
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'فخ NOT IN مع NULL',
            text: 'إذا احتوت قائمة NOT IN على قيمة NULL واحدة (مثل NOT IN (10, NULL)) فإن النتيجة تصبح صفراً لأن المقارنة مع NULL تعطي UNKNOWN في المنطق ثلاثي القيم.'
          }
        ]
      },
      {
        id: 'l5-like',
        title: '5. البحث بالأنماط (LIKE)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'يُستخدم LIKE للبحث النصي وفق نمط محدد باستخدام رمزين خاصين:'
          },
          {
            type: 'list',
            ordered: false,
            items: [
              '% (النسبة المئوية): تمثل أي عدد من المحارف (صفر أو أكثر).',
              '_ (الشرطة السفلية): تمثل محرفاً واحداً فقط أيّاً كان (توضيح مبسط لصياغة ص8).'
            ]
          },
          {
            type: 'table',
            caption: 'أمثلة LIKE المتدرجة',
            headers: ['النمط', 'المعنى', 'مثال يطابق في بياناتنا'],
            rows: [
              ["'h%'", 'يبدأ بحرف h', 'Hanan, Hend'],
              ["'%a'", 'ينتهي بحرف a', 'Somia'],
              ["'%a%'", 'يحتوي على حرف a في أي مكان', 'Omar, Tarek, Somia, Hanan'],
              ["'_a%'", 'الحرف الثاني هو a', 'Tarek, Hanan'],
              ["'4__0'", '4 خانات تبدأ بـ 4 وتنتهي بـ 0 (تحويل ضمني في SQL Server)', '4800 (Omar)'],
              ["'_8%0%'", 'ثاني خانة 8 وتحوي 0 بعدها', '4800 (Omar)']
            ]
          },
          {
            type: 'code',
            label: 'جرّب LIKE الآن في المختبر',
            lang: 'sql',
            runnable: true,
            code: "SELECT FirstName, Salary\nFROM Employee\nWHERE FirstName LIKE '_a%';"
          }
        ]
      }
    ],
    commonErrors: [
      'كتابة WHERE DeptID = NULL بدلاً من WHERE DeptID IS NULL.',
      'نسيان WHERE مع UPDATE أو DELETE فيتأثر الجدول بالكامل.',
      'كتابة = مع أنماط النسبة مثل FirstName = \'%a\' بدلاً من LIKE \'%a\'.'
    ],
    summary: [
      'DML يعالج السجلات (INSERT, UPDATE, DELETE) بينما DQL يستعلم عنها (SELECT).',
      'المجال يستخدم BETWEEN، والقائمة المحددة IN، والفراغ IS NULL، والأنماط النصية LIKE.',
      'في LIKE: الرمز % لأي عدد من المحارف، و _ لمحرف واحد بالضبط.'
    ]
  });
})(window.DBRef);
