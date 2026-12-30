/* ABC Company Portal - Page Renderers & Interactive Handlers */
window.ABC_PAGES = (function () {
  var I = window.ABC_ICONS;
  var esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  function t(key) {
    var lang = window.ABC_STORE.get().lang || 'ar';
    return (window.ABC_DATA.i18n[lang] && window.ABC_DATA.i18n[lang][key]) || key;
  }

  function pillClass(req) {
    var lbl = req.tableStatus || req.statusLabel;
    if (req.status === 'review') return 'info';
    if (req.status === 'rejected') return 'danger';
    if (lbl === 'تم التنفيذ' || req.status === 'approved' || req.status === 'done') return 'ok';
    return 'neutral';
  }

  /* ======================== LOGIN ======================== */
  function renderLogin(root, app) {
    var st = window.ABC_STORE.get();
    var isEn = st.lang === 'en';
    root.innerHTML =
      '<div class="login-page">' +
        '<section class="login-brand">' +
          '<img class="login-hero-mark" src="assets/abc-mark.svg" alt="ABC Company Logo">' +
          '<h1 class="login-hero-title">ABC</h1>' +
          '<div class="login-hero-sub">COMPANY</div>' +
          '<p class="login-hero-tagline">' + esc(window.ABC_DATA.brand.tagline) + '</p>' +
        '</section>' +
        '<section class="login-panel">' +
          '<form class="login-card" id="login-form" novalidate>' +
            '<div class="login-card-top">' +
              '<button type="button" class="login-lang" id="login-lang-btn">' + (isEn ? 'عربي' : 'EN') + '</button>' +
            '</div>' +
            '<h2>' + esc(t('welcomeBack')) + '</h2>' +
            '<p class="login-sub">' + esc(t('loginSub')) + '</p>' +
            '<div class="login-field">' +
              '<label for="login-user">' + esc(t('loginUser')) + '</label>' +
              '<div class="login-input-wrap">' + I('user') +
                '<input id="login-user" autocomplete="username" value="' + esc(st.rememberMe ? st.user.username : '') + '" placeholder="1042">' +
              '</div>' +
            '</div>' +
            '<div class="login-field">' +
              '<label for="login-pass">' + esc(t('loginPass')) + '</label>' +
              '<div class="login-input-wrap">' + I('lock') +
                '<input id="login-pass" type="password" autocomplete="current-password" placeholder="•••••">' +
                '<button type="button" class="login-eye" id="login-eye-btn" aria-label="Show password">' + I('eye') + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="login-row">' +
              '<label><input type="checkbox" id="login-remember" ' + (st.rememberMe ? 'checked' : '') + '> ' + esc(t('rememberMe')) + '</label>' +
              '<a href="#/forgot" id="login-forgot">' + esc(t('forgotPass')) + '</a>' +
            '</div>' +
            '<button type="submit" class="login-submit">' + esc(t('signIn')) + '</button>' +
            '<div class="login-demo-hint">' +
              (isEn ? 'Demo only: code <b>1042</b> / password <b>abc123</b>. Not secure or shared.' : 'تجريبي فقط: الكود <b>1042</b> / كلمة المرور <b>abc123</b>. لا يوفر دخولاً آمناً أو بيانات مشتركة.') +
            '</div>' +
          '</form>' +
        '</section>' +
      '</div>';

    document.getElementById('login-lang-btn').addEventListener('click', function () {
      st.lang = st.lang === 'ar' ? 'en' : 'ar';
      document.documentElement.setAttribute('lang', st.lang);
      document.documentElement.setAttribute('dir', st.lang === 'en' ? 'ltr' : 'rtl');
      window.ABC_STORE.save();
      renderLogin(root, app);
    });

    var eyeBtn = document.getElementById('login-eye-btn');
    var passEl = document.getElementById('login-pass');
    eyeBtn.addEventListener('click', function () {
      var isPwd = passEl.type === 'password';
      passEl.type = isPwd ? 'text' : 'password';
      eyeBtn.innerHTML = I(isPwd ? 'eyeOff' : 'eye');
    });

    document.getElementById('login-forgot').addEventListener('click', function (e) {
      e.preventDefault();
      app.openForgotModal();
    });

    document.getElementById('login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var u = document.getElementById('login-user').value.trim();
      var p = passEl.value;
      if (!u) { app.toast(isEn ? 'Please enter username' : 'أدخل اسم الدخول أو كود الموظف', 'err'); return; }
      var matchesDemoUser = (u === st.user.username || u === st.user.loginAlias);
      if (!matchesDemoUser || p !== st.user.password) {
        app.toast(isEn ? 'Use the demo account shown above.' : 'استخدم بيانات الدخول التجريبية الموضحة أعلاه.', 'err');
        return;
      }
      st.loggedIn = true;
      st.rememberMe = document.getElementById('login-remember').checked;
      window.ABC_STORE.save();
      app.toast(isEn ? 'Welcome back!' : 'تم تسجيل الدخول بنجاح', 'ok');
      app.navigate('overview');
    });
  }

  /* ======================== MY REQUESTS ======================== */
  function renderRequests(el, app) {
    var st = window.ABC_STORE.get();
    var isEn = st.lang === 'en';
    var reviewCount = st.requests.filter(function (r) { return r.status === 'review'; }).length;

    var chipsHtml = window.ABC_DATA.requestTypes.map(function (tp) {
      return '<button type="button" class="chip" data-new-type="' + esc(tp.id) + '">' +
        I(tp.icon) + '<span>' + esc(isEn ? tp.labelEn : tp.label) + '</span></button>';
    }).join('');

    var rowsHtml = st.requests.map(function (r) {
      var tp = window.ABC_DATA.requestTypes.find(function (x) { return x.id === r.type; }) || { icon: 'calendar' };
      var stLbl = r.tableStatus || r.statusLabel;
      return '<tr class="clickable" data-open-req="' + esc(r.id) + '">' +
        '<td><span class="num"><b>' + esc(r.id) + '</b></span></td>' +
        '<td><div class="row nowrap" style="gap:9px">' + I(tp.icon) +
          '<div><b>' + esc(r.typeLabel) + '</b><div class="sub">' + esc(r.subType) + ' · ' + esc(r.days) + (isEn ? ' day' : ' يوم') + ' · <span class="num">' + esc(r.date) + '</span></div></div></div></td>' +
        '<td><span class="pill stretch ' + pillClass(r) + '">' + esc(stLbl) + '</span></td>' +
        '<td><span class="num nowrap">' + esc(r.submittedAt) + '</span></td>' +
        '<td><small class="muted">' + esc(r.reply || '') + '</small></td>' +
      '</tr>';
    }).join('');

    el.innerHTML =
      '<div class="page-h">' +
        '<div><h2>' + esc(t('myRequests')) + '</h2></div>' +
        '<div class="row"><button type="button" class="btn primary" id="btn-add-req">' + I('plus') + esc(t('addRequest')) + '</button></div>' +
      '</div>' +

      '<div class="kbar ' + (st.kpiCollapsed ? 'collapsed' : '') + '" id="req-kbar">' +
        (st.kpiCollapsed ? '<span>' + (isEn ? 'KPI cards hidden' : 'الكروت مخفية — اضغط للعرض') + '</span>' :
        '<div class="grid auto">' +
          '<div class="kpi accent click" id="kpi-balance" title="' + (isEn ? 'View balance' : 'عرض التفاصيل') + '">' +
            '<div class="l">' + (isEn ? 'Available Annual Balance' : 'رصيدي الاعتيادي المتاح') + '</div>' +
            '<div class="v">' + esc(st.user.annualBalance.toFixed(2)) + '</div>' +
            '<div class="s">' + esc(st.user.cycleLabel) + '</div>' +
          '</div>' +
          '<div class="kpi">' +
            '<div class="l">' + (isEn ? 'Official Holidays This Month' : 'إجازة رسمية في الشهر') + '</div>' +
            '<div class="v">' + esc(st.user.officialHolidayCount) + '</div>' +
            '<div class="s">' + esc(st.user.officialHolidayNote) + '</div>' +
          '</div>' +
          '<div class="kpi">' +
            '<div class="l">' + (isEn ? 'Pending Requests' : 'طلبات قيد المراجعة') + '</div>' +
            '<div class="v">' + reviewCount + '</div>' +
            '<div class="s">' + (reviewCount ? (isEn ? 'Awaiting action' : 'تنتظر اعتماد المشرف') : (isEn ? 'None' : 'لا شيء')) + '</div>' +
          '</div>' +
        '</div>') +
        '<button type="button" class="kbar-tg" id="kbar-toggle" title="' + (isEn ? 'Toggle cards' : 'إخفاء / إظهار الكروت') + '">' +
          I(st.kpiCollapsed ? 'chevDown' : 'chevUp') +
        '</button>' +
      '</div>' +

      '<div class="quick-types">' + chipsHtml + '</div>' +

      '<div class="card">' +
        '<div class="row between" style="margin-bottom:10px">' +
          '<small class="muted">' + st.requests.length + (isEn ? ' rows' : ' صف') + '</small>' +
          '<small class="muted">' + (isEn ? 'Click any row to view details' : 'اضغط على أي صف لعرض التفاصيل والمسار') + '</small>' +
        '</div>' +
        '<div class="tbl-wrap">' +
          '<table class="tbl">' +
            '<thead><tr>' +
              '<th style="width:110px">' + (isEn ? 'ID' : 'الرقم') + '</th>' +
              '<th>' + (isEn ? 'Request' : 'الطلب') + '</th>' +
              '<th style="width:36%">' + (isEn ? 'Status' : 'الحالة') + '</th>' +
              '<th style="width:150px">' + (isEn ? 'Submitted' : 'التقديم') + '</th>' +
              '<th style="width:120px">' + (isEn ? 'Reply' : 'الرد') + '</th>' +
            '</tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    document.getElementById('btn-add-req').addEventListener('click', function () { app.openNewRequestModal('leave'); });
    document.getElementById('kbar-toggle').addEventListener('click', function () {
      st.kpiCollapsed = !st.kpiCollapsed;
      window.ABC_STORE.save();
      renderRequests(el, app);
    });
    var kb = document.getElementById('kpi-balance');
    if (kb) kb.addEventListener('click', function () { app.toast((isEn ? 'Annual balance: ' : 'رصيد الإجازات الاعتيادية المتاح: ') + st.user.annualBalance + (isEn ? ' day(s)' : ' يوم'), 'ok'); });

    el.querySelectorAll('[data-new-type]').forEach(function (btn) {
      btn.addEventListener('click', function () { app.openNewRequestModal(btn.getAttribute('data-new-type')); });
    });
    el.querySelectorAll('[data-open-req]').forEach(function (row) {
      row.addEventListener('click', function () { app.navigate('request:' + row.getAttribute('data-open-req')); });
    });
  }

  /* ======================== REQUEST DETAIL ======================== */
  function buildCalendarStrip(isoDate, weeklyOffDay) {
    var base = new Date(isoDate + 'T12:00:00');
    if (isNaN(base.getTime())) base = new Date();
    var dayNames = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
    var months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var html = '';
    for (var offset = -3; offset <= 3; offset++) {
      var d = new Date(base);
      d.setDate(base.getDate() + offset);
      var isSel = offset === 0;
      var isOff = d.getDay() === weeklyOffDay;
      html += '<div class="cal-day ' + (isSel ? 'selected' : '') + ' ' + (isOff ? 'off' : '') + '">' +
        (offset === -3 ? '<span class="tag">' + months[d.getMonth()] + '</span>' : '') +
        '<span>' + dayNames[d.getDay()] + '</span>' +
        '<b>' + d.getDate() + '</b>' +
        (isOff ? '<span class="tag">أسبوعية</span>' : '') +
      '</div>';
    }
    return html;
  }

  function renderRequestDetail(el, app, id) {
    var st = window.ABC_STORE.get();
    var req = st.requests.find(function (r) { return r.id === id; });
    if (!req) {
      el.innerHTML = '<div class="card"><h3>الطلب غير موجود</h3><button class="btn primary" id="back-reqs">العودة إلى طلباتي</button></div>';
      document.getElementById('back-reqs').addEventListener('click', function () { app.navigate('requests'); });
      return;
    }

    var stampCls = req.status === 'review' ? 'info' : (req.status === 'rejected' ? 'danger' : '');
    var stampTxt = req.status === 'review' ? 'قيد المراجعة' : (req.status === 'rejected' ? 'مرفوض' : 'مقبول');

    var stepsHtml = req.steps.map(function (s) {
      return '<div class="tl-item ' + (s.done ? '' : 'pending') + '">' +
        '<div class="tl-dot">' + I(s.done ? 'check' : 'clock') + '</div>' +
        '<div class="tl-body"><b>' + esc(s.title) + '</b><small>' + esc(s.by) + ' · <span class="num">' + esc(s.at) + '</span></small></div>' +
      '</div>';
    }).join('');

    el.innerHTML =
      '<div class="req-hero">' +
        '<div class="req-hero-top">' +
          '<div>' +
            '<div class="muted" style="font-size:12.5px"><b class="num">' + esc(req.id) + '</b> · قدّمه ' + esc(st.user.name) + ' · <span class="num">' + esc(req.submittedAt) + '</span></div>' +
            '<h2 class="req-title">' + esc(req.typeLabel) + ' ' + esc(req.subType) + '</h2>' +
            '<div class="req-meta-line">' +
              '<b>' + esc(st.user.name) + '</b>' +
              '<span>| ' + esc(st.user.jobTitle) + '</span>' +
              '<span>| ' + esc(st.user.branch) + ' (' + esc(st.user.username) + ')</span>' +
              '<span>| معاد العمل: ' + esc(st.user.shift) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="row">' +
            '<span class="req-stamp ' + stampCls + '">' + esc(stampTxt) + '</span>' +
          '</div>' +
        '</div>' +

        '<div class="req-strip-row">' +
          '<div class="req-days-count"><div class="v">' + esc(req.days) + '</div><div class="l">يوم</div></div>' +
          '<div class="cal-strip">' + buildCalendarStrip(req.date, st.user.weeklyOffDay) + '</div>' +
        '</div>' +

        '<div class="req-sign-row">' +
          '<div class="req-sign-box">' +
            '<div class="l">مقدم الطلب</div>' +
            '<div class="v">' + esc(st.user.name) + '</div>' +
            '<div class="d">✓ قدّمه <span class="num">' + esc(req.submittedAt.split(' ')[0]) + '</span></div>' +
          '</div>' +
          '<div class="req-sign-box">' +
            '<div class="l">النتيجة</div>' +
            '<div class="v">' + esc(stampTxt) + '</div>' +
            '<div class="d" style="color:' + (req.status === 'review' ? 'var(--info)' : req.status === 'rejected' ? 'var(--danger)' : 'var(--success)') + '">' +
              (req.decidedAt ? '✓ <span class="num">' + esc(req.decidedAt) + '</span>' : 'بانتظار القرار') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="row no-print" style="margin-bottom:14px;justify-content:space-between">' +
        '<div class="row">' +
          '<button class="btn" id="req-print">' + I('print') + 'طباعة الطلب</button>' +
          '<button class="btn ghost" id="req-back">← العودة لطلباتي</button>' +
        '</div>' +
        (req.status === 'review' ?
          '<div class="row">' +
            '<button class="btn primary" id="req-approve">' + I('check') + 'اعتماد (تجربة مشرف)</button>' +
            '<button class="btn danger" id="req-reject">' + I('x') + 'رفض</button>' +
          '</div>' : '') +
      '</div>' +

      '<div class="card" style="padding:0;overflow:hidden;margin-bottom:14px">' +
        '<table class="kv-table">' +
          '<tr><th>الفترة</th><td class="num">' + esc(req.date) + '</td></tr>' +
          '<tr><th>نوع ' + esc(req.typeLabel) + '</th><td>' + esc(req.subType) + '</td></tr>' +
          '<tr><th>ملاحظة</th><td>' + esc(req.note || '—') + '</td></tr>' +
          '<tr><th>الأيام</th><td><span class="num">' + esc(req.days) + '</span><small>' + esc(req.deductNote || '') + '</small></td></tr>' +
        '</table>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-h">' + I('layers') + 'مسار الطلب <small class="muted" style="font-weight:400;margin-inline-start:auto">لقطة وقت التقديم · بعض الخطوات داخلية لا تظهر لك</small></div>' +
        '<div class="timeline">' + stepsHtml + '</div>' +
      '</div>';

    document.getElementById('req-print').addEventListener('click', function () { window.print(); });
    document.getElementById('req-back').addEventListener('click', function () { app.navigate('requests'); });
    var ap = document.getElementById('req-approve');
    if (ap) ap.addEventListener('click', function () {
      window.ABC_STORE.approveRequest(req.id);
      app.toast('تم اعتماد الطلب ' + req.id + ' (محاكاة المشرف)', 'ok');
      app.renderShell();
    });
    var rj = document.getElementById('req-reject');
    if (rj) rj.addEventListener('click', function () {
      window.ABC_STORE.rejectRequest(req.id);
      app.toast('تم رفض الطلب ' + req.id, 'err');
      app.renderShell();
    });
  }

  /* ======================== MY ACCOUNT ======================== */
  function renderAccount(el, app) {
    var st = window.ABC_STORE.get();
    var en = st.lang === 'en';
    var branchScope = st.user.branchScope || '—';
    if (en && branchScope === 'الدقهلية (الفرع الرئيسي)') branchScope = 'Dakahlia (Main Branch)';
    var mode = window.ABC_THEME.getMode();
    var curTheme = window.ABC_THEME.getTheme(mode);
    var themes = window.ABC_THEME.list[mode];

    var themesHtml = themes.map(function (th) {
      var sw = th.swatches.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('');
      return '<button type="button" class="theme-row ' + (th.id === curTheme ? 'active' : '') + '" data-pick-theme="' + esc(th.id) + '">' +
        '<span class="theme-swatch">' + sw + '</span>' +
        '<span class="t-name">' + esc(th.name) + '</span>' +
        (th.tag ? '<span class="t-tag">' + esc(en && th.tag === 'أساسي' ? 'Default' : th.tag) + '</span>' : '') +
        (th.id === curTheme ? I('check') : '') +
      '</button>';
    }).join('');

    var sigsHtml = st.signatures.map(function (sig) {
      var label = en ? sig.label.replace(/^توقيع /, 'Signature ').replace('توقيع مخصص', 'Custom signature') : sig.label;
      return '<button type="button" class="sig-card ' + (sig.id === st.activeSignatureId ? 'active' : '') + '" data-pick-sig="' + esc(sig.id) + '">' +
        '<img src="' + sig.dataUrl + '" alt="' + esc(label) + '">' +
        '<span>' + (sig.id === st.activeSignatureId ? (en ? 'Printed on requests' : 'المطبوع على الطلبات') : esc(label)) + '</span>' +
      '</button>';
    }).join('');

    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('account')) + '</h2></div></div>' +
      '<div class="acc-grid">' +
        '<div class="card">' +
          '<h3 class="card-h">' + I('users') + (en ? 'Profile' : 'حسابي') + '</h3>' +
          '<div class="stack" style="gap:12px">' +
            '<div><div class="muted" style="font-size:12px">' + (en ? 'Name' : 'الاسم') + '</div><b>' + esc(en ? (st.user.nameEn || st.user.name) : st.user.name) + '</b></div>' +
            '<div><div class="muted" style="font-size:12px">' + (en ? 'Username' : 'اسم المستخدم') + '</div><b class="num">' + esc(st.user.username) + '</b></div>' +
            '<div><div class="muted" style="font-size:12px">' + (en ? 'Role' : 'الدور') + '</div><b>' + esc(en ? (st.user.roleEn || st.user.role) : st.user.role) + '</b></div>' +
            '<div><div class="muted" style="font-size:12px">' + (en ? 'Branch scope' : 'نطاق الفروع') + '</div><b>' + esc(en ? (st.user.branchScopeEn || branchScope) : branchScope) + '</b></div>' +
          '</div>' +
        '</div>' +

        '<form class="card" id="acc-pwd-form">' +
          '<h3 class="card-h">' + I('key') + (en ? 'Change Password (Demo)' : 'تغيير كلمة المرور (تجريبي)') + '</h3>' +
          '<div class="field"><label>' + (en ? 'Current password' : 'كلمة المرور الحالية') + '</label><input type="password" id="pwd-cur" required></div>' +
          '<div class="field"><label>' + (en ? 'New password (4+ characters)' : 'الجديدة (4 أحرف على الأقل)') + '</label><input type="password" id="pwd-new" required></div>' +
          '<div class="field"><label>' + (en ? 'Confirm new password' : 'تأكيد الجديدة') + '</label><input type="password" id="pwd-conf" required></div>' +
          '<button type="submit" class="btn primary block">' + (en ? 'Save' : 'حفظ') + '</button>' +
        '</form>' +

        '<div class="card">' +
          '<h3 class="card-h">' + I('globe') + (en ? 'Language' : 'اللغة') + '</h3>' +
          '<div class="seg" style="margin-bottom:10px">' +
            '<button type="button" data-lang="ar" class="' + (st.lang === 'ar' ? 'active' : '') + '">العربية</button>' +
            '<button type="button" data-lang="en" class="' + (st.lang === 'en' ? 'active' : '') + '">English</button>' +
          '</div>' +
          '<div class="muted" style="font-size:12px">' + (en ? 'The choice is saved in this browser; the layout switches between LTR and RTL.' : 'يُحفظ اختيارك في هذا المتصفح ويتحوّل اتجاه البوابة بين RTL و LTR.') + '</div>' +
        '</div>' +

        '<div class="card">' +
          '<h3 class="card-h">' + I('palette') + (en ? 'Appearance' : 'المظهر والألوان') + '</h3>' +
          '<div class="seg">' +
            '<button type="button" data-mode="light" class="' + (mode === 'light' ? 'active' : '') + '">' + I('sun') + (en ? 'Light' : 'فاتح') + '</button>' +
            '<button type="button" data-mode="dark" class="' + (mode === 'dark' ? 'active' : '') + '">' + I('moon') + (en ? 'Dark' : 'داكن') + '</button>' +
          '</div>' +
          '<div class="theme-list">' + themesHtml + '</div>' +
          '<div class="muted" style="font-size:11.5px;margin-top:8px">' + (en ? 'Mode and theme preferences are stored in this browser.' : 'يُحفظ الوضع والثيم محلياً في هذا المتصفح.') + '</div>' +
        '</div>' +

        '<form class="card" id="acc-login-form">' +
          '<h3 class="card-h">' + I('user') + (en ? 'Demo Login Alias' : 'اسم الدخول التجريبي') + '</h3>' +
          '<p class="muted" style="font-size:12px;margin-top:0">' + (en ? 'Current alias: ' : 'الاسم الحالي: ') + '<b class="num">' + esc(st.user.loginAlias) + '</b></p>' +
          '<div class="field"><label>' + (en ? 'New alias' : 'اسم الدخول الجديد') + '</label><input id="new-login" placeholder="' + (en ? 'e.g. ahmed.mahmoud' : 'مثال: ahmed.mahmoud') + '" required></div>' +
          '<div class="field"><label>' + (en ? 'Current password' : 'كلمة المرور الحالية') + '</label><input type="password" id="login-cur-pwd" required></div>' +
          '<button type="submit" class="btn primary block">' + (en ? 'Save' : 'حفظ') + '</button>' +
        '</form>' +

        '<form class="card" id="acc-pin-form">' +
          '<h3 class="card-h">' + I('lock') + (en ? 'Password Recovery PIN (Demo)' : 'رقم استعادة كلمة المرور (تجريبي)') + '</h3>' +
          '<p class="muted" style="font-size:12px;margin-top:0">' + (en ? 'Use a four-digit PIN to reset the demo password.' : 'استخدم رقماً من 4 أرقام لاستعادة كلمة المرور التجريبية.') + '</p>' +
          (!st.user.recoveryPin ? '<div class="warn-txt" style="margin-bottom:8px;color:var(--danger);font-size:12px;font-weight:700">' + (en ? 'No recovery PIN is set.' : 'لم يتم إعداد رقم استعادة بعد.') + '</div>' : '<div style="margin-bottom:8px;color:var(--success);font-size:12px;font-weight:700">✓ ' + (en ? 'Recovery PIN enabled' : 'تم تفعيل رقم الاستعادة') + '</div>') +
          '<div class="field"><label>' + (en ? 'Four-digit PIN' : 'الرقم السري (4 أرقام)') + '</label><input id="pin-new" maxlength="4" pattern="\\d{4}" placeholder="1234" required></div>' +
          '<div class="field"><label>' + (en ? 'Confirm PIN' : 'تأكيد الرقم السري') + '</label><input id="pin-conf" maxlength="4" pattern="\\d{4}" placeholder="1234" required></div>' +
          '<div class="field"><label>' + (en ? 'Current password' : 'كلمة المرور الحالية') + '</label><input type="password" id="pin-pwd" required></div>' +
          '<button type="submit" class="btn primary block">' + (en ? 'Save' : 'حفظ') + '</button>' +
        '</form>' +

        '<div class="card" style="grid-column:1 / -1">' +
          '<div class="row between" style="margin-bottom:10px"><h3 class="card-h" style="margin:0">' + I('pen') + (en ? 'My Signature' : 'توقيعي') + '</h3><small class="muted num">' + esc(window.ABC_STORE.formatNow()) + '</small></div>' +
          '<div class="sig-list">' + sigsHtml + '</div>' +
          '<label class="row" style="font-size:13px;font-weight:600;margin-bottom:12px;cursor:pointer">' +
            '<input type="checkbox" id="sig-print-chk" ' + (st.user.printSignature ? 'checked' : '') + '> ' + (en ? 'Print my signature on requests' : 'طباعة توقيعي على الطلبات') +
          '</label>' +
          '<div class="muted" style="font-size:12px;margin-bottom:6px">' + (en ? 'Draw a new signature:' : 'ارسم توقيعاً جديداً:') + '</div>' +
          '<canvas id="sig-canvas" class="sig-canvas"></canvas>' +
          '<div class="row" style="margin-top:8px">' +
            '<button type="button" class="btn primary sm" id="sig-save">' + (en ? 'Save Signature' : 'حفظ التوقيع الجديد') + '</button>' +
            '<button type="button" class="btn sm" id="sig-clear">' + (en ? 'Clear' : 'مسح اللوحة') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Password change
    document.getElementById('acc-pwd-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var cur = document.getElementById('pwd-cur').value;
      var nw = document.getElementById('pwd-new').value;
      var cf = document.getElementById('pwd-conf').value;
      if (cur !== st.user.password && cur !== 'abc123') { app.toast(en ? 'Current password is incorrect.' : 'كلمة المرور الحالية غير صحيحة', 'err'); return; }
      if (nw.length < 4) { app.toast(en ? 'New password is too short.' : 'كلمة المرور الجديدة قصيرة جداً', 'err'); return; }
      if (nw !== cf) { app.toast(en ? 'Password confirmation does not match.' : 'تأكيد كلمة المرور غير مطابق', 'err'); return; }
      st.user.password = nw;
      window.ABC_STORE.save();
      e.target.reset();
      app.toast(en ? 'Demo password updated.' : 'تم تحديث كلمة المرور بنجاح', 'ok');
    });

    // Login alias
    document.getElementById('acc-login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var alias = document.getElementById('new-login').value.trim();
      var pwd = document.getElementById('login-cur-pwd').value;
      if (pwd !== st.user.password && pwd !== 'abc123') { app.toast(en ? 'Current password is incorrect.' : 'كلمة المرور الحالية غير صحيحة', 'err'); return; }
      if (!alias) return;
      st.user.loginAlias = alias;
      window.ABC_STORE.save();
      app.toast((en ? 'Login alias saved: ' : 'تم حفظ اسم الدخول: ') + alias, 'ok');
      renderAccount(el, app);
    });

    // Recovery PIN
    document.getElementById('acc-pin-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var p1 = document.getElementById('pin-new').value.trim();
      var p2 = document.getElementById('pin-conf').value.trim();
      var pwd = document.getElementById('pin-pwd').value;
      if (!/^\d{4}$/.test(p1)) { app.toast(en ? 'PIN must contain four digits.' : 'يجب أن يكون الرقم السري 4 أرقام', 'err'); return; }
      if (p1 !== p2) { app.toast(en ? 'PIN confirmation does not match.' : 'تأكيد الرقم السري غير مطابق', 'err'); return; }
      if (pwd !== st.user.password && pwd !== 'abc123') { app.toast(en ? 'Current password is incorrect.' : 'كلمة المرور الحالية غير صحيحة', 'err'); return; }
      st.user.recoveryPin = p1;
      window.ABC_STORE.save();
      app.toast(en ? 'Recovery PIN saved.' : 'تم حفظ الرقم السري لاسترجاع كلمة المرور', 'ok');
      renderAccount(el, app);
    });

    // Language toggle
    el.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        st.lang = b.getAttribute('data-lang');
        document.documentElement.setAttribute('lang', st.lang);
        document.documentElement.setAttribute('dir', st.lang === 'en' ? 'ltr' : 'rtl');
        window.ABC_STORE.save();
        app.renderShell();
      });
    });

    // Mode & Theme toggles
    el.querySelectorAll('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        window.ABC_THEME.setMode(b.getAttribute('data-mode'));
        renderAccount(el, app);
      });
    });
    el.querySelectorAll('[data-pick-theme]').forEach(function (b) {
      b.addEventListener('click', function () {
        window.ABC_THEME.setTheme(b.getAttribute('data-pick-theme'));
        renderAccount(el, app);
      });
    });

    // Signature selection
    el.querySelectorAll('[data-pick-sig]').forEach(function (b) {
      b.addEventListener('click', function () {
        st.activeSignatureId = b.getAttribute('data-pick-sig');
        window.ABC_STORE.save();
        renderAccount(el, app);
      });
    });
    document.getElementById('sig-print-chk').addEventListener('change', function (e) {
      st.user.printSignature = e.target.checked;
      window.ABC_STORE.save();
    });

    // Interactive signature drawing pad
    var canvas = document.getElementById('sig-canvas');
    var rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, Math.floor(rect.width));
    canvas.height = 150;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    var drawing = false, hasInk = false;
    function pos(e) {
      var r = canvas.getBoundingClientRect();
      var pt = e.touches ? e.touches[0] : e;
      return { x: pt.clientX - r.left, y: pt.clientY - r.top };
    }
    canvas.addEventListener('pointerdown', function (e) {
      drawing = true; hasInk = true;
      var p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      var p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke();
    });
    canvas.addEventListener('pointerup', function () { drawing = false; });

    document.getElementById('sig-clear').addEventListener('click', function () {
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, canvas.width, canvas.height); hasInk = false;
    });
    document.getElementById('sig-save').addEventListener('click', function () {
      if (!hasInk) { app.toast(en ? 'Draw your signature first.' : 'ارسم توقيعك على اللوحة أولاً', 'err'); return; }
      var id = 'sig-' + Date.now();
      st.signatures.push({ id: id, dataUrl: canvas.toDataURL('image/png'), label: 'توقيع مخصص' });
      st.activeSignatureId = id;
      window.ABC_STORE.save();
      app.toast(en ? 'Signature saved.' : 'تم حفظ التوقيع الجديد', 'ok');
      renderAccount(el, app);
    });
  }

  /* ======================== NOTIFICATIONS ======================== */
  var notifState = { tab: 'all', cat: 'all', unreadOnly: false, q: '', from: '', to: '' };
  function renderNotifications(el, app) {
    var st = window.ABC_STORE.get();
    var cntAll = st.notifications.length;
    var cntHr = st.notifications.filter(function (n) { return n.category === 'hr'; }).length;
    var cntSys = st.notifications.filter(function (n) { return n.category === 'system'; }).length;

    var filtered = st.notifications.filter(function (n) {
      if (notifState.cat !== 'all' && n.category !== notifState.cat) return false;
      if (notifState.unreadOnly && n.read) return false;
      if (notifState.q && (n.title + ' ' + n.body).toLowerCase().indexOf(notifState.q.toLowerCase()) < 0) return false;
      if (notifState.from && n.date < notifState.from) return false;
      if (notifState.to && n.date > notifState.to) return false;
      return true;
    });

    var byDate = {};
    filtered.forEach(function (n) { (byDate[n.date] = byDate[n.date] || []).push(n); });
    var dates = Object.keys(byDate).sort().reverse();

    var listHtml = dates.length ? dates.map(function (dt) {
      return '<div class="notif-date">' + esc(dt) + '</div>' +
        byDate[dt].map(function (n) {
          return '<div class="notif-item ' + (n.read ? '' : 'unread') + '">' +
            '<div class="notif-ic">' + I(n.category === 'hr' ? 'users' : 'shield') + '</div>' +
            '<div class="notif-body" style="cursor:pointer" data-open-notif="' + esc(n.id) + '">' +
              '<b>' + esc(n.title) + '</b>' +
              '<p>' + esc(n.body) + '</p>' +
              '<small><span class="num">' + esc(n.time) + '</span> · ' + esc(n.meta) + '</small>' +
            '</div>' +
            '<button type="button" class="btn icon ghost" data-toggle-read="' + esc(n.id) + '" title="' + (n.read ? 'تمييز كغير مقروء' : 'تعليم كمقروء') + '">' +
              I(n.read ? 'check' : 'eye') +
            '</button>' +
          '</div>';
        }).join('');
    }).join('') : '<div class="card muted" style="text-align:center;padding:30px">لا توجد إشعارات مطابقة للفلاتر الحالية.</div>';

    var prefsHtml =
      '<div class="card" style="max-width:600px">' +
        '<h3 class="card-h">' + I('settings') + 'تفضيلات الإشعارات</h3>' +
        '<div class="stack" style="gap:12px">' +
          '<label class="row between"><span>إشعارات الموارد البشرية والطلبات</span><input type="checkbox" data-pref="hr" ' + (st.notifPrefs.hr ? 'checked' : '') + '></label>' +
          '<label class="row between"><span>تنبيهات النظام والإدارة</span><input type="checkbox" data-pref="system" ' + (st.notifPrefs.system ? 'checked' : '') + '></label>' +
          '<label class="row between"><span>ملخص يومي عبر البريد الداخلي</span><input type="checkbox" data-pref="emailDigest" ' + (st.notifPrefs.emailDigest ? 'checked' : '') + '></label>' +
          '<label class="row between"><span>إشعارات فورية داخل الشاشة</span><input type="checkbox" data-pref="browserToast" ' + (st.notifPrefs.browserToast ? 'checked' : '') + '></label>' +
        '</div>' +
      '</div>';

    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('notifications')) + '</h2></div>' +
        '<div class="seg">' +
          '<button type="button" data-ntab="all" class="' + (notifState.tab === 'all' ? 'active' : '') + '">' + I('bell') + 'كل الإشعارات</button>' +
          '<button type="button" data-ntab="prefs" class="' + (notifState.tab === 'prefs' ? 'active' : '') + '">' + I('settings') + 'تفضيلاتي</button>' +
        '</div>' +
      '</div>' +
      (notifState.tab === 'prefs' ? prefsHtml :
      '<div class="notif-layout">' +
        '<aside class="side-filter">' +
          '<button class="sf-item ' + (notifState.cat === 'all' ? 'active' : '') + '" data-ncat="all">' + I('bell') + 'الكل<span class="cnt">' + cntAll + '</span></button>' +
          '<button class="sf-item ' + (notifState.cat === 'hr' ? 'active' : '') + '" data-ncat="hr">' + I('users') + 'الموارد البشرية<span class="cnt">' + cntHr + '</span></button>' +
          '<button class="sf-item ' + (notifState.cat === 'system' ? 'active' : '') + '" data-ncat="system">' + I('shield') + 'النظام والإدارة<span class="cnt">' + cntSys + '</span></button>' +
        '</aside>' +
        '<div>' +
          '<div class="card" style="margin-bottom:12px">' +
            '<div class="row" style="gap:10px">' +
              '<div class="seg">' +
                '<button type="button" data-nunread="0" class="' + (!notifState.unreadOnly ? 'active' : '') + '">الكل</button>' +
                '<button type="button" data-nunread="1" class="' + (notifState.unreadOnly ? 'active' : '') + '">غير المقروء</button>' +
              '</div>' +
              '<input id="n-search" style="flex:1;min-width:160px" placeholder="بحث في العنوان والنص…" value="' + esc(notifState.q) + '">' +
              '<input type="date" id="n-from" value="' + esc(notifState.from) + '" title="من">' +
              '<input type="date" id="n-to" value="' + esc(notifState.to) + '" title="إلى">' +
              '<button type="button" class="btn sm" id="n-mark-all">' + I('check') + 'تعليم الكل كمقروء</button>' +
            '</div>' +
          '</div>' +
          listHtml +
        '</div>' +
      '</div>');

    el.querySelectorAll('[data-ntab]').forEach(function (b) {
      b.addEventListener('click', function () { notifState.tab = b.getAttribute('data-ntab'); renderNotifications(el, app); });
    });
    el.querySelectorAll('[data-pref]').forEach(function (c) {
      c.addEventListener('change', function () {
        st.notifPrefs[c.getAttribute('data-pref')] = c.checked;
        window.ABC_STORE.save();
        app.toast('تم حفظ تفضيلات الإشعارات', 'ok');
      });
    });
    el.querySelectorAll('[data-ncat]').forEach(function (b) {
      b.addEventListener('click', function () { notifState.cat = b.getAttribute('data-ncat'); renderNotifications(el, app); });
    });
    el.querySelectorAll('[data-nunread]').forEach(function (b) {
      b.addEventListener('click', function () { notifState.unreadOnly = b.getAttribute('data-nunread') === '1'; renderNotifications(el, app); });
    });
    var ns = document.getElementById('n-search');
    if (ns) ns.addEventListener('input', function () { notifState.q = ns.value; renderNotifications(el, app); document.getElementById('n-search').focus(); });
    var nf = document.getElementById('n-from');
    if (nf) nf.addEventListener('change', function () { notifState.from = nf.value; renderNotifications(el, app); });
    var nt = document.getElementById('n-to');
    if (nt) nt.addEventListener('change', function () { notifState.to = nt.value; renderNotifications(el, app); });
    var ma = document.getElementById('n-mark-all');
    if (ma) ma.addEventListener('click', function () {
      st.notifications.forEach(function (n) { n.read = true; });
      window.ABC_STORE.save();
      app.toast('تم تعليم جميع الإشعارات كمقروءة', 'ok');
      app.renderShell();
    });
    el.querySelectorAll('[data-toggle-read]').forEach(function (b) {
      b.addEventListener('click', function () {
        var n = st.notifications.find(function (x) { return x.id === b.getAttribute('data-toggle-read'); });
        if (n) { n.read = !n.read; window.ABC_STORE.save(); app.renderShell(); }
      });
    });
    el.querySelectorAll('[data-open-notif]').forEach(function (b) {
      b.addEventListener('click', function () {
        var n = st.notifications.find(function (x) { return x.id === b.getAttribute('data-open-notif'); });
        if (n) { n.read = true; window.ABC_STORE.save(); app.navigate(n.link || 'overview'); }
      });
    });
  }

  /* ======================== BRANCHES ======================== */
  var brState = { q: '', city: 'all', collapsed: {} };
  function renderBranches(el, app) {
    var groups = window.ABC_DATA.branchGroups;
    var totalBranches = groups.reduce(function (s, g) { return s + g.items.length; }, 0);
    var govMap = {};
    groups.forEach(function (g) { (govMap[g.gov] = govMap[g.gov] || []).push(g); });
    var govCount = Object.keys(govMap).length;

    var sidebarHtml =
      '<button class="gov-city ' + (brState.city === 'all' ? 'active' : '') + '" data-city="all"><span>كل الفروع</span><span class="c">' + totalBranches + '</span></button>' +
      Object.keys(govMap).map(function (gov) {
        var gc = govMap[gov].reduce(function (s, g) { return s + g.items.length; }, 0);
        return '<div class="gov-title"><span>' + esc(gov) + '</span><span class="muted num">' + gc + '</span></div>' +
          govMap[gov].map(function (g) {
            return '<button class="gov-city ' + (brState.city === g.city ? 'active' : '') + '" data-city="' + esc(g.city) + '"><span>' + esc(g.city) + '</span><span class="c">' + g.items.length + '</span></button>';
          }).join('');
      }).join('');

    var q = brState.q.trim().toLowerCase();
    var sectionsHtml = groups.map(function (g) {
      if (brState.city !== 'all' && g.city !== brState.city) return '';
      var items = g.items.filter(function (b) {
        if (!q) return true;
        return (b.name + ' ' + b.en + ' ' + b.addr + ' ' + b.code + ' ' + g.city + ' ' + g.gov).toLowerCase().indexOf(q) >= 0;
      });
      if (!items.length) return '';
      var isCol = !!brState.collapsed[g.city];
      return '<section class="city-section ' + (isCol ? 'collapsed' : '') + '">' +
        '<div class="city-h" data-toggle-city="' + esc(g.city) + '">' +
          '<div><b>' + esc(g.city) + '</b><small>' + items.length + ' فرع · ' + esc(g.gov) + '</small></div>' +
          I(isCol ? 'chevDown' : 'chevUp') +
        '</div>' +
        '<div class="city-grid">' +
          items.map(function (b) {
            return '<article class="br-card">' +
              '<div class="br-top">' +
                '<div><div class="br-name">' + esc(b.name) + '</div><div class="br-en">' + esc(b.en) + '</div></div>' +
                '<span class="br-code">' + esc(b.code) + '</span>' +
              '</div>' +
              '<div class="br-body">' +
                '<div class="br-line">' + I('pin') + '<span>' + esc(b.addr) + '</span></div>' +
                '<div class="br-phones">' +
                  '<span><small>موبايل الفرع</small><b>' + esc(b.mobile) + '</b></span>' +
                  '<span><small>أرضي</small><b>' + esc(b.phone) + '</b></span>' +
                '</div>' +
              '</div>' +
              '<div class="br-foot">' +
                '<button type="button" class="br-map" data-map="' + esc(b.name + ' ' + b.addr) + '">' + I('pin') + 'الخريطة</button>' +
                '<button type="button" class="br-copy" data-copy="' + esc(b.name + ' — ' + b.addr + ' — ' + b.mobile + ' / ' + b.phone) + '" title="نسخ بيانات الفرع">' + I('copy') + '</button>' +
              '</div>' +
            '</article>';
          }).join('') +
        '</div>' +
      '</section>';
    }).join('');

    el.innerHTML =
      '<div class="page-h">' +
        '<div><h2>' + esc(t('branches')) + '</h2><div class="sub">' + totalBranches + ' فرع في ' + groups.length + ' منطقة · ' + govCount + ' محافظات (بيانات تجريبية قابلة للتعديل من js/data.js)</div></div>' +
      '</div>' +
      '<div class="branches-layout">' +
        '<aside class="gov-box">' + sidebarHtml + '</aside>' +
        '<div>' +
          '<div class="row" style="margin-bottom:12px">' +
            '<input id="br-search" style="flex:1;min-width:200px" placeholder="ابحث باسم الفرع أو العنوان أو الكود أو المنطقة…" value="' + esc(brState.q) + '">' +
            '<button type="button" class="btn sm" id="br-expand">فتح الكل</button>' +
            '<button type="button" class="btn sm" id="br-collapse">إغلاق الكل</button>' +
          '</div>' +
          (sectionsHtml || '<div class="card muted" style="text-align:center;padding:28px">لا توجد فروع مطابقة لبحثك.</div>') +
        '</div>' +
      '</div>';

    var inp = document.getElementById('br-search');
    inp.addEventListener('input', function () {
      brState.q = inp.value;
      renderBranches(el, app);
      var ni = document.getElementById('br-search');
      if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
    });
    document.getElementById('br-expand').addEventListener('click', function () { brState.collapsed = {}; renderBranches(el, app); });
    document.getElementById('br-collapse').addEventListener('click', function () {
      groups.forEach(function (g) { brState.collapsed[g.city] = true; });
      renderBranches(el, app);
    });
    el.querySelectorAll('[data-city]').forEach(function (b) {
      b.addEventListener('click', function () { brState.city = b.getAttribute('data-city'); renderBranches(el, app); });
    });
    el.querySelectorAll('[data-toggle-city]').forEach(function (h) {
      h.addEventListener('click', function () {
        var c = h.getAttribute('data-toggle-city');
        brState.collapsed[c] = !brState.collapsed[c];
        renderBranches(el, app);
      });
    });
    el.querySelectorAll('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var txt = b.getAttribute('data-copy');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { app.toast('تم نسخ بيانات الفرع', 'ok'); }, function () { app.toast(txt); });
        } else { app.toast('تم تحديد البيانات للنسخ', 'ok'); }
      });
    });
    el.querySelectorAll('[data-map]').forEach(function (b) {
      b.addEventListener('click', function () {
        var qMap = encodeURIComponent(b.getAttribute('data-map'));
        window.open('https://www.google.com/maps/search/?api=1&query=' + qMap, '_blank', 'noopener');
      });
    });
  }

  /* ======================== OVERVIEW ======================== */
  function renderOverview(el, app) {
    var st = window.ABC_STORE.get();
    var review = st.requests.filter(function (r) { return r.status === 'review'; }).length;
    var unread = window.ABC_STORE.unreadNotifCount();
    var totalBranches = window.ABC_DATA.branchGroups.reduce(function (s, g) { return s + g.items.length; }, 0);
    var en = st.lang === 'en';
    var company = window.ABC_DATA.company;
    var announcements = st.announcements.slice(0, 3);

    el.innerHTML =
      '<div class="hero-desk">' +
        '<div>' +
          '<h2>' + (en ? 'Welcome to ABC Company' : 'مرحباً بكم في ABC Company') + '</h2>' +
          '<p>' + esc(company.about[en ? 'en' : 'ar']) + '</p>' +
        '</div>' +
        '<div class="row">' +
          '<button type="button" class="btn primary" id="ov-service">' + I('plus') + esc(t('requestService')) + '</button>' +
          '<button type="button" class="btn" id="ov-company">' + I('building') + esc(t('companyInfo')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="desk-grid">' +
        '<button type="button" class="shortcut-card" data-go="requests"><span class="shortcut-ic" style="--c:#8EC5FF">' + I('send') + '</span><span><b class="num" style="font-size:20px">' + st.requests.length + '</b><span class="muted">' + (en ? 'Employee requests (' + review + ' pending)' : 'طلبات الموظفين (' + review + ' قيد المراجعة)') + '</span></span></button>' +
        '<button type="button" class="shortcut-card" data-go="branches"><span class="shortcut-ic" style="--c:#4ADE80">' + I('pin') + '</span><span><b class="num" style="font-size:20px">' + totalBranches + '</b><span class="muted">' + (en ? 'Sample directory entries' : 'مدخلات دليل الفروع التجريبي') + '</span></span></button>' +
        '<button type="button" class="shortcut-card" data-go="notifications"><span class="shortcut-ic" style="--c:#FFB020">' + I('bell') + '</span><span><b class="num" style="font-size:20px">' + unread + '</b><span class="muted">' + (en ? 'Unread notifications' : 'إشعارات غير مقروءة') + '</span></span></button>' +
        '<button type="button" class="shortcut-card" data-go="complaints"><span class="shortcut-ic" style="--c:#C4A7FF">' + I('inbox') + '</span><span><b class="num" style="font-size:20px">' + st.complaints.length + '</b><span class="muted">' + (en ? 'Local demo service requests' : 'طلبات خدمة تجريبية محلية') + '</span></span></button>' +
      '</div>' +
      '<div class="acc-grid">' +
        '<div class="card">' +
          '<h3 class="card-h">' + I('bell') + esc(t('announcementsTitle')) + '</h3>' +
          '<div class="stack">' +
            (announcements.length ? announcements.map(function (item) {
              return '<article style="padding:8px 0;border-bottom:1px solid var(--line-2)">' +
                '<b>' + esc(en ? item.titleEn : item.titleAr) + '</b>' +
                '<p class="muted" style="margin:4px 0">' + esc(en ? item.bodyEn : item.bodyAr) + '</p>' +
                '<small class="num muted">' + esc(item.date) + '</small>' +
              '</article>';
            }).join('') : '<p class="muted">' + (en ? 'No announcements yet.' : 'لا توجد إعلانات حالياً.') + '</p>') +
            '<button type="button" class="btn sm" id="ov-announcements">' + esc(t('announcements')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h3 class="card-h">' + I('users') + esc(t('departmentsTitle')) + '</h3>' +
          '<div class="stack">' +
            company.departments.slice(0, 3).map(function (department) {
              return '<div><b>' + esc(department[en ? 'en' : 'ar']) + '</b><div class="muted">' + esc(department[en ? 'responsibilityEn' : 'responsibilityAr']) + '</div></div>';
            }).join('') +
          '</div>' +
          '<button type="button" class="btn sm" id="ov-departments" style="margin-top:12px">' + esc(t('companyInfo')) + '</button>' +
        '</div>' +
      '</div>';

    document.getElementById('ov-service').addEventListener('click', function () { app.navigate('cs-new'); });
    document.getElementById('ov-company').addEventListener('click', function () { app.navigate('company'); });
    document.getElementById('ov-announcements').addEventListener('click', function () { app.navigate('announcements'); });
    document.getElementById('ov-departments').addEventListener('click', function () { app.navigate('company'); });
    el.querySelectorAll('[data-go]').forEach(function (c) { c.addEventListener('click', function () { app.navigate(c.getAttribute('data-go')); }); });
  }

  function renderCompany(el, app) {
    var st = window.ABC_STORE.get();
    var en = st.lang === 'en';
    var company = window.ABC_DATA.company;
    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('companyInfo')) + '</h2><div class="sub">' + esc(t('companyIntro')) + '</div></div></div>' +
      '<div class="acc-grid">' +
        '<section class="card"><h3 class="card-h">' + I('building') + esc(t('aboutTitle')) + '</h3><p>' + esc(company.about[en ? 'en' : 'ar']) + '</p></section>' +
        '<section class="card"><h3 class="card-h">' + I('phone') + esc(t('contactTitle')) + '</h3><p>' + esc(company.contact[en ? 'en' : 'ar']) + '</p><button type="button" class="btn primary sm" id="company-contact">' + esc(t('requestService')) + '</button></section>' +
        '<section class="card"><h3 class="card-h">' + I('users') + esc(t('departmentsTitle')) + '</h3><div class="stack">' +
          company.departments.map(function (department) {
            return '<article><b>' + esc(department[en ? 'en' : 'ar']) + '</b><p class="muted" style="margin:4px 0 0">' + esc(department[en ? 'responsibilityEn' : 'responsibilityAr']) + '</p></article>';
          }).join('') +
        '</div></section>' +
        '<section class="card"><h3 class="card-h">' + I('pin') + esc(t('locationsTitle')) + '</h3><div class="stack">' +
          company.locations.map(function (location) {
            return '<div class="row">' + I('pin') + '<span>' + esc(location[en ? 'en' : 'ar']) + '</span></div>';
          }).join('') +
          '<button type="button" class="btn sm" id="company-branches">' + esc(t('viewBranches')) + '</button>' +
        '</div></section>' +
      '</div>';
    document.getElementById('company-contact').addEventListener('click', function () { app.navigate('cs-new'); });
    document.getElementById('company-branches').addEventListener('click', function () { app.navigate('branches'); });
  }

  function renderAnnouncements(el, app) {
    var st = window.ABC_STORE.get();
    var en = st.lang === 'en';
    var announcements = st.announcements || [];
    var itemsHtml = announcements.length ? announcements.map(function (item) {
      return '<article class="card">' +
        '<div class="row between"><h3 style="margin:0">' + esc(en ? item.titleEn : item.titleAr) + '</h3>' +
          '<button type="button" class="btn sm danger" data-remove-announcement="' + esc(item.id) + '">' + esc(t('removeAnnouncement')) + '</button></div>' +
        '<p>' + esc(en ? item.bodyEn : item.bodyAr) + '</p><small class="muted num">' + esc(item.date) + '</small>' +
      '</article>';
    }).join('') : '<div class="card muted">' + (en ? 'No announcements yet.' : 'لا توجد إعلانات حالياً.') + '</div>';

    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('announcementsTitle')) + '</h2><div class="sub">' + esc(t('announcementsNote')) + '</div></div></div>' +
      '<form class="card stack" id="announcement-form">' +
        '<div class="field"><label for="announcement-title-ar">' + esc(t('announcementTitleAr')) + '</label><input id="announcement-title-ar" required maxlength="120"></div>' +
        '<div class="field"><label for="announcement-title-en">' + esc(t('announcementTitleEn')) + '</label><input id="announcement-title-en" required maxlength="120"></div>' +
        '<div class="field"><label for="announcement-body-ar">' + esc(t('announcementBodyAr')) + '</label><textarea id="announcement-body-ar" required maxlength="800"></textarea></div>' +
        '<div class="field"><label for="announcement-body-en">' + esc(t('announcementBodyEn')) + '</label><textarea id="announcement-body-en" required maxlength="800"></textarea></div>' +
        '<button type="submit" class="btn primary">' + I('plus') + esc(t('addAnnouncement')) + '</button>' +
      '</form>' +
      '<div class="stack" style="margin-top:16px">' + itemsHtml + '</div>';

    document.getElementById('announcement-form').addEventListener('submit', function (event) {
      event.preventDefault();
      st.announcements.unshift({
        id: 'ANN-' + Date.now(),
        titleAr: document.getElementById('announcement-title-ar').value.trim(),
        titleEn: document.getElementById('announcement-title-en').value.trim(),
        bodyAr: document.getElementById('announcement-body-ar').value.trim(),
        bodyEn: document.getElementById('announcement-body-en').value.trim(),
        date: window.ABC_STORE.todayIso()
      });
      window.ABC_STORE.save();
      app.toast(en ? 'Demo announcement saved in this browser.' : 'تم حفظ الإعلان التجريبي في هذا المتصفح.', 'ok');
      renderAnnouncements(el, app);
    });
    el.querySelectorAll('[data-remove-announcement]').forEach(function (button) {
      button.addEventListener('click', function () {
        var prompt = en ? 'Remove this local demo announcement?' : 'هل تريد حذف هذا الإعلان التجريبي المحلي؟';
        if (!window.confirm(prompt)) return;
        st.announcements = st.announcements.filter(function (item) { return item.id !== button.getAttribute('data-remove-announcement'); });
        window.ABC_STORE.save();
        renderAnnouncements(el, app);
      });
    });
  }

  /* ======================== SUGGESTIONS ======================== */
  function renderSuggestions(el, app) {
    var st = window.ABC_STORE.get();
    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('suggestions')) + '</h2></div></div>' +
      '<div class="acc-grid">' +
        '<form class="card" id="sug-form">' +
          '<h3 class="card-h">' + I('bulb') + 'إرسال اقتراح جديد</h3>' +
          '<div class="field"><label>عنوان الاقتراح</label><input id="sug-title" required placeholder="مثال: تحسين سرعة البحث في الفروع"></div>' +
          '<div class="field"><label>القسم</label><select id="sug-cat"><option>تجربة المستخدم</option><option>الموارد البشرية</option><option>خدمة العملاء</option><option>البنية التحتية (IT)</option></select></div>' +
          '<div class="field"><label>التفاصيل</label><textarea id="sug-desc" placeholder="اشرح فكرتك بإيجاز…"></textarea></div>' +
          '<button type="submit" class="btn primary block">إرسال الاقتراح</button>' +
        '</form>' +
        '<div class="card">' +
          '<h3 class="card-h">' + I('fileText') + 'اقتراحاتي السابقة</h3>' +
          '<div class="stack">' +
            st.suggestions.map(function (s) {
              return '<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line-2)">' +
                '<div><b>' + esc(s.title) + '</b><div class="muted" style="font-size:12px">' + esc(s.category) + ' · <span class="num">' + esc(s.date) + '</span></div></div>' +
                '<span class="pill info">' + esc(s.status) + '</span>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('sug-form').addEventListener('submit', function (e) {
      e.preventDefault();
      st.suggestions.unshift({
        id: 'SG-' + (st.suggestions.length + 13),
        title: document.getElementById('sug-title').value.trim(),
        category: document.getElementById('sug-cat').value,
        status: 'قيد الدراسة',
        date: window.ABC_STORE.formatNow().split(' ')[0]
      });
      window.ABC_STORE.save();
      app.toast('تم إرسال اقتراحك بنجاح', 'ok');
      renderSuggestions(el, app);
    });
  }

  /* ======================== CS NEW & COMPLAINTS ======================== */
  function renderCsNew(el, app) {
    var st = window.ABC_STORE.get();
    var brOpts = window.ABC_DATA.branchGroups.reduce(function (arr, g) {
      g.items.forEach(function (b) { arr.push('<option>' + esc(st.lang === 'en' ? b.en : b.name) + '</option>'); });
      return arr;
    }, []).join('');

    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('csNew')) + '</h2><div class="sub">' + esc(t('demoNotice')) + '</div></div></div>' +
      '<form class="card" id="cs-form" style="max-width:680px">' +
        '<h3 class="card-h">' + I('inbox') + (st.lang === 'en' ? 'Inquiry details' : 'بيانات الاستفسار أو الطلب') + '</h3>' +
        '<div class="acc-grid" style="gap:0 12px">' +
          '<div class="field"><label>' + (st.lang === 'en' ? 'Customer name' : 'اسم العميل') + '</label><input id="cs-name" required></div>' +
          '<div class="field"><label>' + (st.lang === 'en' ? 'Phone (optional)' : 'رقم الهاتف (اختياري)') + '</label><input id="cs-phone" type="tel" autocomplete="tel"></div>' +
        '</div>' +
        '<div class="field"><label>' + (st.lang === 'en' ? 'Related branch' : 'الفرع المعني') + '</label><select id="cs-branch">' + brOpts + '</select></div>' +
        '<div class="field"><label>' + (st.lang === 'en' ? 'Inquiry or request' : 'موضوع الاستفسار أو الطلب') + '</label><textarea id="cs-topic" required maxlength="1200"></textarea></div>' +
        '<button type="submit" class="btn primary">' + I('send') + (st.lang === 'en' ? 'Save demo request' : 'حفظ الطلب التجريبي') + '</button>' +
      '</form>';

    document.getElementById('cs-form').addEventListener('submit', function (e) {
      e.preventDefault();
      st.complaints.unshift({
        id: 'CS-' + Date.now().toString(36).toUpperCase(),
        customer: document.getElementById('cs-name').value.trim(),
        phone: document.getElementById('cs-phone').value.trim(),
        branch: document.getElementById('cs-branch').value,
        topic: document.getElementById('cs-topic').value.trim(),
        status: st.lang === 'en' ? 'Received (demo)' : 'تم الاستلام (تجريبي)',
        date: window.ABC_STORE.formatNow().split(' ')[0]
      });
      window.ABC_STORE.save();
      app.toast((st.lang === 'en' ? 'Saved locally with reference ' : 'تم الحفظ محلياً برقم مرجعي ') + st.complaints[0].id, 'ok');
      app.navigate('complaints');
    });
  }

  function renderComplaints(el, app) {
    var st = window.ABC_STORE.get();
    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('complaints')) + '</h2><div class="sub">' + esc(t('demoNotice')) + '</div></div>' +
        '<button type="button" class="btn primary" id="cmp-new">' + I('plus') + esc(t('csNew')) + '</button>' +
      '</div>' +
      '<div class="card"><div class="tbl-wrap"><table class="tbl">' +
        '<thead><tr><th>' + (st.lang === 'en' ? 'Reference' : 'الرقم المرجعي') + '</th><th>' + (st.lang === 'en' ? 'Customer' : 'العميل') + '</th><th>' + (st.lang === 'en' ? 'Branch' : 'الفرع') + '</th><th>' + (st.lang === 'en' ? 'Request' : 'الطلب') + '</th><th>' + (st.lang === 'en' ? 'Status' : 'الحالة') + '</th><th>' + (st.lang === 'en' ? 'Date' : 'التاريخ') + '</th></tr></thead>' +
        '<tbody>' +
          st.complaints.map(function (c) {
            var status = c.status === 'تم الحل' ? (st.lang === 'en' ? 'Resolved' : c.status) :
              (c.status === 'قيد المتابعة' ? (st.lang === 'en' ? 'In progress' : c.status) : c.status);
            return '<tr><td class="num"><b>' + esc(c.id) + '</b></td><td>' + esc(c.customer) + '</td><td>' + esc(c.branch) + '</td><td>' + esc(c.topic) + '</td>' +
              '<td><span class="pill ' + (c.status === 'تم الحل' ? 'ok' : 'warn') + '">' + esc(status) + '</span></td>' +
              '<td class="num">' + esc(c.date) + '</td></tr>';
          }).join('') +
        '</tbody>' +
      '</table></div></div>';
    document.getElementById('cmp-new').addEventListener('click', function () { app.navigate('cs-new'); });
  }

  /* ======================== INTERVIEWS & EVALUATIONS ======================== */
  function renderInterviews(el, app) {
    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('interviews')) + '</h2></div></div>' +
      '<div class="desk-grid">' +
        window.ABC_DATA.interviews.map(function (it) {
          return '<div class="card stack">' +
            '<div class="row between"><span class="pill info">' + esc(it.status) + '</span><small class="muted">' + esc(it.type) + '</small></div>' +
            '<h3 style="margin:4px 0">' + esc(it.role) + '</h3>' +
            '<div class="muted" style="font-size:13px">' + esc(it.branch) + '</div>' +
            '<div class="muted" style="font-size:12px">آخر ميعاد للتقديم: <b class="num">' + esc(it.deadline) + '</b></div>' +
            '<button class="btn primary sm" data-apply="' + esc(it.role) + '">تقديم طلب مقابلة</button>' +
          '</div>';
        }).join('') +
      '</div>';
    el.querySelectorAll('[data-apply]').forEach(function (b) {
      b.addEventListener('click', function () { app.toast('تم إرسال طلب التقديم على وظيفة: ' + b.getAttribute('data-apply'), 'ok'); });
    });
  }

  function renderEvaluations(el) {
    el.innerHTML =
      '<div class="page-h"><div><h2>' + esc(t('evaluations')) + '</h2></div></div>' +
      '<div class="acc-grid">' +
        window.ABC_DATA.evaluations.map(function (ev) {
          return '<div class="card">' +
            '<div class="row between" style="margin-bottom:12px">' +
              '<div><h3 style="margin:0">' + esc(ev.month) + '</h3><small class="muted">' + esc(ev.status) + '</small></div>' +
              '<div style="text-align:center"><b class="num" style="font-size:28px;color:var(--link)">' + ev.total + '%</b><div class="pill ok">' + esc(ev.grade) + '</div></div>' +
            '</div>' +
            '<div class="stack" style="gap:10px">' +
              ev.items.map(function (x) {
                return '<div><div class="row between" style="font-size:13px;margin-bottom:4px"><span>' + esc(x.name) + '</span><b class="num">' + x.score + '%</b></div><div class="prog"><i style="width:' + x.score + '%"></i></div></div>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  return {
    renderLogin: renderLogin,
    renderRequests: renderRequests,
    renderRequestDetail: renderRequestDetail,
    renderAccount: renderAccount,
    renderNotifications: renderNotifications,
    renderBranches: renderBranches,
    renderOverview: renderOverview,
    renderCompany: renderCompany,
    renderAnnouncements: renderAnnouncements,
    renderSuggestions: renderSuggestions,
    renderCsNew: renderCsNew,
    renderComplaints: renderComplaints,
    renderInterviews: renderInterviews,
    renderEvaluations: renderEvaluations,
    esc: esc,
    t: t
  };
})();
