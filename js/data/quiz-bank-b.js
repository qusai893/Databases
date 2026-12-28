/* Quiz Bank Part B: Lectures 5-7 (22 questions incl. 6 live executable SQL challenges) */
(function (DBRef) {
  'use strict';

  DBRef.registerQuestions([
    /* Lecture 5 */
    {
      id: 'q501', lec: 'lec05', topic: 'IS NULL', level: 'easy', type: 'mcq',
      stem: 'ما الشرط الصحيح لإرجاع الموظفين الذين ليس لديهم قسم (قيمة فارغة)؟',
      options: ['WHERE DeptID = NULL', 'WHERE DeptID IS NULL', 'WHERE DeptID == 0', 'WHERE DeptID LIKE NULL'],
      answer: 1,
      explanation: 'المقارنة بـ = NULL تعيد UNKNOWN دائماً في SQL؛ لفحص الفراغ نستخدم IS NULL.'
    },
    {
      id: 'q502', lec: 'lec05', topic: 'UPDATE دون WHERE', level: 'easy', type: 'tf',
      stem: 'تنفيذ UPDATE Emp SET lastName = \'Ahmad\'; دون WHERE يعدّل السجل الأول فقط.',
      answer: false,
      explanation: 'خطأ: غياب WHERE يجعل التعديل يشمل جميع سجلات الجدول!'
    },
    {
      id: 'q503', lec: 'lec05', topic: 'LIKE', level: 'medium', type: 'fill',
      stem: 'في تعليمة LIKE، يمثّل الرمز _____ محرفاً واحداً فقط بينما تمثّل % أي عدد من المحارف.',
      accepted: ['_', 'الشرطة السفلية', 'underscore'],
      explanation: 'الرمز _ يطابق خانة/محرفاً واحداً بالضبط مثل \'_a%\' لثاني حرف a.'
    },
    {
      id: 'q504', lec: 'lec05', topic: 'NOT IN و NULL', level: 'hard', type: 'analysis',
      stem: 'كم صفاً يعيد الاستعلام: SELECT FirstName FROM Employee WHERE DeptID NOT IN (10, NULL); ؟',
      options: ['5 صفوف', '4 صفوف', '0 صفوف', 'صف واحد (Hanan)'],
      answer: 2,
      explanation: 'بسبب المنطق ثلاثي القيم (3VL)، وجود NULL داخل قائمة NOT IN يجعل النتيجة UNKNOWN لكل الصفوف فتعود فارغة.'
    },
    {
      id: 'q505', lec: 'lec05', topic: 'تطبيق LIKE', level: 'medium', type: 'sql',
      stem: 'اكتب استعلام SQL يعرض أسماء ورواتب الموظفين الذين ثاني حرف في اسمهم a.',
      expectedSql: "SELECT FirstName, Salary FROM Employee WHERE FirstName LIKE '_a%';",
      checkOrder: false,
      explanation: 'النمط \'_a%\' يطابق Tarek و Hanan.'
    },
    {
      id: 'q506', lec: 'lec05', topic: 'تطبيق BETWEEN', level: 'easy', type: 'sql',
      stem: 'اعرض FirstName و EmpID للموظفين ذوي الراتب بين 2000 و 5000 مرتبين أبجدياً تصاعدياً.',
      expectedSql: 'SELECT FirstName, EmpID FROM Employee WHERE Salary BETWEEN 2000 AND 5000 ORDER BY FirstName ASC;',
      checkOrder: true,
      explanation: 'BETWEEN شامل للحدين (2000 و5000) والترتيب الافتراضي تصاعدي: Hend, Omar, Somia, Tarek.'
    },

    /* Lecture 6 */
    {
      id: 'q601', lec: 'lec06', topic: 'COUNT', level: 'easy', type: 'mcq',
      stem: 'على جدول Employee (6 صفوف منها صف واحد DeptID = NULL)، ما ناتج COUNT(DeptID)؟',
      options: ['6', '5', '3', '1'],
      answer: 1,
      explanation: 'COUNT(col) تتجاهل القيم الفارغة NULL وتعد القيم غير الفارغة فقط (5 صفوف).'
    },
    {
      id: 'q602', lec: 'lec06', topic: 'WHERE vs HAVING', level: 'easy', type: 'tf',
      stem: 'يُسمح باستخدام التابع الجامع SUM(Salary) > 6000 مباشرة داخل جملة WHERE.',
      answer: false,
      explanation: 'خطأ: WHERE تصفّي الصفوف قبل التجميع ولا تقبل التوابع الجامعة؛ استخدم HAVING.'
    },
    {
      id: 'q603', lec: 'lec06', topic: 'GROUP BY', level: 'medium', type: 'analysis',
      stem: 'لماذا يرفض SQL الاستعلام: SELECT DeptID, FirstName, COUNT(*) FROM Employee GROUP BY DeptID؛ ؟',
      options: ['لأن COUNT(*) ممنوعة مع DeptID', 'لأن FirstName غير موجود في GROUP BY ولا داخل تابع جامع', 'لأن DeptID يحوي NULL', 'لأن ORDER BY مفقودة'],
      answer: 1,
      explanation: 'كل عمود في SELECT خارج تابع جامع يجب وجوباً إدراجه في GROUP BY.'
    },
    {
      id: 'q604', lec: 'lec06', topic: 'الترتيب', level: 'easy', type: 'fill',
      stem: 'الترتيب الافتراضي في جملة ORDER BY هو _____ (تصاعدي).',
      accepted: ['asc', 'ASC', 'تصاعدي'],
      explanation: 'ASC هو الافتراضي، ونكتب DESC للترتيب التنازلي.'
    },
    {
      id: 'q605', lec: 'lec06', topic: 'تطبيق COUNT DISTINCT', level: 'medium', type: 'sql',
      stem: 'احسب عدد المدراء الفريدين في جدول Employee (عمود ManagerID).',
      expectedSql: 'SELECT COUNT(DISTINCT ManagerID) AS Total_mang FROM Employee;',
      checkOrder: false,
      explanation: 'المدراء غير الفارغين الفريدون هم {1, 2, 5} ← الناتج 3.'
    },
    {
      id: 'q606', lec: 'lec06', topic: 'تطبيق GROUP BY + HAVING', level: 'hard', type: 'sql',
      stem: 'اعرض DeptID ومجموع الرواتب لكل قسم عدا القسم 10 بشرط أن يتجاوز المجموع 6000 مرتباً تصاعدياً حسب المجموع.',
      expectedSql: 'SELECT DeptID, SUM(Salary) AS Total_salary FROM Employee WHERE DeptID <> 10 GROUP BY DeptID HAVING SUM(Salary) > 6000 ORDER BY SUM(Salary) ASC;',
      checkOrder: true,
      explanation: 'WHERE تستبعد 10 (ومعه NULL بسبب 3VL)، وHAVING تُبقي القسم 40 (7300) والقسم 30 (8000).'
    },
    {
      id: 'q607', lec: 'lec06', topic: 'مقارنة WHERE و HAVING', level: 'medium', type: 'classic',
      stem: 'اشرح بإيجاز الفرق بين WHERE و HAVING ومتى تفضّل WHERE على HAVING للأداء.',
      modelAnswer: 'WHERE تصفّي الصفوف الفردية قبل التجميع ولا تقبل التوابع الجامعة، بينما HAVING تصفّي المجموعات بعد GROUP BY وتقبل التوابع الجامعة. عند تصفية عمود عادي مثل DeptID IS NOT NULL نفضّل WHERE لتقليص عدد الصفوف مبكراً.'
    },

    /* Lecture 7 */
    {
      id: 'q701', lec: 'lec07', topic: 'INNER vs LEFT', level: 'easy', type: 'mcq',
      stem: 'لماذا اختفت الموظفة Hanan عند تنفيذ INNER JOIN بين Employee و Department؟',
      options: ['لأن راتبها مرتفع', 'لأن DeptID لديها NULL ولا يطابق أي قسم', 'لأنها أنثى', 'لأنها مديرة'],
      answer: 1,
      explanation: 'INNER JOIN يعيد الصفوف المتطابقة في شرط ON فقط؛ وقيمة NULL لا تطابق أي DeptID.'
    },
    {
      id: 'q702', lec: 'lec07', topic: 'RIGHT JOIN', level: 'easy', type: 'mcq',
      stem: 'كم صفاً يعيد RIGHT JOIN من Employee إلى Department؟ وما الصف غير المتطابق؟',
      options: ['5 صفوف', '6 صفوف ويظهر Administration مع NULL للاسم', '6 صفوف وتظهر Hanan', '7 صفوف'],
      answer: 1,
      explanation: 'RIGHT JOIN يحتفظ بكل الأقسام بما فيها Administration الفارغ، مع وضع NULL في خانة الموظف.'
    },
    {
      id: 'q703', lec: 'lec07', topic: 'FULL JOIN', level: 'easy', type: 'tf',
      stem: 'في بيانات الجلستين 6 و7، يعيد FULL OUTER JOIN بين Employee و Department سبعة صفوف.',
      answer: true,
      explanation: 'صحيح: 5 صفوف متطابقة + Hanan|NULL + NULL|Administration = 7 صفوف.'
    },
    {
      id: 'q704', lec: 'lec07', topic: 'SELF JOIN', level: 'medium', type: 'fill',
      stem: 'الشرط الأساسي لنجاح الربط الذاتي (SELF JOIN) هو إعطاء الجدول _____ مستعارة مختلفة.',
      accepted: ['اسماء', 'أسماء', 'اسمين', 'اسما', 'alias', 'aliases'],
      explanation: 'نكتب اسم الجدول مرتين باسمين مستعارين مختلفين مثل Emp و mgr ليعامله المحرك كجدولين مستقلين.'
    },
    {
      id: 'q705', lec: 'lec07', topic: 'فخ COUNT(*) مع LEFT JOIN', level: 'hard', type: 'analysis',
      stem: 'عند عدّ أبناء جميع الموظفين باستخدام LEFT JOIN مع Children، لماذا يعطي COUNT(*) القيمة 1 لـ Joly رغم أنها بلا أبناء؟',
      options: ['لأن لديها ابناً مخفياً', 'لأن LEFT JOIN يُنتج صفاً واحداً بـ NULL فتعدّه COUNT(*)', 'لأن GROUP BY يضيف 1', 'لأن INNER JOIN أفضل'],
      answer: 1,
      explanation: 'LEFT JOIN يُبقي صف Joly بقيم NULL للأبناء، لذا يجب استخدام COUNT(c.ChildID) لتجاهل NULL وإرجاع 0.'
    },
    {
      id: 'q706', lec: 'lec07', topic: 'تطبيق FULL JOIN', level: 'medium', type: 'sql',
      stem: 'اعرض FirstName و DeptName لجميع الموظفين وجميع الأقسام سواء تطابقوا أم لا.',
      expectedSql: 'SELECT e.FirstName, d.DeptName FROM Employee e FULL JOIN Department d ON e.DeptID = d.DeptID;',
      checkOrder: false,
      explanation: 'FULL OUTER JOIN يدمج نتائج LEFT و RIGHT معاً (7 صفوف).'
    },
    {
      id: 'q707', lec: 'lec07', topic: 'تطبيق 3 جداول', level: 'hard', type: 'sql',
      stem: 'اعرض أسماء الأبناء الذكور (ChildName) وأسماء آبائهم/أمهاتهم (FirstName) في قسم Marketing.',
      expectedSql: "SELECT c.ChildName, e.FirstName FROM Department d INNER JOIN Employee e ON e.DeptID = d.DeptID INNER JOIN Children c ON e.EmpID = c.EmpID WHERE c.Sex = 'male' AND d.DeptName = 'marketing';",
      checkOrder: false,
      explanation: 'نربط Department ← Employee ← Children ثم نصفّي على الجنس والقسم ← النتيجة: Tony (Tarek) و mohammad (Somia).'
    },
    {
      id: 'q708', lec: 'lec07', topic: 'تطبيق SELF JOIN', level: 'hard', type: 'classic',
      stem: 'اشرح كيف نكتب SELF JOIN لعرض كل موظف بجانب مديره، ولماذا نفضّل LEFT JOIN و AS؟',
      modelAnswer: 'نربط Employee Emp مع Employee mgr على ON Emp.ManagerID = mgr.EmpID. نفضّل LEFT JOIN حتى لا يختفي المدراء الذين لا مدير لهم (Omar و Joly)، ونستخدم AS لتجنّب تكرار اسم العمود FirstName في النتيجة.'
    },
    {
      id: 'q709', lec: 'lec07', topic: 'مقارنة شاملة', level: 'medium', type: 'mcq',
      stem: 'أي استعلام يعيد عدد أولاد كل موظف بما فيهم من لديه 0 أولاد؟',
      options: [
        'INNER JOIN مع COUNT(*)',
        'LEFT JOIN مع COUNT(c.ChildID)',
        'LEFT JOIN مع COUNT(*)',
        'RIGHT JOIN مع COUNT(e.EmpID)'
      ],
      answer: 1,
      explanation: 'LEFT JOIN يُبقي جميع الموظفين، وCOUNT(c.ChildID) تتجاهل NULL فتُرجع 0 بدلاً من 1.'
    }
  ]);
})(window.DBRef);
