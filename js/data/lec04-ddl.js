/* Lecture 4: SQL & DDL (PDF #6 — 11 pages, إعداد م. لوزان صغير) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec04',
    order: 4,
    shortTitle: '٤. DDL',
    title: 'الجلسة الرابعة: لغة SQL وتعريف البيانات (DDL)',
    subtitle: 'تصنيفات SQL، SSMS، أنواع البيانات، إنشاء الجداول والقيود وتعديلها',
    meta: { pages: '11 صفحة', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'فهم دور SQL وتمييز تصنيفاتها الخمسة: DDL و DML و DQL و TCL و DCL.',
      'معرفة إنشاء قاعدة بيانات وتفعيلها عبر SSMS أو CREATE DATABASE و USE.',
      'إتقان أنواع البيانات والقيود الخمسة (NOT NULL, UNIQUE, PK, FK, REFERENCES).',
      'تجنب أخطاء الأقواس في ALTER TABLE والتمييز بين SQL Server والنص المصدري.'
    ],
    sections: [
      {
        id: 'l4-sql-categories',
        title: 'لغة SQL وتصنيفات أوامرها الخمسة',
        badge: 'extra',
        blocks: [
          {
            type: 'p',
            text: 'SQL (Structured Query Language) هي اللغة القياسية للتعامل مع قواعد البيانات العلائقية: إنشاء الجداول، إدخال وتعديل وحذف السجلات، والاستعلام السريع. (أشار المصدر لعبارة كلاسيكية تقول 12 تعليمة أساسية، لكن اللغة القياسية الحديثة أوسع بكثير.)'
          },
          {
            type: 'table',
            caption: 'تصنيفات أوامر SQL الخمسة (أمثلة DCL أُضيفت كتوضيح لأن المصدر ذكر الاسم فقط)',
            headers: ['التصنيف', 'الاسم الكامل', 'الوظيفة', 'أشهر الأوامر'],
            rows: [
              ['DDL', 'Data Definition Language', 'تعريف وبناء وتعديل بنية القاعدة والجداول', 'CREATE, ALTER, DROP'],
              ['DML', 'Data Manipulation Language', 'معالجة السجلات داخل الجداول', 'INSERT, UPDATE, DELETE'],
              ['DQL', 'Data Query Language', 'الاستعلام واسترجاع البيانات', 'SELECT'],
              ['TCL', 'Transaction Control Language', 'التحكم في تنفيذ المعاملات والتراجع عنها', 'COMMIT, ROLLBACK'],
              ['DCL', 'Data Control Language', 'إدارة الصلاحيات والأمان', 'GRANT, REVOKE (توضيح إضافي)']
            ]
          }
        ]
      },
      {
        id: 'l4-ssms-create-db',
        title: 'بيئة SSMS وإنشاء قاعدة البيانات',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'يستخدم المقرر SQL Server Management Studio (SSMS) — ظاهر في لقطات المصدر الإصدار SQL Server 2014 مع المصادقة Windows Authentication واسم الخادم المحلي.'
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'بالواجهة: زر أيمن على Databases ← New Database ← كتابة الاسم ← OK.',
              'بالأوامر (DDL): كتابة الأمر التالي في نافذة New Query ثم التنفيذ بزر Execute أو مفتاح F5 وعمل Refresh.'
            ]
          },
          {
            type: 'code',
            label: 'SQL Server — إنشاء وتفعيل قاعدة بيانات',
            lang: 'sql',
            runnable: false,
            code: 'CREATE DATABASE MyDatabase;\n\n-- تفعيل القاعدة إلزامي قبل إنشاء الجداول بداخلها\nUSE MyDatabase;'
          }
        ]
      },
      {
        id: 'l4-types',
        title: 'أنواع البيانات القياسية (Data Types)',
        badge: 'correction',
        blocks: [
          {
            type: 'table',
            caption: 'مقارنة ما ورد في المصدر مع الدعم الفعلي في SQL Server',
            headers: ['النوع', 'كما ورد في المحاضرة', 'التصحيح / ملاحظة SQL Server'],
            rows: [
              ['INT', 'أعداد صحيحة', 'صحيح — عدد صحيح 4 بايت'],
              ['CHAR(size)', 'نص ثابت الطول حتى 255 حرفاً', 'في SQL Server يصل حتى 8000 بايت'],
              ['VARCHAR(size)', 'نص متغير الطول حتى 2000 حرف', 'الحد 2000 خاص بـ Oracle القديم؛ في SQL Server يصل إلى 8000 أو MAX'],
              ['DECIMAL(P,S)', 'رقمي: P عدد الخانات، S بعد الفاصلة', 'صحيح — مناسب للرواتب والمبالغ المالية'],
              ['DATE / TIMESTAMP', 'للتاريخ أو الطابع الزمني', 'في SQL Server نستخدم DATE أو DATETIME2؛ لأن TIMESTAMP فيه يشير إلى ROWVERSION'],
              ['BOOLEAN', 'قيم منطقية (صحيح / خطأ)', 'غير موجود بهذا الاسم في SQL Server؛ البديل الفعلي هو BIT (0 أو 1)']
            ]
          }
        ]
      },
      {
        id: 'l4-create-table-constraints',
        title: 'إنشاء الجداول والقيود (Constraints)',
        badge: 'source',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'NOT NULL: يمنع ترك الحقل فارغاً (NULL).',
              'UNIQUE: يمنع تكرار القيمة في أي سجل آخر.',
              'PRIMARY KEY: مفتاح أساسي = فريد + غير فارغ (UNIQUE + NOT NULL).',
              'FOREIGN KEY ... REFERENCES: يربط عموداً بمفتاح أساسي أو فريد في جدول الأب.'
            ]
          },
          {
            type: 'code',
            label: 'مثال المحاضرة ص9 — إنشاء جدول Emp مرتبط بـ Dept',
            lang: 'sql',
            runnable: false,
            code: 'CREATE TABLE Emp (\n  EmpID INT NOT NULL PRIMARY KEY,\n  lastName VARCHAR(50) NOT NULL,\n  Phone INT UNIQUE,\n  DeptID INT,\n  FOREIGN KEY (DeptID) REFERENCES Dept(DeptID)\n);'
          },
          {
            type: 'p',
            text: 'كما يمكن إنشاء الجدول بالواجهة (يمين على Tables ← New ← Table ثم زر المفتاح لتعيين PK)، وإدخال البيانات عبر Edit Top 200 Rows.'
          }
        ]
      },
      {
        id: 'l4-alter-drop',
        title: 'تعديل بنية الجداول وحذفها (ALTER / DROP)',
        badge: 'correction',
        blocks: [
          {
            type: 'callout',
            variant: 'correction',
            title: 'تصحيح صياغة حرج — أخطاء الأقواس في PDF (ص10–11)',
            text: 'كتب المصدر أوامر التعديل بأقواس مثل: Alter Table Emp (Alter Column Phone varchar(50)); — هذا خطأ صياغة في SQL Server يوقف التنفيذ! الصحيح في SQL Server هو كتابتها دون أقواس، إضافةً إلى عدم إعادة إضافة عمود Phone إن كان موجوداً أصلاً.'
          },
          {
            type: 'code',
            label: 'الصياغة الصحيحة في SQL Server (دون أقواس)',
            lang: 'sql',
            runnable: false,
            code: '-- تعديل نوع عمود\nALTER TABLE Emp\nALTER COLUMN Phone VARCHAR(50);\n\n-- إضافة عمود جديد (مثال عمود Email غير موجود مسبقاً)\nALTER TABLE Emp\nADD Email VARCHAR(100) UNIQUE;\n\n-- حذف عمود\nALTER TABLE Emp\nDROP COLUMN Phone;\n\n-- حذف جدول كامل أو قاعدة بيانات كاملة (انتبه! غير قابل للتراجع السهل)\nDROP TABLE Emp;\nDROP DATABASE MyDatabase;'
          },
          {
            type: 'callout',
            variant: 'danger',
            title: 'احذر: لا تخلط بين DROP و DELETE',
            text: 'الأمر DELETE (الجلسة القادمة) يحذف السجلات ويبقي الجدول وأعمدته، أما DROP TABLE فيزيل الجدول وبنيته وبياناته نهائياً.'
          }
        ]
      }
    ],
    commonErrors: [
      'كتابة أقواس بعد ALTER TABLE في SQL Server.',
      'نسيان تشغيل USE MyDatabase; فتُنشأ الجداول داخل قاعدة master بالخطأ.',
      'استخدام BOOLEAN في SQL Server بدلاً من BIT، أو حفظ أرقام هواتف تبدأ بصفر كـ INT.'
    ],
    summary: [
      'DDL مسؤول عن البنية: CREATE و ALTER و DROP.',
      'القيود (PK, FK, NOT NULL, UNIQUE) تحمي سلامة البيانات على مستوى المحرك.',
      'الأنواع والتفاصيل النحوية تختلف أحياناً بين SQL Server وغيره من الأنظمة.'
    ]
  });
})(window.DBRef);
