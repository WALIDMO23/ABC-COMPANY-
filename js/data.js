/* Fictional ABC Company lab content. Department choices are demo-only and are not AD group membership. */
window.ABC_DATA = {
  brand: {
    name: 'ABC Company',
    tagline: 'Ideas into reliable systems.',
    orgAr: 'بوابة ABC Company التجريبية',
    orgEn: 'ABC Company Lab Portal',
    domainHint: 'portal.abc.local'
  },

  company: {
    about: {
      ar: 'ABC Company شركة خيالية للتقنيات والخدمات المؤسسية. تطور حلولاً رقمية وتدير خدمات توزيع تجريبية ضمن بيئة تدريبية.',
      en: 'ABC Company is a fictional business technology and corporate services firm. It develops digital solutions and operates demo distribution services for an infrastructure lab.'
    },
    mission: {
      ar: 'تقديم خدمات موثوقة من خلال فرق متعاونة وتقنيات قابلة للإدارة.',
      en: 'Deliver dependable services through collaborative teams and maintainable technology.'
    },
    vision: {
      ar: 'أن تكون بيئة العمل الرقمية واضحة وآمنة وسهلة الاستخدام.',
      en: 'Make the digital workplace clear, secure, and straightforward to use.'
    },
    contact: {
      ar: 'قناة التواصل في هذا العرض تجريبية. لا تُدخل بيانات شخصية أو معلومات عمل حقيقية.',
      en: 'Contact channels in this demo are illustrative. Do not enter personal or real business information.'
    },
    departments: [
      { id: 'hr', group: 'HR-Group', ar: 'الموارد البشرية', en: 'Human Resources', responsibilityAr: 'خدمات الموظفين والإجازات والسياسات والتوعية الداخلية.', responsibilityEn: 'Employee services, leave guidance, policies, and internal communications.', servicesAr: ['دليل الموظف والسياسات', 'طلبات الإجازة', 'استفسارات الحضور'], servicesEn: ['Employee handbook and policies', 'Leave requests', 'Attendance questions'], metrics: [['طلبات الموظفين التجريبية', 'Demo employee requests', 4], ['إعلانات الموارد البشرية', 'HR notices', 2]], newsAr: 'تذكير تجريبي: راجع سياسة الحضور قبل إرسال طلب جديد.', newsEn: 'Demo reminder: review the attendance guide before submitting a request.', resourceAr: 'دليل الإجازات والحضور — محتوى تدريبي فقط.', resourceEn: 'Leave and attendance guide — training content only.' },
      { id: 'sales', group: 'Sales-Group', ar: 'المبيعات', en: 'Sales', responsibilityAr: 'تعريف العملاء بخدمات ABC ومتابعة الاستفسارات التجريبية.', responsibilityEn: 'Introduce ABC services and review fictional customer inquiries.', servicesAr: ['ملخص الاستفسارات', 'مواد تعريف الخدمات', 'تحديثات المبيعات'], servicesEn: ['Inquiry summary', 'Service briefs', 'Sales updates'], metrics: [['فرص تجريبية', 'Demo opportunities', 12], ['استفسارات هذا الشهر', 'Inquiries this month', 7]], newsAr: 'تحديث تجريبي: أُضيف ملخص خدمات المنصة إلى مواد الفريق.', newsEn: 'Demo update: the platform services brief was added to team resources.', resourceAr: 'كتالوج الخدمات التجريبي — لا يمثل عروضاً فعلية.', resourceEn: 'Demo services catalog — not a real offer.' },
      { id: 'finance', group: 'Finance-Group', ar: 'المالية', en: 'Finance', responsibilityAr: 'إرشادات المصروفات الداخلية ومراجع المستندات التدريبية.', responsibilityEn: 'Internal expense guidance and training document references.', servicesAr: ['طلب مصروف تجريبي', 'إرشادات الفواتير', 'قائمة إقفال الشهر'], servicesEn: ['Demo expense request', 'Invoice guidance', 'Month-end checklist'], metrics: [['طلبات مصروف تجريبية', 'Demo expense requests', 3], ['مستندات إرشادية', 'Guides available', 2]], newsAr: 'تذكير تجريبي: أرفق غرض المصروف في نموذج التدريب.', newsEn: 'Demo reminder: include the purpose in the training expense form.', resourceAr: 'قائمة المصروفات وإقفال الشهر — مثال تدريبي.', resourceEn: 'Expense and month-end checklist — training example.' },
      { id: 'dev', group: 'Dev-Group', ar: 'التطوير (DEV)', en: 'Development (DEV)', responsibilityAr: 'تطوير تطبيقات الشركة ومراجعة التحسينات والمشكلات التقنية.', responsibilityEn: 'Build company applications and review improvements and technical issues.', servicesAr: ['ملاحظات الإصدار', 'قائمة مراجعة الكود', 'طلب تحسين تجريبي'], servicesEn: ['Release notes', 'Code review checklist', 'Demo improvement request'], metrics: [['مشروعات تدريبية', 'Lab projects', 3], ['تحديثات إصدار', 'Release updates', 2]], newsAr: 'تحديث تجريبي: يجري إعداد إصدار تدريبي جديد لبوابة الموظفين.', newsEn: 'Demo update: a new training release of the employee portal is being prepared.', resourceAr: 'مساحة مشروعات التدريب — لا ترفع شيفرة سرية.', resourceEn: 'Training project workspace — do not upload confidential code.' },
      { id: 'it', group: 'IT-Support', ar: 'تقنية المعلومات', en: 'IT', responsibilityAr: 'إرشادات الدعم التقني وخدمات الحسابات والأجهزة والصيانة.', responsibilityEn: 'Technical support guidance, account and device services, and maintenance.', servicesAr: ['استكشاف أعطال أساسي', 'طلب دعم تجريبي', 'جدول الصيانة'], servicesEn: ['Basic troubleshooting', 'Demo support request', 'Maintenance schedule'], metrics: [['طلبات دعم تجريبية', 'Demo support requests', 5], ['تنبيهات صيانة', 'Maintenance notices', 1]], newsAr: 'صيانة تجريبية: نافذة التدريب القادمة يوم الجمعة من 18:00 إلى 18:30.', newsEn: 'Demo maintenance: the next lab window is Friday, 18:00–18:30.', resourceAr: 'ابدأ بإعادة تشغيل الجهاز وتحقق من اتصال الشبكة قبل فتح طلب تدريبي.', resourceEn: 'Restart the device and check network connectivity before opening a training request.' },
      { id: 'management', group: '', ar: 'الإدارة', en: 'Management', responsibilityAr: 'متابعة الإعلانات والمعلومات العامة وملخصات الأقسام التجريبية.', responsibilityEn: 'Review company announcements, general information, and demo department summaries.', servicesAr: ['ملخص الأقسام', 'إعلانات الشركة', 'مراجعة المحتوى'], servicesEn: ['Department summary', 'Company announcements', 'Content review'], metrics: [['الأقسام', 'Departments', 5], ['إعلانات الشركة', 'Company notices', 2]], newsAr: 'اجتماع تجريبي: مراجعة أهداف الأقسام يوم الاثنين الساعة 10:00.', newsEn: 'Demo meeting: department goals review, Monday at 10:00.', resourceAr: 'ملخص الإدارة مكوّن من بيانات توضيحية محلية فقط.', resourceEn: 'Management summary uses illustrative local demo data only.' }
    ],
    locations: [
      { ar: 'مركز الابتكار — المقر الرئيسي (HQ)', en: 'Innovation Center — Headquarters (HQ)' },
      { ar: 'مكتب أفق — الفرع الأول (BR1)', en: 'Horizon Office — Branch 1 (BR1)' },
      { ar: 'مكتب مدار — الفرع الثاني (BR2)', en: 'Orbit Office — Branch 2 (BR2)' },
      { ar: 'مركز الإمداد التجريبي — المستودع', en: 'Demo Supply Center — Warehouse' }
    ]
  },

  demoUsers: [
    'Walid Mohamed', 'Mohamed Zohdy', 'Hana Mohamed', 'Ahmed Salem',
    'John Jack', 'Michel Jackson', 'Jana Mohamed', 'Salma'
  ],

  announcements: [
    { id: 'ANN-1', department: 'all', titleAr: 'إطلاق مساحة العمل التجريبية', titleEn: 'Demo workspace is open', bodyAr: 'هذه البوابة الخيالية تجمع معلومات الشركة وخدمات الموظفين ضمن مختبر تدريبي.', bodyEn: 'This fictional portal brings company information and employee services together for a training lab.', date: '2026-12-29' },
    { id: 'ANN-2', department: 'all', titleAr: 'تذكير بخصوص بيانات التدريب', titleEn: 'Training data reminder', bodyAr: 'استخدم بيانات تجريبية فقط. لا تُدخل معلومات شخصية أو تشغيلية حقيقية.', bodyEn: 'Use demo data only. Do not enter real personal or operational information.', date: '2026-12-29' },
    { id: 'ANN-HR', department: 'hr', titleAr: 'دليل الموارد البشرية التجريبي', titleEn: 'Demo HR handbook', bodyAr: 'تتوفر إرشادات تدريبية حول الإجازات والحضور في لوحة الموارد البشرية.', bodyEn: 'Training guidance for leave and attendance is available on the HR dashboard.', date: '2026-12-29' },
    { id: 'ANN-SALES', department: 'sales', titleAr: 'مواد تعريف خدمات ABC', titleEn: 'ABC service brief', bodyAr: 'راجع مواد الخدمات الخيالية قبل إعداد ملخص الاستفسارات.', bodyEn: 'Review the fictional service brief before preparing the inquiry summary.', date: '2026-12-29' },
    { id: 'ANN-FIN', department: 'finance', titleAr: 'نموذج المصروفات التدريبي', titleEn: 'Training expense form', bodyAr: 'استخدم النموذج لأغراض العرض فقط ولا تسجل مبالغ حقيقية.', bodyEn: 'Use the form for demonstration only; do not enter real amounts.', date: '2026-12-29' },
    { id: 'ANN-DEV', department: 'dev', titleAr: 'تحديث مشروع البوابة', titleEn: 'Portal project update', bodyAr: 'تمت إضافة قائمة مراجعة صغيرة لمشروع الواجهة التجريبي.', bodyEn: 'A short checklist was added to the demo interface project.', date: '2026-12-29' },
    { id: 'ANN-IT', department: 'it', titleAr: 'نافذة صيانة المختبر', titleEn: 'Lab maintenance window', bodyAr: 'موعد الصيانة في هذا الإعلان توضيحي وليس موعداً فعلياً.', bodyEn: 'The maintenance time in this notice is illustrative, not an actual schedule.', date: '2026-12-29' }
  ],

  defaultUser: {
    name: '', nameEn: '', username: '', department: '', jobTitle: 'Demo employee',
    jobTitleEn: 'Demo employee', branch: 'Innovation Center (HQ)',
    branchEn: 'Innovation Center (HQ)', branchScope: 'مركز الابتكار (HQ)',
    printSignature: true, annualBalance: 12, cycleLabel: 'Demo balance',
    officialHolidayCount: 0, officialHolidayNote: 'Demo information only',
    weeklyOffDay: 5
  },

  i18n: {
    ar: {
      home: 'الرئيسية', overview: 'الرئيسية', companyHome: 'الرئيسية', companyInfo: 'عن الشركة',
      branches: 'المواقع', notifications: 'الإشعارات', management: 'الإدارة', departmentDashboard: 'لوحة القسم',
      announcements: 'الإعلانات', employeePortal: 'بوابة الموظف', customerService: 'خدمة العملاء',
      companySection: 'معلومات الشركة', demoNotice: 'عرض تدريبي فقط: البيانات محلية في هذا المتصفح، وليست مصادقة أو بيانات مشتركة.',
      demoOnly: 'تجريبي فقط', features: 'الخدمات',
      aboutTitle: 'عن ABC Company', departmentsTitle: 'الأقسام والمسؤوليات',
      locationsTitle: 'المواقع التجريبية', contactTitle: 'التواصل',
      announcementsTitle: 'إعلانات الشركة', announcementsNote: 'محتوى خيالي تجريبي محفوظ في هذا المتصفح فقط.',
      announcementTitleAr: 'عنوان الإعلان بالعربية', announcementTitleEn: 'عنوان الإعلان بالإنجليزية',
      announcementBodyAr: 'نص الإعلان بالعربية', announcementBodyEn: 'نص الإعلان بالإنجليزية',
      addAnnouncement: 'إضافة إعلان تجريبي', removeAnnouncement: 'حذف',
      requestService: 'إرسال استفسار أو طلب', viewBranches: 'عرض المواقع',
      companyIntro: 'شركة خيالية للتقنيات والخدمات المؤسسية ضمن مختبر تدريبي.',
      suggestions: 'اقتراحات الموظفين', cs: 'خدمة العملاء',
      csRequests: 'الطلبات', csNew: 'إرسال استفسار أو طلب', csComplaints: 'الاستفسارات والشكاوى',
      complaints: 'الاستفسارات والشكاوى', departments: 'الأقسام', hr: 'الموارد البشرية',
      hrRequests: 'الطلبات', myRequests: 'طلباتي', interviews: 'فرص داخلية تجريبية',
      evaluationsGroup: 'التقييمات', evaluations: 'ملخصات التدريب',
      addList: 'إضافة قائمة', searchAll: 'بحث عام…', logout: 'تسجيل الخروج',
      closeAll: 'إغلاق الكل', account: 'حسابي', appearance: 'المظهر', messages: 'الرسائل',
      addRequest: 'إضافة طلب', back: 'السابق', next: 'التالي',
      welcomeBack: 'بوابة ABC Company التجريبية', loginSub: 'اختر مستخدم المختبر والقسم لعرض لوحة توضيحية.',
      rememberMe: 'تذكر الاختيار على هذا الجهاز',
      loginUser: 'مستخدم المختبر', loginDepartment: 'القسم التجريبي', signIn: 'فتح اللوحة التجريبية'
    },
    en: {
      home: 'Home', overview: 'Company Home', companyHome: 'Company Home', companyInfo: 'About the Company',
      branches: 'Locations', notifications: 'Notifications', management: 'Management', departmentDashboard: 'Department Dashboard',
      announcements: 'Announcements', employeePortal: 'Employee Portal', customerService: 'Customer Service',
      companySection: 'Company Information', demoNotice: 'Training demo only: data stays in this browser; it is not authentication or shared company data.',
      demoOnly: 'Demo only', features: 'Services',
      aboutTitle: 'About ABC Company', departmentsTitle: 'Departments and Responsibilities',
      locationsTitle: 'Demo Locations', contactTitle: 'Contact',
      announcementsTitle: 'Company Announcements', announcementsNote: 'Fictional demo content stored in this browser only.',
      announcementTitleAr: 'Announcement title in Arabic', announcementTitleEn: 'Announcement title in English',
      announcementBodyAr: 'Announcement text in Arabic', announcementBodyEn: 'Announcement text in English',
      addAnnouncement: 'Add Demo Announcement', removeAnnouncement: 'Remove',
      requestService: 'Send an Inquiry or Request', viewBranches: 'View Locations',
      companyIntro: 'A fictional business technology and corporate services company for a training lab.',
      suggestions: 'Employee Suggestions', cs: 'Customer Service',
      csRequests: 'Requests', csNew: 'Submit an Inquiry or Request', csComplaints: 'Inquiries and Complaints',
      complaints: 'Inquiries and Complaints', departments: 'Departments', hr: 'Human Resources',
      hrRequests: 'Requests', myRequests: 'My Requests', interviews: 'Demo Internal Opportunities',
      evaluationsGroup: 'Evaluations', evaluations: 'Training Summaries',
      addList: 'Add List', searchAll: 'Global search…', logout: 'Sign Out',
      closeAll: 'Close All', account: 'My Profile', appearance: 'Appearance', messages: 'Messages',
      addRequest: 'New Request', back: 'Back', next: 'Forward',
      welcomeBack: 'ABC Company Lab Portal', loginSub: 'Choose a lab user and demo department to open a sample dashboard.',
      rememberMe: 'Remember selections on this device',
      loginUser: 'Lab user', loginDepartment: 'Demo department', signIn: 'Open Demo Dashboard'
    }
  },

  requestTypes: [
    { id: 'leave', label: 'إجازة تدريبية', labelEn: 'Demo Leave', icon: 'calendar' },
    { id: 'expense', label: 'طلب مصروف تجريبي', labelEn: 'Demo Expense Request', icon: 'fileText' },
    { id: 'support', label: 'طلب دعم تقني', labelEn: 'Demo IT Support', icon: 'settings' },
    { id: 'improvement', label: 'اقتراح تحسين', labelEn: 'Improvement Suggestion', icon: 'bulb' }
  ],

  requests: [
    { id: 'DEMO-1001', type: 'leave', typeLabel: 'إجازة تدريبية', typeLabelEn: 'Demo Leave', subType: 'يوم واحد', subTypeEn: 'One day', days: 1, date: '2027-01-12', status: 'review', statusLabel: 'قيد المراجعة', statusLabelEn: 'In review', submittedAt: '28/12/2026 09:00', reply: '', note: 'مثال تدريبي فقط', deductNote: 'لا يخصم رصيداً حقيقياً', steps: [{ title: 'إرسال تجريبي', by: 'Lab employee', at: '28/12/2026 09:00', done: true }, { title: 'مراجعة توضيحية', by: 'Demo HR', at: '—', done: false }] },
    { id: 'DEMO-1002', type: 'support', typeLabel: 'دعم تقني', typeLabelEn: 'IT Support', subType: 'شبكة المختبر', subTypeEn: 'Lab network', days: 1, date: '2026-12-20', status: 'done', statusLabel: 'تم الحل تجريبياً', statusLabelEn: 'Demo resolved', submittedAt: '20/12/2026 10:15', reply: 'أُعيد الاتصال في بيئة التدريب.', note: 'مثال افتراضي لاستكشاف الاتصال', deductNote: 'لا ينطبق', steps: [{ title: 'إرسال تجريبي', by: 'Lab employee', at: '20/12/2026 10:15', done: true }, { title: 'حل توضيحي', by: 'Demo IT', at: '20/12/2026 10:45', done: true }] },
    { id: 'DEMO-1003', type: 'expense', typeLabel: 'طلب مصروف تجريبي', typeLabelEn: 'Demo Expense Request', subType: 'مواد مختبر', subTypeEn: 'Lab materials', days: 1, date: '2026-12-18', status: 'approved', statusLabel: 'مقبول تجريبياً', statusLabelEn: 'Demo approved', tableStatus: 'مكتمل تجريبياً', submittedAt: '18/12/2026 11:30', reply: 'تمت المراجعة في المثال التدريبي.', note: 'لا توجد مبالغ فعلية', deductNote: 'لا ينطبق', steps: [{ title: 'إرسال تجريبي', by: 'Lab employee', at: '18/12/2026 11:30', done: true }, { title: 'مراجعة مالية توضيحية', by: 'Demo Finance', at: '18/12/2026 12:00', done: true }] }
  ],

  notifications: [
    { id: 'N-101', category: 'hr', categoryLabel: 'موارد بشرية تجريبية', title: 'تم تحديث دليل الموظف التجريبي', titleEn: 'Demo employee guide updated', body: 'راجع الإرشادات التدريبية قبل إرسال طلب.', bodyEn: 'Review the training guidance before submitting a request.', meta: 'Demo HR', date: '2026-12-29', time: '09:00', read: false, link: 'department' },
    { id: 'N-102', category: 'system', categoryLabel: 'تنبيه مختبر', title: 'تذكير: لا تستخدم بيانات حقيقية', titleEn: 'Reminder: do not use real data', body: 'هذا الموقع لا يتصل بخدمات Active Directory.', bodyEn: 'This website does not connect to Active Directory.', meta: 'Lab notice', date: '2026-12-29', time: '08:30', read: true, link: 'company' }
  ],

  messages: [
    { id: 'M-1', from: 'فريق الموارد البشرية التجريبي', fromEn: 'Demo HR Team', subject: 'دليل الموظف', subjectEn: 'Employee guide', body: 'استخدم محتوى السياسات لأغراض التدريب فقط.', bodyEn: 'Use policy content for training only.', time: 'اليوم 09:00', read: false },
    { id: 'M-2', from: 'فريق تقنية المعلومات التجريبي', fromEn: 'Demo IT Team', subject: 'مساعدة المختبر', subjectEn: 'Lab help', body: 'تحقق من اتصال جهاز المختبر قبل فتح طلب دعم.', bodyEn: 'Check the lab device connection before opening a support request.', time: 'أمس 16:00', read: true }
  ],

  interviews: [
    { id: 'LAB-OP-1', role: 'مساعد مختبر التطبيقات', roleEn: 'Application Lab Assistant', branch: 'Innovation Center (HQ)', deadline: '2027-02-10', status: 'مثال تدريبي', statusEn: 'Training example', type: 'فرصة خيالية', typeEn: 'Fictional opportunity' },
    { id: 'LAB-OP-2', role: 'منسق خدمات الموظفين', roleEn: 'Employee Services Coordinator', branch: 'Horizon Office (BR1)', deadline: '2027-02-18', status: 'مثال تدريبي', statusEn: 'Training example', type: 'فرصة خيالية', typeEn: 'Fictional opportunity' }
  ],

  evaluations: [
    { month: 'ديسمبر 2026', monthEn: 'December 2026', total: 92, grade: 'مثال تدريبي', gradeEn: 'Demo', status: 'بيانات توضيحية', statusEn: 'Illustrative data', items: [{ name: 'التعاون', nameEn: 'Collaboration', score: 94 }, { name: 'التعلم', nameEn: 'Learning', score: 90 }] }
  ],

  complaints: [
    { id: 'INQ-DEMO-1', customer: 'Sample Customer A', branch: 'Innovation Center (HQ)', topic: 'استفسار تجريبي عن خدمات المنصة', topicEn: 'Demo inquiry about platform services', status: 'قيد المتابعة التجريبية', statusEn: 'Demo in progress', date: '27/12/2026' },
    { id: 'INQ-DEMO-2', customer: 'Sample Customer B', branch: 'Orbit Office (BR2)', topic: 'ملاحظة تدريبية عن طلب خدمة', topicEn: 'Training note about a service request', status: 'تم الحل تجريبياً', statusEn: 'Demo resolved', date: '24/12/2026' }
  ],

  suggestions: [
    { id: 'SG-DEMO-1', title: 'إضافة قائمة مراجعة للبوابة', titleEn: 'Add a portal checklist', category: 'تجربة الموظف', categoryEn: 'Employee experience', status: 'قيد الدراسة التجريبية', statusEn: 'Demo review', date: '20/12/2026' }
  ],

  branchGroups: [
    { gov: 'مواقع تدريبية', govEn: 'Demo sites', city: 'المقر الرئيسي', cityEn: 'Headquarters', items: [{ code: 'HQ', name: 'مركز الابتكار — المقر الرئيسي', en: 'Innovation Center — HQ', addr: 'موقع خيالي ضمن مختبر ABC Company', addrEn: 'Fictional site in the ABC Company lab', mobile: 'غير متاح', phone: 'غير متاح' }] },
    { gov: 'مواقع تدريبية', govEn: 'Demo sites', city: 'الفرع الأول', cityEn: 'Branch 1', items: [{ code: 'BR1', name: 'مكتب أفق — الفرع الأول', en: 'Horizon Office — BR1', addr: 'موقع خيالي ضمن مختبر ABC Company', addrEn: 'Fictional site in the ABC Company lab', mobile: 'غير متاح', phone: 'غير متاح' }] },
    { gov: 'مواقع تدريبية', govEn: 'Demo sites', city: 'الفرع الثاني', cityEn: 'Branch 2', items: [{ code: 'BR2', name: 'مكتب مدار — الفرع الثاني', en: 'Orbit Office — BR2', addr: 'موقع خيالي ضمن مختبر ABC Company', addrEn: 'Fictional site in the ABC Company lab', mobile: 'غير متاح', phone: 'غير متاح' }] },
    { gov: 'مواقع تدريبية', govEn: 'Demo sites', city: 'المستودع', cityEn: 'Warehouse', items: [{ code: 'WH', name: 'مركز الإمداد التجريبي', en: 'Demo Supply Center', addr: 'موقع خيالي ضمن مختبر ABC Company', addrEn: 'Fictional site in the ABC Company lab', mobile: 'غير متاح', phone: 'غير متاح' }] }
  ]
};
