/* ABC Company Portal - Customizable Demo Dataset
   Edit this file to customize your organization name, branches, default employee, and initial records. */
window.ABC_DATA = {
  brand: {
    name: 'ABC Company',
    tagline: 'Excellence in Every Step.',
    orgAr: 'بوابة ABC Company الداخلية',
    orgEn: 'ABC Company Internal Portal',
    domainHint: 'portal.abc.local'
  },

  company: {
    about: {
      ar: 'ABC Company تجمع بين فرق متخصصة وخدمات عملية لدعم الموظفين والعملاء في مواقع الشركة.',
      en: 'ABC Company brings specialized teams and practical services together to support employees and customers across its locations.'
    },
    contact: {
      ar: 'أضف رقم الهاتف والبريد المعتمدين قبل نشر الموقع.',
      en: 'Add the approved phone number and email before publishing the site.'
    },
    departments: [
      { ar: 'الموارد البشرية', en: 'Human Resources', responsibilityAr: 'خدمات الموظفين والتوظيف والسياسات الداخلية.', responsibilityEn: 'Employee services, recruitment, and internal policies.' },
      { ar: 'المبيعات', en: 'Sales', responsibilityAr: 'استفسارات العملاء ومتابعة فرص البيع.', responsibilityEn: 'Customer inquiries and sales follow-up.' },
      { ar: 'المالية', en: 'Finance', responsibilityAr: 'الفواتير والمدفوعات والدعم المالي.', responsibilityEn: 'Invoices, payments, and financial support.' },
      { ar: 'التطوير', en: 'Development', responsibilityAr: 'الموقع والتطبيقات وطلبات التحسين.', responsibilityEn: 'The website, applications, and improvement requests.' },
      { ar: 'تقنية المعلومات', en: 'IT', responsibilityAr: 'الحسابات والأجهزة والبرامج والدعم التقني.', responsibilityEn: 'Accounts, devices, software, and technical support.' },
      { ar: 'الإدارة', en: 'Management', responsibilityAr: 'التنسيق العام والإعلانات المؤسسية.', responsibilityEn: 'Company-wide coordination and announcements.' }
    ],
    locations: [
      { ar: 'المقر الرئيسي', en: 'Headquarters (HQ)' },
      { ar: 'الفرع الأول', en: 'Branch 1 (BR1)' },
      { ar: 'الفرع الثاني', en: 'Branch 2 (BR2)' },
      { ar: 'المستودع', en: 'Warehouse' }
    ]
  },

  announcements: [
    {
      id: 'ANN-1',
      titleAr: 'مرحباً بكم في بوابة ABC Company',
      titleEn: 'Welcome to the ABC Company portal',
      bodyAr: 'تجمع هذه البوابة معلومات الشركة وخدمات الموظفين الأساسية في مكان واحد.',
      bodyEn: 'This portal brings company information and essential employee services together.',
      date: '2026-12-29'
    },
    {
      id: 'ANN-2',
      titleAr: 'تحديث بيانات الاتصال',
      titleEn: 'Contact details update',
      bodyAr: 'يرجى اعتماد بيانات الاتصال الرسمية قبل إتاحتها للمستخدمين.',
      bodyEn: 'Please confirm official contact details before making them available to users.',
      date: '2026-12-29'
    }
  ],

  defaultUser: {
    name: 'أحمد محمود إبراهيم',
    nameEn: 'Ahmed Mahmoud Ibrahim',
    username: '1042',
    loginAlias: 'ahmed.m',
    password: 'abc123',
    role: 'مستخدم',
    roleEn: 'User',
    jobTitle: 'مسؤول فرع',
    jobTitleEn: 'Branch Specialist',
    branch: 'المنصورة — أحمد ماهر',
    branchEn: 'Mansoura - Ahmed Maher',
    branchScope: 'الدقهلية (الفرع الرئيسي)',
    shift: '8 ص : 6 م',
    shiftEn: '8 AM : 6 PM',
    recoveryPin: '',
    printSignature: true,
    annualBalance: 1.75,
    cycleLabel: 'الشهر 21/12 ← 20/1/2027',
    officialHolidayCount: 0,
    officialHolidayNote: 'عيد الميلاد المجيد',
    weeklyOffDay: 0 // 0 = Sunday
  },

  i18n: {
    ar: {
      home: 'الرئيسية', overview: 'الرئيسية', companyHome: 'الرئيسية', companyInfo: 'عن الشركة',
      branches: 'الفروع والمواقع', notifications: 'الإشعارات', management: 'الإدارة',
      announcements: 'الإعلانات', employeePortal: 'بوابة الموظف', customerService: 'خدمة العملاء',
      companySection: 'معلومات الشركة', demoNotice: 'نسخة تجريبية: البيانات محفوظة في هذا المتصفح فقط وليست مصادقة أو بيانات مشتركة.',
      demoOnly: 'تجريبي فقط', features: 'الخدمات',
      aboutTitle: 'عن ABC Company', departmentsTitle: 'الأقسام والمسؤوليات',
      locationsTitle: 'المقرات والمواقع', contactTitle: 'التواصل',
      announcementsTitle: 'إعلانات الشركة', announcementsNote: 'هذه الإعلانات تجريبية ومحفوظة في هذا المتصفح فقط.',
      announcementTitleAr: 'عنوان الإعلان بالعربية', announcementTitleEn: 'عنوان الإعلان بالإنجليزية',
      announcementBodyAr: 'نص الإعلان بالعربية', announcementBodyEn: 'نص الإعلان بالإنجليزية',
      addAnnouncement: 'إضافة إعلان تجريبي', removeAnnouncement: 'حذف',
      requestService: 'إرسال استفسار أو طلب', viewBranches: 'عرض المواقع والفروع',
      companyIntro: 'معلومات الشركة والخدمات الداخلية في مكان واحد.',
      suggestions: 'اقتراحات الموظفين', cs: 'خدمة العملاء',
      csRequests: 'الطلبات', csNew: 'تسجيل استفسار أو طلب', csComplaints: 'الاستفسارات والشكاوى',
      complaints: 'الاستفسارات والشكاوى', departments: 'الأقسام', hr: 'الموارد البشرية',
      hrRequests: 'الطلبات', myRequests: 'طلباتي', interviews: 'المقابلات الوظيفية',
      evaluationsGroup: 'التقييمات', evaluations: 'تقييماتي الشهرية',
      addList: 'إضافة قائمة', searchAll: 'بحث عام…', logout: 'تسجيل الخروج',
      closeAll: 'إغلاق الكل', account: 'حسابي', appearance: 'المظهر', messages: 'الرسائل',
      addRequest: 'إضافة طلب', back: 'السابق', next: 'التالي',
      welcomeBack: 'أهلاً بعودتك', loginSub: 'دخول تجريبي إلى بوابة ABC Company',
      loginUser: 'اسم الدخول (أو كود الموظف)', loginPass: 'كلمة المرور',
      rememberMe: 'تذكرني على هذا الجهاز', forgotPass: 'نسيت كلمة المرور؟', signIn: 'دخول'
    },
    en: {
      home: 'Home', overview: 'Company Home', companyHome: 'Company Home', companyInfo: 'About the Company',
      branches: 'Branches and Locations', notifications: 'Notifications', management: 'Management',
      announcements: 'Announcements', employeePortal: 'Employee Portal', customerService: 'Customer Service',
      companySection: 'Company Information', demoNotice: 'Demo only: data stays in this browser and is not secure or shared.',
      demoOnly: 'Demo only', features: 'Services', cs: 'Customer Service',
      aboutTitle: 'About ABC Company', departmentsTitle: 'Departments and Responsibilities',
      locationsTitle: 'Company Locations', contactTitle: 'Contact',
      announcementsTitle: 'Company Announcements', announcementsNote: 'These demo announcements are stored in this browser only.',
      announcementTitleAr: 'Announcement title in Arabic', announcementTitleEn: 'Announcement title in English',
      announcementBodyAr: 'Announcement text in Arabic', announcementBodyEn: 'Announcement text in English',
      addAnnouncement: 'Add Demo Announcement', removeAnnouncement: 'Remove',
      requestService: 'Send an Inquiry or Request', viewBranches: 'View Locations and Branches',
      companyIntro: 'Company information and employee services in one place.', cs: 'Customer Service',
      csRequests: 'Requests', csNew: 'Submit an Inquiry or Request', csComplaints: 'Inquiries and Complaints',
      complaints: 'Complaints', departments: 'Departments', hr: 'Human Resources',
      hrRequests: 'Requests', myRequests: 'My Requests', interviews: 'Job Interviews',
      evaluationsGroup: 'Evaluations', evaluations: 'Monthly Evaluations',
      addList: 'Add List', searchAll: 'Global search…', logout: 'Sign Out',
      closeAll: 'Close All', account: 'My Account', appearance: 'Appearance', messages: 'Messages',
      addRequest: 'New Request', back: 'Back', next: 'Forward',
      welcomeBack: 'Welcome back', loginSub: 'Demo access to the ABC Company portal',
      loginUser: 'Username (or employee code)', loginPass: 'Password',
      rememberMe: 'Remember me on this device', forgotPass: 'Forgot password?', signIn: 'Sign In'
    }
  },

  requestTypes: [
    { id: 'leave', label: 'إجازة', labelEn: 'Leave', icon: 'calendar' },
    { id: 'transfer', label: 'نقل فرع', labelEn: 'Branch Transfer', icon: 'swap' },
    { id: 'shift', label: 'تغيير موعد', labelEn: 'Shift Change', icon: 'clock' },
    { id: 'role', label: 'تغيير وظيفة', labelEn: 'Role Change', icon: 'briefcase' },
    { id: 'resign', label: 'استقالة', labelEn: 'Resignation', icon: 'fileText' },
    { id: 'cancel_leave', label: 'إلغاء ترك', labelEn: 'Cancel Exit', icon: 'reply' }
  ],

  requests: [
    {
      id: 'HR-12081', type: 'leave', typeLabel: 'إجازة', subType: 'رسمية',
      days: 1, date: '2027-01-02', status: 'review', statusLabel: 'قيد المراجعة',
      submittedAt: '28/12/2026 09:29', reply: '', note: 'طلب إجازة رسمية بمناسبة بداية العام',
      deductNote: 'رصيد رسمي', steps: [
        { title: 'تقديم الطلب', by: 'أحمد محمود إبراهيم', at: '28/12/2026 09:29', done: true },
        { title: 'مراجعة مدير الفرع', by: 'قيد الانتظار', at: '—', done: false },
        { title: 'اعتماد نهائي', by: 'الموارد البشرية', at: '—', done: false }
      ]
    },
    {
      id: 'HR-2403', type: 'leave', typeLabel: 'إجازة', subType: 'اعتيادية',
      days: 1, date: '2026-12-12', status: 'done', statusLabel: 'تم التنفيذ',
      submittedAt: '22/11/2026 18:31', reply: '', note: 'تم إبلاغ مدير الفرع مسبقاً',
      deductNote: '1 من الاعتيادي', steps: [
        { title: 'تقديم الطلب', by: 'أحمد محمود إبراهيم', at: '22/11/2026 18:31', done: true },
        { title: 'اعتماد نهائي', by: 'المشرف', at: '02/12/2026 10:15', done: true }
      ]
    },
    {
      id: 'HR-2402', type: 'leave', typeLabel: 'إجازة', subType: 'اعتيادية',
      days: 1, date: '2026-12-05', status: 'done', statusLabel: 'تم التنفيذ',
      submittedAt: '22/11/2026 18:30', reply: '', note: 'ظروف عائلية',
      deductNote: '1 من الاعتيادي', steps: [
        { title: 'تقديم الطلب', by: 'أحمد محمود إبراهيم', at: '22/11/2026 18:30', done: true },
        { title: 'اعتماد نهائي', by: 'المشرف', at: '29/11/2026 11:02', done: true }
      ]
    },
    {
      id: 'HR-1139', type: 'leave', typeLabel: 'إجازة', subType: 'اعتيادية',
      days: 1, date: '2026-11-21', status: 'approved', statusLabel: 'مقبول',
      tableStatus: 'تم التنفيذ',
      submittedAt: '18/11/2026 06:47', reply: '', note: 'تم إبلاغ مدير الفرع',
      decidedAt: '2026-11-21', deductNote: '1 من الاعتيادي', steps: [
        { title: 'تقديم الطلب', by: 'أحمد محمود إبراهيم', at: '18/11/2026 06:47', done: true },
        { title: 'اعتماد نهائي', by: 'المشرف', at: '21/11/2026 08:36', done: true }
      ]
    }
  ],

  notifications: [
    {
      id: 'N-101', category: 'hr', categoryLabel: 'الموارد البشرية',
      title: 'تقييمك الشهري — ديسمبر 2026',
      body: 'اعتمد المشرف تقييمك لهذا الشهر — افتحه لترى التفاصيل.',
      meta: 'نتيجة تقييمك الشهري', date: '2026-12-19', time: '15:10',
      read: false, link: 'evaluations'
    },
    {
      id: 'N-102', category: 'hr', categoryLabel: 'الموارد البشرية',
      title: 'وظيفة متاحة للتقديم: مدخل بيانات',
      body: 'آخر ميعاد 20-12-2026 — من «طلباتي».',
      meta: 'إعلانات الوظائف: إعلان جديد يناسبك', date: '2026-12-19', time: '14:19',
      read: true, link: 'interviews'
    },
    {
      id: 'N-103', category: 'system', categoryLabel: 'النظام والإدارة',
      title: 'تم تحديث خادم البوابة الداخلية (IIS)',
      body: 'تم نشر الإصدار الجديد على خادم Windows Server بنجاح مع تفعيل النسخ الاحتياطي.',
      meta: 'تنبيهات الإدارة وتقنية المعلومات', date: '2026-12-18', time: '09:05',
      read: true, link: 'overview'
    }
  ],

  messages: [
    {
      id: 'M-1', from: 'الموارد البشرية', subject: 'اعتماد جدول الإجازات لشهر يناير',
      body: 'يرجى مراجعة رصيد الإجازات الاعتيادية المتاح وتقديم الطلبات قبل يوم 20 من الشهر.',
      time: 'اليوم 10:20', read: false
    },
    {
      id: 'M-2', from: 'دعم الأنظمة (IT)', subject: 'تفعيل الرقم السري للاسترجاع',
      body: 'ننصح بإعداد الرقم السري المكون من 4 أرقام من صفحة «حسابي» لاسترجاع كلمة المرور ذاتياً.',
      time: 'أمس 16:45', read: true
    }
  ],

  interviews: [
    { id: 'INT-1', role: 'مدخل بيانات', branch: 'المقر الرئيسي — المنصورة', deadline: '2027-01-10', status: 'متاح للتقديم', type: 'توظيف داخلي' },
    { id: 'INT-2', role: 'مشرف خدمة عملاء', branch: 'مدينة دمياط الجديدة', deadline: '2027-01-18', status: 'متاح للتقديم', type: 'ترقية داخلية' },
    { id: 'INT-3', role: 'مسؤول أنظمة وشبكات (IT)', branch: 'الإدارة التقنية — المنصورة', deadline: '2027-01-25', status: 'قريباً', type: 'توظيف خارجي' }
  ],

  evaluations: [
    {
      month: 'ديسمبر 2026', total: 94, grade: 'ممتاز', status: 'معتمد',
      items: [
        { name: 'الالتزام بالحضور والمواعيد', score: 98 },
        { name: 'جودة خدمة العملاء', score: 95 },
        { name: 'التعاون والعمل الجماعي', score: 92 },
        { name: 'سرعة إنجاز المهام', score: 91 }
      ]
    },
    {
      month: 'نوفمبر 2026', total: 91, grade: 'ممتاز', status: 'معتمد',
      items: [
        { name: 'الالتزام بالحضور والمواعيد', score: 94 },
        { name: 'جودة خدمة العملاء', score: 90 },
        { name: 'التعاون والعمل الجماعي', score: 90 },
        { name: 'سرعة إنجاز المهام', score: 89 }
      ]
    }
  ],

  complaints: [
    { id: 'CS-401', customer: 'عميل تجريبي أ', branch: 'المنصورة — الجامعة', topic: 'تأخر توصيل طلب', status: 'قيد المتابعة', date: '27/12/2026' },
    { id: 'CS-398', customer: 'عميل تجريبي ب', branch: 'بلقاس — المحكمة', topic: 'استفسار عن صنف بديل', status: 'تم الحل', date: '24/12/2026' }
  ],

  suggestions: [
    { id: 'SG-12', title: 'إضافة تصدير Excel لجدول الطلبات', category: 'تجربة المستخدم', status: 'قيد الدراسة', date: '20/12/2026' }
  ],

  // 51 customizable demo branches across 7 governorates & 18 cities (placeholder phone numbers)
  branchGroups: [
    { gov: 'الدقهلية', city: 'المنصورة', items: [
      { code: 'MAHER', name: 'المنصورة أحمد ماهر', en: 'Mansoura - Ahmed Maher', addr: 'شارع أحمد ماهر — بجوار المسجد الرئيسي', mobile: '0100-000-0101', phone: '050-220-0101' },
      { code: 'TERAA', name: 'المنصورة الترعة', en: 'Mansoura - El Teraa', addr: 'شارع الترعة — ميدان الأديب', mobile: '0100-000-0102', phone: '050-220-0102' },
      { code: 'UNI', name: 'المنصورة الجامعة', en: 'Mansoura - El Gamaa', addr: 'أمام بوابة المستشفى الجامعي', mobile: '0100-000-0103', phone: '050-220-0103' },
      { code: 'GEISH', name: 'المنصورة الجيش', en: 'Mansoura - El Geish', addr: 'شارع الجيش — المنطقة الوسطى', mobile: '0100-000-0104', phone: '050-220-0104' },
      { code: 'SEKKA', name: 'المنصورة السكة الجديدة', en: 'Mansoura - El Sekka', addr: 'أول السكة الجديدة ناحية بورسعيد', mobile: '0100-000-0105', phone: '050-220-0105' },
      { code: 'TOMEH', name: 'المنصورة الطميهي', en: 'Mansoura - El Tamyihi', addr: 'ميدان الطميهي', mobile: '0100-000-0106', phone: '050-220-0106' },
      { code: 'MATAF', name: 'المنصورة المطافي', en: 'Mansoura - El Matafy', addr: 'شارع المطافي — برج الإدارة', mobile: '0100-000-0107', phone: '050-220-0107' },
      { code: 'HELAL', name: 'المنصورة الهلال', en: 'Mansoura - El Helal', addr: 'ميدان المحطة', mobile: '0100-000-0108', phone: '050-220-0108' },
      { code: 'BANK', name: 'المنصورة بنك مصر', en: 'Mansoura - Banque Misr', addr: 'منتصف شارع بنك مصر', mobile: '0100-000-0109', phone: '050-220-0109' },
      { code: 'TOREL', name: 'المنصورة توريل', en: 'Mansoura - Toriel', addr: 'توريل الجديدة — شارع سعد زغلول', mobile: '0100-000-0110', phone: '050-220-0110' },
      { code: 'H-UNI', name: 'المنصورة حي الجامعة', en: 'Mansoura - Hay El Gamaa', addr: 'شارع جيهان — بوابة القرية الأولمبية', mobile: '0100-000-0111', phone: '050-220-0111' },
      { code: 'GEHAN', name: 'المنصورة جيهان', en: 'Mansoura - Gehan', addr: 'شارع جيهان — أمام المساكن', mobile: '0100-000-0112', phone: '050-220-0112' },
      { code: 'SAMIA', name: 'المنصورة سامية الجمل', en: 'Mansoura - Samia Gamal', addr: 'شارع سامية الجمل تقاطع الأديب', mobile: '0100-000-0113', phone: '050-220-0113' },
      { code: 'EMAN', name: 'المنصورة مجمع الإيمان', en: 'Mansoura - El Iman', addr: 'شارع سعد الشربيني', mobile: '0100-000-0114', phone: '050-220-0114' },
      { code: 'MASHA', name: 'المنصورة مشعل', en: 'Mansoura - Mashaal', addr: 'ميدان مشعل', mobile: '0100-000-0115', phone: '050-220-0115' }
    ]},
    { gov: 'الدقهلية', city: 'بلقاس', items: [
      { code: 'BELQ1', name: 'بلقاس الثورة', en: 'Belqas - El Thawra', addr: 'شارع الثورة تقاطع الصناعة', mobile: '0100-000-0201', phone: '050-270-0201' },
      { code: 'BELQ2', name: 'بلقاس المحكمة', en: 'Belqas - El Mahkama', addr: 'شارع المحكمة الرئيسي', mobile: '0100-000-0202', phone: '050-270-0202' },
      { code: 'BELQ3', name: 'بلقاس الشباب', en: 'Belqas - El Shabab', addr: 'أمام نادي الشباب', mobile: '0100-000-0203', phone: '050-270-0203' },
      { code: 'BELQ4', name: 'بلقاس أبو رجيلة', en: 'Belqas - Abu Regila', addr: 'شارع أبو رجيلة', mobile: '0100-000-0204', phone: '050-270-0204' },
      { code: 'BELQ5', name: 'بلقاس الزراعية', en: 'Belqas - El Zeraeya', addr: 'أول الطريق الزراعي', mobile: '0100-000-0205', phone: '050-270-0205' }
    ]},
    { gov: 'الدقهلية', city: 'شربين', items: [
      { code: 'SHRB1', name: 'شربين المحطة', en: 'Sherbin - Station', addr: 'ميدان المحطة', mobile: '0100-000-0301', phone: '050-790-0301' },
      { code: 'SHRB2', name: 'شربين الجيش', en: 'Sherbin - El Geish', addr: 'شارع الجيش', mobile: '0100-000-0302', phone: '050-790-0302' },
      { code: 'SHRB3', name: 'شربين البحر', en: 'Sherbin - El Bahr', addr: 'طريق الكورنيش', mobile: '0100-000-0303', phone: '050-790-0303' }
    ]},
    { gov: 'الدقهلية', city: 'السنبلاوين', items: [
      { code: 'SINB1', name: 'السنبلاوين المركز', en: 'Sinbellawein - Center', addr: 'الشارع الرئيسي', mobile: '0100-000-0401', phone: '050-660-0401' },
      { code: 'SINB2', name: 'السنبلاوين المحطة', en: 'Sinbellawein - Station', addr: 'أمام محطة القطار', mobile: '0100-000-0402', phone: '050-660-0402' }
    ]},
    { gov: 'الدقهلية', city: 'طلخا', items: [
      { code: 'TLKH1', name: 'طلخا الكوبري', en: 'Talkha - Bridge', addr: 'ميدان كوبري طلخا', mobile: '0100-000-0501', phone: '050-250-0501' },
      { code: 'TLKH2', name: 'طلخا البحر الأعظم', en: 'Talkha - Bahr', addr: 'شارع البحر الأعظم', mobile: '0100-000-0502', phone: '050-250-0502' }
    ]},
    { gov: 'الدقهلية', city: 'ميت غمر', items: [
      { code: 'MTGM1', name: 'ميت غمر الحرية', en: 'Mit Ghamr - Horreya', addr: 'شارع الحرية', mobile: '0100-000-0601', phone: '050-690-0601' },
      { code: 'MTGM2', name: 'ميت غمر بورسعيد', en: 'Mit Ghamr - Port Said', addr: 'شارع بورسعيد', mobile: '0100-000-0602', phone: '050-690-0602' }
    ]},
    { gov: 'الدقهلية', city: 'أجا', items: [
      { code: 'AGA01', name: 'أجا الرئيسي', en: 'Aga - Main', addr: 'ميدان المركز', mobile: '0100-000-0701', phone: '050-640-0701' }
    ]},
    { gov: 'الدقهلية', city: 'دكرنس', items: [
      { code: 'DEKR1', name: 'دكرنس السوق', en: 'Dekernes - Market', addr: 'شارع السوق العمومي', mobile: '0100-000-0801', phone: '050-740-0801' }
    ]},
    { gov: 'بورسعيد', city: 'بور سعيد', items: [
      { code: 'PSD01', name: 'بورسعيد طرح البحر', en: 'Port Said - Corniche', addr: 'شارع طرح البحر', mobile: '0100-000-0901', phone: '066-320-0901' },
      { code: 'PSD02', name: 'بورسعيد الجمهورية', en: 'Port Said - Gomhoreya', addr: 'شارع الجمهورية', mobile: '0100-000-0902', phone: '066-320-0902' },
      { code: 'PSD03', name: 'بورسعيد 23 يوليو', en: 'Port Said - 23 July', addr: 'شارع 23 يوليو', mobile: '0100-000-0903', phone: '066-320-0903' },
      { code: 'PSD04', name: 'بورسعيد الشرق', en: 'Port Said - East', addr: 'حي الشرق', mobile: '0100-000-0904', phone: '066-320-0904' },
      { code: 'PSD05', name: 'بورسعيد العرب', en: 'Port Said - Arab', addr: 'حي العرب', mobile: '0100-000-0905', phone: '066-320-0905' }
    ]},
    { gov: 'بورسعيد', city: 'بور فؤاد', items: [
      { code: 'PFD01', name: 'بورفؤاد الرئيسي', en: 'Port Fouad - Main', addr: 'ميدان المعدية', mobile: '0100-000-1001', phone: '066-340-1001' },
      { code: 'PFD02', name: 'بورفؤاد المسطحات', en: 'Port Fouad - North', addr: 'شارع المساكن', mobile: '0100-000-1002', phone: '066-340-1002' }
    ]},
    { gov: 'دمياط', city: 'دمياط القديمة', items: [
      { code: 'DMY01', name: 'دمياط الكورنيش', en: 'Damietta - Corniche', addr: 'شارع الكورنيش', mobile: '0100-000-1101', phone: '057-220-1101' },
      { code: 'DMY02', name: 'دمياط الساعة', en: 'Damietta - Square', addr: 'ميدان الساعة', mobile: '0100-000-1102', phone: '057-220-1102' }
    ]},
    { gov: 'دمياط', city: 'مدينة دمياط الجديدة', items: [
      { code: 'NDM01', name: 'دمياط الجديدة المركزي', en: 'New Damietta - Center', addr: 'المنطقة المركزية', mobile: '0100-000-1201', phone: '057-240-1201' },
      { code: 'NDM02', name: 'دمياط الجديدة الجامعة', en: 'New Damietta - Univ', addr: 'شارع الجامعة', mobile: '0100-000-1202', phone: '057-240-1202' }
    ]},
    { gov: 'الغربية', city: 'طنطا', items: [
      { code: 'TNT01', name: 'طنطا البحر', en: 'Tanta - El Bahr', addr: 'شارع البحر الرئيسي', mobile: '0100-000-1301', phone: '040-330-1301' },
      { code: 'TNT02', name: 'طنطا سعيد', en: 'Tanta - Saeed', addr: 'شارع سعيد', mobile: '0100-000-1302', phone: '040-330-1302' },
      { code: 'TNT03', name: 'طنطا الجلاء', en: 'Tanta - Galaa', addr: 'شارع الجلاء', mobile: '0100-000-1303', phone: '040-330-1303' }
    ]},
    { gov: 'القاهرة', city: 'التجمع الأول', items: [
      { code: 'CAI01', name: 'التجمع الأول مول الإدارة', en: 'First Settlement', addr: 'محور السادات', mobile: '0100-000-1401', phone: '02-2240-1401' }
    ]},
    { gov: 'القاهرة', city: 'حدائق الأهرام', items: [
      { code: 'CAI02', name: 'حدائق الأهرام البوابة الأولى', en: 'Hadayek Al Ahram', addr: 'البوابة الأولى', mobile: '0100-000-1402', phone: '02-3380-1402' }
    ]},
    { gov: 'القاهرة', city: 'مدينتي', items: [
      { code: 'CAI03', name: 'مدينتي أوبن إير', en: 'Madinaty', addr: 'المنطقة التجارية', mobile: '0100-000-1403', phone: '02-2610-1403' }
    ]},
    { gov: 'الإسكندرية', city: 'الإسكندرية', items: [
      { code: 'ALX01', name: 'الإسكندرية سموحة', en: 'Alexandria - Smouha', addr: 'شارع فوزي معاذ', mobile: '0100-000-1501', phone: '03-420-1501' },
      { code: 'ALX02', name: 'الإسكندرية محرم بك', en: 'Alexandria - Moharam Bek', addr: 'ميدان الرصافة', mobile: '0100-000-1502', phone: '03-420-1502' }
    ]},
    { gov: 'كفر الشيخ', city: 'كفر الشيخ', items: [
      { code: 'KFS01', name: 'كفر الشيخ النبوي', en: 'Kafr El Sheikh', addr: 'شارع النبوي المهندس', mobile: '0100-000-1601', phone: '047-320-1601' }
    ]}
  ]
};
