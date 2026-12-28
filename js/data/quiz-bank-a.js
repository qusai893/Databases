/* Quiz Bank Part A: Lectures 1-4 (20 diverse questions, 3 levels, 5 types) */
(function (DBRef) {
  'use strict';

  DBRef.registerQuestions([
    /* Lecture 1 */
    {
      id: 'q101', lec: 'lec01', topic: 'البيانات والمعلومات', level: 'easy', type: 'mcq',
      stem: 'أي مما يلي يمثّل «معلومة» (Information) وليس مجرد بيانات خام؟',
      options: ['العلامات: 85، 90، 70', 'متوسط علامات الطالب يساوي 81.67', 'اسم الطالب: أحمد', 'الرقم: 101'],
      answer: 1,
      explanation: 'المعلومة هي نتيجة معالجة البيانات الخام بحيث يصبح لها معنى مفيد (المتوسط الحسابي).'
    },
    {
      id: 'q102', lec: 'lec01', topic: 'نظام الملفات', level: 'easy', type: 'tf',
      stem: 'عدم اتساق البيانات (Data Inconsistency) يعني تخزين نفس المعلومة في أكثر من ملف دون اختلاف قيمتها.',
      answer: false,
      explanation: 'خطأ: التكرار (Redundancy) هو حفظها أكثر من مرة، أما عدم الاتساق فهو تعديلها في ملف وبقاؤها قديمة في ملف آخر.'
    },
    {
      id: 'q103', lec: 'lec01', topic: 'أنواع القواعد', level: 'medium', type: 'fill',
      stem: 'في قواعد البيانات _____ يُنظّم السجل على شكل شجرة ويكون لكل ابن أب واحد فقط.',
      accepted: ['الهرمية', 'الهرميه', 'hierarchical'],
      explanation: 'قواعد البيانات الهرمية (Hierarchical) تتبع بنية الشجرة بأب واحد لكل ابن.'
    },
    {
      id: 'q104', lec: 'lec01', topic: 'أنواع القواعد', level: 'medium', type: 'analysis',
      stem: 'تريد جامعة تمثيل طالب يدرس عدة مواد ومادة يدرسها عدة طلاب. لماذا يفشل النموذج الهرمي التقليدي في تمثيل ذلك مباشرة؟',
      options: ['لأنه لا يسمح بالنصوص', 'لأن كل سجل ابن في الهرمي يتبع أباً واحداً فقط', 'لأنه لا يدعم النسخ الاحتياطي', 'لأنه أبطأ من الورق'],
      answer: 1,
      explanation: 'النموذج الهرمي التقليدي يفرض أباً واحداً للابن، بينما علاقة الطالب بالمادة تحتاج روابط متعددة.'
    },
    {
      id: 'q105', lec: 'lec01', topic: 'مزايا وعيوب DBMS', level: 'hard', type: 'classic',
      stem: 'اذكر ميزتين وتحديَين رئيسيين لاستخدام أنظمة إدارة قواعد البيانات (DBMS).',
      modelAnswer: 'ميزتان: تقليل التكرار وتحقيق التكامل، إدارة الصلاحيات والنسخ الاحتياطي ودعم المعاملات (Transactions). تحديان: التكلفة والتعقيد، ومخاطر الأعطال المركزية واستهلاك الموارد والحاجة لمختصين.'
    },

    /* Lecture 2 */
    {
      id: 'q201', lec: 'lec02', topic: 'رموز ERD', level: 'easy', type: 'mcq',
      stem: 'كيف تُرسم الصفة متعددة القيم (Multi-valued Attribute) مثل رقم الهاتف في مخطط ERD؟',
      options: ['مستطيل مزدوج', 'شكل بيضاوي بإطار مزدوج', 'شكل بيضاوي متقطع', 'معيّن مفرد'],
      answer: 1,
      explanation: 'المستطيل المزدوج للكيان الضعيف، والبيضاوي المتقطع للصفة المشتقة، أما متعددة القيم فبيضاوي مزدوج.'
    },
    {
      id: 'q202', lec: 'lec02', topic: 'المفاتيح', level: 'easy', type: 'tf',
      stem: 'يمكن أن يحتوي المفتاح الأساسي (Primary Key) على قيمة NULL بشرط ألا تتكرر.',
      answer: false,
      explanation: 'خطأ: المفتاح الأساسي فريد وغير فارغ (UNIQUE + NOT NULL).'
    },
    {
      id: 'q203', lec: 'lec02', topic: 'الصفات المشتقة', level: 'medium', type: 'fill',
      stem: 'صفة «العمر» التي تُحسب تلقائياً من تاريخ الميلاد تُسمى صفة _____.',
      accepted: ['مشتقة', 'مشتقه', 'derived'],
      explanation: 'الصفة المشتقة (Derived Attribute) لا تُخزّن وتُرسم ببيضاوي متقطع.'
    },
    {
      id: 'q204', lec: 'lec02', topic: 'قيود الاشتراك', level: 'medium', type: 'mcq',
      stem: 'في علاقة «موظف يدير قسم»، ليس كل موظف مديراً. ما نوع اشتراك الموظف وطريقة رسمه؟',
      options: ['كلي — خط مزدوج', 'جزئي — خط مفرد', 'كلي — خط متقطع', 'متعدد القيم — بيضاوي مزدوج'],
      answer: 1,
      explanation: 'بما أن بعض الموظفين لا يشاركون في الإدارة فالاشتراك جزئي (اختياري) ويُرسم بخط مفرد.'
    },
    {
      id: 'q205', lec: 'lec02', topic: 'الكيان الضعيف والعلاقات', level: 'hard', type: 'analysis',
      stem: 'لماذا يُعد «قرار الترفيع» كياناً ضعيفاً مرتبطاً بالموظف في مثال المقرر؟',
      options: ['لأن راتبه قليل', 'لأنه لا يملك مفتاحاً يميّزه بمفرده ويعتمد وجوده على الموظف', 'لأنه علاقة 1:1', 'لأنه صفة مشتقة'],
      answer: 1,
      explanation: 'الكيان الضعيف يرتبط بكيان أب قوي ويكوّن مفتاحاً مركباً مع مفتاح الأب، ويُحذف عند حذف الأب.'
    },

    /* Lecture 3 */
    {
      id: 'q301', lec: 'lec03', topic: 'خوارزمية التحويل', level: 'easy', type: 'mcq',
      stem: 'عند تحويل علاقة واحد إلى متعدد (1:N) بين القسم (1) والموظف (N)، أين نضع المفتاح الأجنبي؟',
      options: ['في جدول القسم', 'في جدول الموظف', 'في جدول وسيط جديد', 'نحذفه من التصميم'],
      answer: 1,
      explanation: 'في علاقة 1:N يُنقل PK من طرف (1) ليوضع FK في طرف المتعدد (N).'
    },
    {
      id: 'q302', lec: 'lec03', topic: 'خوارزمية التحويل', level: 'easy', type: 'tf',
      stem: 'الصفة المشتقة تُحوّل إلى جدول مستقل في Schema.',
      answer: false,
      explanation: 'خطأ: الصفة متعددة القيم تُحوّل إلى جدول مستقل، أما المشتقة فتُلغى وتُحسب بالاستعلامات.'
    },
    {
      id: 'q303', lec: 'lec03', topic: 'علاقة M:N', level: 'medium', type: 'fill',
      stem: 'لفك علاقة متعدد إلى متعدد (M:N) في Schema ننشئ جدولاً وسيطاً يُسمى جدول _____.',
      accepted: ['كسر', 'الكسر', 'وسيط', 'junction', 'الوسيط'],
      explanation: 'يُنشأ جدول كسر (Junction Table) يجمع PK الجدولين كمفتاح مركب + صفات العلاقة.'
    },
    {
      id: 'q304', lec: 'lec03', topic: 'وظيفة ص7', level: 'hard', type: 'analysis',
      stem: 'في وظيفة الجلسة 3 (ص7)، أين تذهب صفتا «تاريخ» و«الشعبة» المرتبطتان بعلاقة الطالب والمادة (M:N)؟',
      options: ['في جدول الطالب', 'في جدول المادة', 'داخل جدول الكسر «التسجيل»', 'تُلغيان كمشتقتين'],
      answer: 2,
      explanation: 'صفات العلاقة M:N تُضاف كأعمدة داخل جدول الكسر مع المفتاحين الأجنبيين.'
    },
    {
      id: 'q305', lec: 'lec03', topic: 'Normalization', level: 'medium', type: 'classic',
      stem: 'ما الفرق الأساسي بين مخطط ERD ومخطط Database Schema وما دور Normalization؟',
      modelAnswer: 'ERD نموذج مفاهيمي في مرحلة التحليل بكيانات وصفات وعلاقات؛ Schema تصميم منطقي لجداول وأعمدة ومفاتيح PK/FK تمهيداً للتنفيذ. Normalization تحسّن الـSchema بتقليل التكرار ومنع شذوذ التعديل.'
    },

    /* Lecture 4 */
    {
      id: 'q401', lec: 'lec04', topic: 'تصنيفات SQL', level: 'easy', type: 'mcq',
      stem: 'أي تصنيف من تصنيفات SQL يضم الأوامر CREATE و ALTER و DROP؟',
      options: ['DML', 'DDL', 'DQL', 'TCL'],
      answer: 1,
      explanation: 'DDL (لغة تعريف البيانات) مسؤولة عن إنشاء وتعديل وحذف بنية القاعدة والجداول.'
    },
    {
      id: 'q402', lec: 'lec04', topic: 'SSMS', level: 'easy', type: 'tf',
      stem: 'بعد تنفيذ CREATE DATABASE MyDatabase; يمكن إنشاء الجداول فيها فوراً دون استخدام USE.',
      answer: false,
      explanation: 'خطأ: يجب تفعيل القاعدة عبر USE MyDatabase; (أو اختيارها من القائمة) وإلا أُنشئت الجداول في master.'
    },
    {
      id: 'q403', lec: 'lec04', topic: 'أنواع البيانات', level: 'medium', type: 'mcq',
      stem: 'ما النوع الصحيح فعلياً في SQL Server لتمثيل القيم المنطقية بدلاً من BOOLEAN؟',
      options: ['INT(1)', 'BIT', 'BOOL_VAL', 'CHAR(1)'],
      answer: 1,
      explanation: 'SQL Server لا يدعم الاسم BOOLEAN مباشرة ويستخدم النوع BIT (قيمه 0 أو 1 أو NULL).'
    },
    {
      id: 'q404', lec: 'lec04', topic: 'تصحيح الصياغة', level: 'hard', type: 'mcq',
      stem: 'أي تعليمة صحيحة في SQL Server لتعديل نوع عمود Phone إلى VARCHAR(50)؟',
      options: [
        'ALTER TABLE Emp (ALTER COLUMN Phone VARCHAR(50));',
        'ALTER TABLE Emp ALTER COLUMN Phone VARCHAR(50);',
        'UPDATE TABLE Emp SET Phone VARCHAR(50);',
        'MODIFY Emp Phone VARCHAR(50);'
      ],
      answer: 1,
      explanation: 'لا يستخدم SQL Server أقواساً حول ALTER COLUMN؛ كتابتها بأقواس كما ورد خطأً في PDF تسبب خطأ صياغة.'
    },
    {
      id: 'q405', lec: 'lec04', topic: 'DROP vs DELETE', level: 'medium', type: 'classic',
      stem: 'وضّح باختصار الفرق بين DROP TABLE Emp; و DELETE FROM Emp;',
      modelAnswer: 'DROP TABLE يزيل الجدول وبنيته وأعمدته وبياناته نهائياً (DDL). أما DELETE FROM فيحذف الصفوف فقط مع بقاء الجدول وأعمدته جاهزة لإدخال بيانات جديدة (DML).'
    }
  ]);
})(window.DBRef);
