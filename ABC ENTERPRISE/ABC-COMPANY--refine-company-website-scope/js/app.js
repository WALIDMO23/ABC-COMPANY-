/* ABC Company Portal - Application Shell, Hash Router, Modals, Search & Popovers */
(function () {
  var I = window.ABC_ICONS;
  var P = window.ABC_PAGES;
  var S = window.ABC_STORE;
  var esc = P.esc;

  var root = document.getElementById('root');
  var modalRoot = document.getElementById('modal-root');
  var popRoot = document.getElementById('popover-root');
  var toastRoot = document.getElementById('toasts');

  var currentRoute = 'overview';
  var historyStack = ['overview'];
  var historyIdx = 0;
  var sbCollapsed = false;
  var sbMobileOpen = false;
  var openGroups = { home: true, department: true, employee: true, customer: true, company: true, management: true };
  var activePop = null;

  function pageMeta(route) {
    if (route.indexOf('request:') === 0) {
      var id = route.split(':')[1];
      var r = S.get().requests.find(function (x) { return x.id === id; });
      return { title: id + (r ? ' · ' + r.typeLabel : ''), icon: 'fileText' };
    }
    var map = {
      overview: { title: P.t('overview'), icon: 'home' },
      department: { title: P.t('departmentDashboard'), icon: 'building' },
      company: { title: P.t('companyInfo'), icon: 'building' },
      branches: { title: P.t('branches'), icon: 'pin' },
      announcements: { title: P.t('announcements'), icon: 'bell' },
      notifications: { title: P.t('notifications'), icon: 'bell' },
      suggestions: { title: P.t('suggestions'), icon: 'bulb' },
      'cs-new': { title: P.t('csNew'), icon: 'plus' },
      complaints: { title: P.t('complaints'), icon: 'alert' },
      requests: { title: P.t('myRequests'), icon: 'send' },
      interviews: { title: P.t('interviews'), icon: 'calendar' },
      evaluations: { title: P.t('evaluations'), icon: 'star' },
      account: { title: P.t('account'), icon: 'user' }
    };
    return map[route] || map.requests;
  }

  function toast(msg, type) {
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    toastRoot.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3200);
  }

  function closeModal() { modalRoot.innerHTML = ''; }
  function closePop() { popRoot.innerHTML = ''; activePop = null; }

  function openNewRequestModal(defaultType) {
    closePop();
    var types = window.ABC_DATA.requestTypes;
    var en = S.get().lang === 'en';
    var opts = types.map(function (tp) {
      return '<option value="' + esc(tp.id) + '" ' + (tp.id === defaultType ? 'selected' : '') + '>' + esc(en ? tp.labelEn : tp.label) + '</option>';
    }).join('');

    modalRoot.innerHTML =
      '<div class="modal-backdrop" id="m-bg">' +
        '<form class="modal" id="new-req-form">' +
          '<div class="modal-h"><h3>' + (en ? 'New Demo Request' : 'طلب تجريبي جديد') + '</h3><button type="button" class="btn icon ghost" id="m-close">' + I('x') + '</button></div>' +
          '<div class="modal-b">' +
            '<div class="field"><label>' + (en ? 'Request type' : 'نوع الطلب') + '</label><select id="nr-type">' + opts + '</select></div>' +
            '<div class="field" id="nr-sub-wrap"><label>' + (en ? 'Demo category' : 'تصنيف تجريبي') + '</label><select id="nr-sub">' +
              (en ? '<option>Standard</option><option>Scheduled</option><option>Personal</option><option>Other</option>' : '<option>اعتيادية</option><option>مجدولة</option><option>شخصية</option><option>أخرى</option>') +
            '</select></div>' +
            '<div class="acc-grid" style="gap:0 12px">' +
              '<div class="field"><label>' + (en ? 'Demo date' : 'التاريخ التجريبي') + '</label><input type="date" id="nr-date" value="' + esc(S.todayIso()) + '" required></div>' +
              '<div class="field"><label>' + (en ? 'Days (demo)' : 'عدد الأيام (تجريبي)') + '</label><input type="number" id="nr-days" min="1" max="30" value="1" required></div>' +
            '</div>' +
            '<div class="field"><label>' + (en ? 'Note' : 'ملاحظة') + '</label><textarea id="nr-note" placeholder="' + (en ? 'Training example only' : 'مثال تدريبي فقط') + '"></textarea></div>' +
          '</div>' +
          '<div class="modal-f">' +
            '<button type="button" class="btn" id="m-cancel">' + (en ? 'Cancel' : 'إلغاء') + '</button>' +
            '<button type="submit" class="btn primary">' + I('send') + (en ? 'Save Demo Request' : 'حفظ الطلب التجريبي') + '</button>' +
          '</div>' +
        '</form>' +
      '</div>';

    document.getElementById('m-close').addEventListener('click', closeModal);
    document.getElementById('m-cancel').addEventListener('click', closeModal);
    document.getElementById('m-bg').addEventListener('click', function (e) { if (e.target.id === 'm-bg') closeModal(); });

    var typeSel = document.getElementById('nr-type');
    var subWrap = document.getElementById('nr-sub-wrap');
    function syncSub() { subWrap.style.display = typeSel.value === 'leave' ? 'flex' : 'none'; }
    typeSel.addEventListener('change', syncSub);
    syncSub();

    document.getElementById('new-req-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var tp = types.find(function (x) { return x.id === typeSel.value; }) || types[0];
      var req = S.addRequest({
        type: tp.id,
        typeLabel: en ? tp.labelEn : tp.label,
        typeLabelEn: tp.labelEn,
        subType: tp.id === 'leave' ? document.getElementById('nr-sub').value : 'عادي',
        date: document.getElementById('nr-date').value,
        days: document.getElementById('nr-days').value,
        note: document.getElementById('nr-note').value.trim()
      });
      closeModal();
      toast((en ? 'Demo request saved: ' : 'تم حفظ الطلب التجريبي: ') + req.id, 'ok');
      navigate('request:' + req.id);
    });
  }

  function openAddListModal() {
    modalRoot.innerHTML =
      '<div class="modal-backdrop" id="m-bg">' +
        '<form class="modal" id="list-form">' +
          '<div class="modal-h"><h3>إضافة قائمة مخصصة</h3><button type="button" class="btn icon ghost" id="m-close">' + I('x') + '</button></div>' +
          '<div class="modal-b"><div class="field"><label>اسم القائمة</label><input id="nl-name" required placeholder="مثال: مهامي الأسبوعية"></div></div>' +
          '<div class="modal-f"><button type="button" class="btn" id="m-cancel">إلغاء</button><button type="submit" class="btn primary">إضافة</button></div>' +
        '</form>' +
      '</div>';
    document.getElementById('m-close').addEventListener('click', closeModal);
    document.getElementById('m-cancel').addEventListener('click', closeModal);
    document.getElementById('list-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('nl-name').value.trim();
      if (!name) return;
      S.get().customLists.push({ id: 'L-' + Date.now(), name: name });
      S.save();
      closeModal();
      toast('تمت إضافة القائمة: ' + name, 'ok');
      renderShell();
    });
  }

  function openThemePopover() {
    if (activePop === 'theme') { closePop(); return; }
    activePop = 'theme';
    var mode = window.ABC_THEME.getMode();
    var th = window.ABC_THEME.getTheme(mode);
    var opts = window.ABC_THEME.list[mode].map(function (t) {
      return '<button type="button" class="theme-row ' + (t.id === th ? 'active' : '') + '" data-pop-th="' + esc(t.id) + '" style="padding:7px 10px">' +
        '<span class="theme-swatch">' + t.swatches.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span>' +
        '<span class="t-name">' + esc(t.name) + '</span>' +
      '</button>';
    }).join('');

    popRoot.innerHTML =
      '<div class="popover">' +
        '<h4>' + esc(P.t('appearance')) + '<button type="button" class="btn icon ghost" id="pop-x" style="width:26px;height:26px;min-height:26px">' + I('x') + '</button></h4>' +
        '<div class="seg" style="width:100%;margin-bottom:10px">' +
          '<button type="button" style="flex:1;justify-content:center" data-pop-mode="light" class="' + (mode === 'light' ? 'active' : '') + '">' + I('sun') + 'فاتح</button>' +
          '<button type="button" style="flex:1;justify-content:center" data-pop-mode="dark" class="' + (mode === 'dark' ? 'active' : '') + '">' + I('moon') + 'داكن</button>' +
        '</div>' +
        '<div class="stack" style="gap:6px">' + opts + '</div>' +
      '</div>';

    document.getElementById('pop-x').addEventListener('click', closePop);
    popRoot.querySelectorAll('[data-pop-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        window.ABC_THEME.setMode(b.getAttribute('data-pop-mode'));
        activePop = null; openThemePopover();
      });
    });
    popRoot.querySelectorAll('[data-pop-th]').forEach(function (b) {
      b.addEventListener('click', function () {
        window.ABC_THEME.setTheme(b.getAttribute('data-pop-th'));
        activePop = null; openThemePopover();
      });
    });
  }

  function openMessagesPopover() {
    if (activePop === 'msg') { closePop(); return; }
    activePop = 'msg';
    var st = S.get();
    popRoot.innerHTML =
      '<div class="popover" style="width:340px">' +
        '<h4>' + esc(P.t('messages')) + '<button type="button" class="btn icon ghost" id="pop-x" style="width:26px;height:26px;min-height:26px">' + I('x') + '</button></h4>' +
        '<div class="stack">' +
          st.messages.map(function (m) {
            var en = st.lang === 'en';
            return '<div style="padding:10px;border-radius:9px;border:1px solid var(--line);background:' + (m.read ? 'var(--bg)' : 'color-mix(in srgb,var(--baby) 10%,var(--surface))') + ';cursor:pointer" data-read-msg="' + esc(m.id) + '">' +
              '<div class="row between"><b style="font-size:13px">' + esc(en ? (m.fromEn || m.from) : m.from) + '</b><small class="muted">' + esc(m.time) + '</small></div>' +
              '<div style="font-size:12.5px;font-weight:700;margin:2px 0">' + esc(en ? (m.subjectEn || m.subject) : m.subject) + '</div>' +
              '<div class="muted" style="font-size:12px">' + esc(en ? (m.bodyEn || m.body) : m.body) + '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    document.getElementById('pop-x').addEventListener('click', closePop);
    popRoot.querySelectorAll('[data-read-msg]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = st.messages.find(function (x) { return x.id === b.getAttribute('data-read-msg'); });
        if (m) { m.read = true; S.save(); closePop(); renderShell(); }
      });
    });
  }

  function navigate(route, skipHistory) {
    closePop();
    sbMobileOpen = false;
    currentRoute = route || 'overview';
    if (S.get().loggedIn) {
      var meta = pageMeta(currentRoute);
      S.openTab({ id: currentRoute, title: meta.title, icon: meta.icon });
    }
    if (!skipHistory && historyStack[historyIdx] !== currentRoute) {
      historyStack = historyStack.slice(0, historyIdx + 1);
      historyStack.push(currentRoute);
      historyIdx = historyStack.length - 1;
    }
    if (location.hash !== '#/' + currentRoute) {
      try { location.hash = '#/' + currentRoute; } catch (e) {}
    }
    renderShell();
  }

  var appApi = {
    navigate: navigate,
    renderShell: renderShell,
    toast: toast,
    openNewRequestModal: openNewRequestModal,
  };

  function navItem(route, label, icon, badge) {
    var active = currentRoute === route ? 'active' : '';
    return '<div class="item ' + active + '" data-nav="' + esc(route) + '" title="' + esc(label) + '">' +
      I(icon) + '<span>' + esc(label) + '</span>' +
      (badge ? '<span class="nav-badge">' + badge + '</span>' : '') +
    '</div>';
  }

  function renderShell() {
    var st = S.get();
    var displayName = st.lang === 'en' ? (st.user.nameEn || st.user.name) : st.user.name;
    document.documentElement.setAttribute('lang', st.lang || 'ar');
    document.documentElement.setAttribute('dir', st.lang === 'en' ? 'ltr' : 'rtl');

    if (!st.loggedIn) {
      document.title = (st.lang === 'en' ? 'Demo Sign In' : 'تسجيل الدخول التجريبي') + ' · ABC Company';
      P.renderLogin(root, appApi);
      return;
    }

    var meta = pageMeta(currentRoute);
    document.title = meta.title + ' · ABC Company';
    var unreadN = S.unreadNotifCount();
    var unreadM = S.unreadMsgCount();
    var activeSig = st.signatures.find(function (s) { return s.id === st.activeSignatureId; });
    var selectedDepartment = window.ABC_DATA.company.departments.find(function (item) { return item.id === st.user.department; });
    var departmentNav = {
      hr: [['requests', 'HR Requests', 'طلبات HR'], ['interviews', 'Internal Opportunities', 'فرص داخلية']],
      sales: [['complaints', 'Sales Inquiries', 'استفسارات المبيعات'], ['cs-new', 'New Inquiry', 'استفسار جديد']],
      finance: [['requests', 'Expense Requests', 'طلبات المصروفات'], ['announcements', 'Finance Notices', 'إعلانات المالية']],
      dev: [['suggestions', 'Project Updates', 'تحديثات المشروعات'], ['requests', 'Technical Requests', 'الطلبات التقنية']],
      it: [['requests', 'IT Support Requests', 'طلبات دعم IT'], ['notifications', 'IT Notices', 'تنبيهات IT']],
      management: [['announcements', 'Company Announcements', 'إعلانات الشركة'], ['company', 'Company Overview', 'ملخص الشركة']]
    };
    var departmentNavItems = (departmentNav[st.user.department] || []).map(function (item) {
      return navItem(item[0], st.lang === 'en' ? item[1] : item[2], item[0] === 'announcements' ? 'bell' : item[0] === 'company' ? 'building' : 'send');
    }).join('');

    var tabsHtml = st.openTabs.map(function (tb) {
      var isAct = tb.id === currentRoute;
      return '<div class="tab ' + (isAct ? 'active' : '') + '" data-tab="' + esc(tb.id) + '" title="' + esc(tb.title) + '">' +
        I(tb.icon || 'fileText') +
        '<span>' + esc(tb.title) + '</span>' +
        '<span class="pin ' + (tb.pinned ? 'pinned' : '') + '" data-pin="' + esc(tb.id) + '" title="تثبيت">' + I('tack') + '</span>' +
        (!tb.pinned ? '<span class="x" data-close="' + esc(tb.id) + '" title="إغلاق">' + I('x') + '</span>' : '') +
      '</div>';
    }).join('');

    var customListsHtml = st.customLists.map(function (l) {
      return '<div class="nl-row" title="' + esc(l.name) + '">' + I('fileText') + '<span class="nl-t">' + esc(l.name) + '</span></div>';
    }).join('');

    root.innerHTML =
      '<div class="print-brand" aria-hidden="true">' +
        '<img src="assets/brand-logo.svg" alt="ABC Company">' +
        '<span>' + esc(displayName) + ' · <b class="num">' + esc(st.user.username) + '</b></span>' +
      '</div>' +

      '<div class="app ' + (sbCollapsed ? 'sb-collapsed' : '') + ' ' + (sbMobileOpen ? 'sb-mobile-open' : '') + '">' +
        '<div class="sb-backdrop" id="sb-backdrop"></div>' +
        '<aside class="sidebar">' +
          '<div class="brand">' +
            '<div class="brand-home" data-nav="overview">' +
              '<img class="brand-mark" src="assets/abc-mark.svg" alt="ABC Company">' +
              '<div class="word"><span class="sm">ABC</span> <span class="art">CO</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="search">' + I('search') + '<input id="global-search" placeholder="' + esc(P.t('searchAll')) + '"></div>' +
          '<nav class="nav" aria-label="' + esc(P.t('home')) + '">' +
            '<div class="group ' + (openGroups.home ? 'open' : '') + '">' +
              '<div class="group-h" data-grp="home">' + I('home') + '<span>' + esc(P.t('home')) + '</span>' + I('chev', 'chev') + '</div>' +
              '<div class="items">' + navItem('overview', P.t('companyHome'), 'home') + '</div>' +
            '</div>' +
            '<div class="group ' + (openGroups.department ? 'open' : '') + '">' +
              '<div class="group-h" data-grp="department">' + I('building') + '<span>' + esc(selectedDepartment ? selectedDepartment[st.lang === 'en' ? 'en' : 'ar'] : P.t('departmentDashboard')) + '</span>' + I('chev', 'chev') + '</div>' +
              '<div class="items">' + navItem('department', P.t('departmentDashboard'), 'building') + departmentNavItems + '</div>' +
            '</div>' +
            '<div class="group ' + (openGroups.employee ? 'open' : '') + '">' +
              '<div class="group-h" data-grp="employee">' + I('users') + '<span>' + esc(P.t('employeePortal')) + '</span>' + I('chev', 'chev') + '</div>' +
              '<div class="items">' +
                navItem('department', P.t('departmentDashboard'), 'building') +
                navItem('requests', P.t('myRequests'), 'send') +
                navItem('interviews', P.t('interviews'), 'calendar') +
                navItem('evaluations', P.t('evaluations'), 'star') +
                navItem('suggestions', P.t('suggestions'), 'bulb') +
                navItem('notifications', P.t('notifications'), 'bell', unreadN || '') +
                navItem('account', P.t('account'), 'user') +
              '</div>' +
            '</div>' +
            '<div class="group ' + (openGroups.customer ? 'open' : '') + '">' +
              '<div class="group-h" data-grp="customer">' + I('reply') + '<span>' + esc(P.t('customerService')) + '</span>' + I('chev', 'chev') + '</div>' +
              '<div class="items">' +
                navItem('cs-new', P.t('csNew'), 'plus') +
                navItem('complaints', P.t('complaints'), 'inbox') +
              '</div>' +
            '</div>' +
            '<div class="group ' + (openGroups.company ? 'open' : '') + '">' +
              '<div class="group-h" data-grp="company">' + I('building') + '<span>' + esc(P.t('companySection')) + '</span>' + I('chev', 'chev') + '</div>' +
              '<div class="items">' +
                navItem('company', P.t('companyInfo'), 'building') +
                navItem('branches', P.t('branches'), 'pin') +
              '</div>' +
            '</div>' +
            '<div class="group ' + (openGroups.management ? 'open' : '') + '">' +
              '<div class="group-h" data-grp="management">' + I('settings') + '<span>' + esc(P.t('management')) + '</span>' + I('chev', 'chev') + '</div>' +
              '<div class="items">' + navItem('announcements', P.t('announcements'), 'bell') + '</div>' +
            '</div>' +
          '</nav>' +

          '<div class="nav-lists">' +
            customListsHtml +
            '<div class="nl-row" id="btn-add-list"><span class="nl-mono plus">' + I('plus') + '</span><span class="nl-t">' + esc(P.t('addList')) + '</span></div>' +
          '</div>' +

          '<div class="user">' +
            '<div class="avatar" data-nav="account" title="' + esc(displayName) + '">' + esc((displayName || 'A').charAt(0)) + '</div>' +
            '<div class="meta" data-nav="account"><div style="font-weight:700">' + esc(displayName) + '</div><div class="muted" style="font-size:11px">' + esc(st.user.username) + '</div></div>' +
            '<button type="button" class="btn icon ghost" id="btn-logout" title="' + esc(P.t('logout')) + '">' + I('logout') + '</button>' +
          '</div>' +
        '</aside>' +

        '<button type="button" class="sb-toggle-fixed desktop-only" id="sb-toggle" title="تصغير / توسيع الشريط الجانبي">' + I('sidebar') + '</button>' +

        '<div class="main">' +
          '<header class="topbar">' +
            '<button type="button" class="btn icon ghost mobile-only" id="sb-mobile-btn" aria-label="Menu">' + I('menu') + '</button>' +
            '<div class="nav-arrows">' +
              '<button type="button" class="nav-btn nav-back" id="nav-back" ' + (historyIdx <= 0 ? 'disabled' : '') + ' title="' + esc(P.t('back')) + '">' + I('chev') + '</button>' +
              '<button type="button" class="nav-btn nav-fwd" id="nav-fwd" ' + (historyIdx >= historyStack.length - 1 ? 'disabled' : '') + ' title="' + esc(P.t('next')) + '">' + I('chev') + '</button>' +
            '</div>' +
            '<h1>' + esc(meta.title) + '</h1>' +
            '<button type="button" class="btn icon ghost topbar-util" id="top-bell" title="' + esc(P.t('notifications')) + '">' + I('bell') + (unreadN ? '<span class="badge action">' + unreadN + '</span>' : '') + '</button>' +
            '<button type="button" class="btn icon ghost topbar-util" id="top-msg" title="' + esc(P.t('messages')) + '">' + I('mail') + (unreadM ? '<span class="badge action">' + unreadM + '</span>' : '') + '</button>' +
            '<button type="button" class="btn icon ghost" id="top-theme" title="' + esc(P.t('appearance')) + '">' + I('palette') + '</button>' +
          '</header>' +

          '<div class="demo-banner" role="status">' + I('info') + '<span>' + esc(P.t('demoNotice')) + '</span></div>' +
          '<div class="tabsbar desktop-only">' +
            '<div class="tabs-wrap">' +
              '<div class="tabs-scroll">' + tabsHtml + '</div>' +
              (st.openTabs.length > 1 ? '<button type="button" class="tabs-close-all" id="tabs-close-all">' + I('x') + esc(P.t('closeAll')) + '</button>' : '') +
            '</div>' +
          '</div>' +

          '<main class="content" id="page-content"></main>' +
        '</div>' +

        '<nav class="tabbar mobile-only" aria-label="Navigation">' +
          '<button type="button" class="tb ' + (currentRoute === 'overview' ? 'active' : '') + '" data-nav="overview">' + I('home') + '<span>' + esc(P.t('home')) + '</span></button>' +
          '<button type="button" class="tb ' + (currentRoute === 'requests' ? 'active' : '') + '" data-nav="requests">' + I('send') + '<span>' + esc(P.t('myRequests')) + '</span></button>' +
          '<div class="tb-plus-cell"><button type="button" class="tb-plus" id="mob-plus" title="' + esc(P.t('addRequest')) + '">' + I('plus') + '</button></div>' +
          '<button type="button" class="tb ' + (currentRoute === 'account' ? 'active' : '') + '" data-nav="account">' + I('user') + '<span>' + esc(P.t('account')) + '</span></button>' +
          '<button type="button" class="tb" id="mob-menu">' + I('menu') + '<span>القائمة</span></button>' +
        '</nav>' +
      '</div>' +

      '<div class="print-brand-foot" aria-hidden="true">' +
        '<span>Powered by <b>ABC Company</b> · ' + esc(S.formatNow()) + '</span>' +
        (st.user.printSignature && activeSig ? '<img src="' + activeSig.dataUrl + '" alt="Signature" style="height:36px">' : '') +
      '</div>';

    // Bind shell events
    root.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () { navigate(el.getAttribute('data-nav')); });
    });
    root.querySelectorAll('[data-grp]').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.getAttribute('data-grp'); openGroups[k] = !openGroups[k];
        el.parentElement.classList.toggle('open', openGroups[k]);
      });
    });
    document.getElementById('sb-toggle').addEventListener('click', function () {
      sbCollapsed = !sbCollapsed;
      root.querySelector('.app').classList.toggle('sb-collapsed', sbCollapsed);
    });
    var mb = document.getElementById('sb-mobile-btn');
    if (mb) mb.addEventListener('click', function () { sbMobileOpen = !sbMobileOpen; root.querySelector('.app').classList.toggle('sb-mobile-open', sbMobileOpen); });
    var mm = document.getElementById('mob-menu');
    if (mm) mm.addEventListener('click', function () { sbMobileOpen = true; root.querySelector('.app').classList.add('sb-mobile-open'); });
    var mp = document.getElementById('mob-plus');
    if (mp) mp.addEventListener('click', function () { openNewRequestModal('leave'); });
    var bk = document.getElementById('sb-backdrop');
    if (bk) bk.addEventListener('click', function () { sbMobileOpen = false; root.querySelector('.app').classList.remove('sb-mobile-open'); });

    document.getElementById('nav-back').addEventListener('click', function () {
      if (historyIdx > 0) { historyIdx--; navigate(historyStack[historyIdx], true); }
    });
    document.getElementById('nav-fwd').addEventListener('click', function () {
      if (historyIdx < historyStack.length - 1) { historyIdx++; navigate(historyStack[historyIdx], true); }
    });
    document.getElementById('top-bell').addEventListener('click', function () { navigate('notifications'); });
    document.getElementById('top-msg').addEventListener('click', openMessagesPopover);
    document.getElementById('top-theme').addEventListener('click', openThemePopover);
    document.getElementById('btn-add-list').addEventListener('click', openAddListModal);
    document.getElementById('btn-logout').addEventListener('click', function () {
      st.loggedIn = false; S.save(); toast('تم تسجيل الخروج'); renderShell();
    });

    // Global search jumps to matching request / branch / page
    var gs = document.getElementById('global-search');
    gs.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var q = gs.value.trim().toLowerCase();
      if (!q) return;
      var req = st.requests.find(function (r) { return r.id.toLowerCase().indexOf(q) >= 0 || r.typeLabel.indexOf(q) >= 0; });
      if (req) { navigate('request:' + req.id); return; }
      if (q.indexOf('فرع') >= 0 || q.indexOf('branch') >= 0) { navigate('branches'); return; }
      if (q.indexOf('حساب') >= 0 || q.indexOf('account') >= 0) { navigate('account'); return; }
      if (q.indexOf('اشعار') >= 0 || q.indexOf('إشعار') >= 0) { navigate('notifications'); return; }
      toast('لا توجد نتائج مطابقة لـ: ' + gs.value);
    });

    // Tabs actions
    root.querySelectorAll('[data-tab]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('[data-pin]') || e.target.closest('[data-close]')) return;
        navigate(el.getAttribute('data-tab'));
      });
    });
    root.querySelectorAll('[data-pin]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        S.togglePin(el.getAttribute('data-pin'));
        renderShell();
      });
    });
    root.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = el.getAttribute('data-close');
        S.closeTab(id);
        if (currentRoute === id) {
          var next = S.get().openTabs[0];
          navigate(next ? next.id : 'overview');
        } else {
          renderShell();
        }
      });
    });
    var ca = document.getElementById('tabs-close-all');
    if (ca) ca.addEventListener('click', function () {
      S.closeAllTabs();
      navigate('overview');
    });

    // Render active page
    var content = document.getElementById('page-content');
    if (currentRoute.indexOf('request:') === 0) P.renderRequestDetail(content, appApi, currentRoute.split(':')[1]);
    else if (currentRoute === 'department') P.renderDepartment(content, appApi);
    else if (currentRoute === 'overview') P.renderOverview(content, appApi);
    else if (currentRoute === 'company') P.renderCompany(content, appApi);
    else if (currentRoute === 'announcements') P.renderAnnouncements(content, appApi);
    else if (currentRoute === 'branches') P.renderBranches(content, appApi);
    else if (currentRoute === 'notifications') P.renderNotifications(content, appApi);
    else if (currentRoute === 'account') P.renderAccount(content, appApi);
    else if (currentRoute === 'suggestions') P.renderSuggestions(content, appApi);
    else if (currentRoute === 'cs-new') P.renderCsNew(content, appApi);
    else if (currentRoute === 'complaints') P.renderComplaints(content, appApi);
    else if (currentRoute === 'interviews') P.renderInterviews(content, appApi);
    else if (currentRoute === 'evaluations') P.renderEvaluations(content, appApi);
    else P.renderRequests(content, appApi);
  }

  // Close popovers on outside click / Escape
  document.addEventListener('click', function (e) {
    if (activePop && !e.target.closest('.popover') && !e.target.closest('#top-theme') && !e.target.closest('#top-msg')) {
      closePop();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); closePop(); }
  });

  // Boot from hash
  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (h && h !== currentRoute && S.get().loggedIn) navigate(h, true);
  });

  var initialHash = (location.hash || '').replace(/^#\/?/, '');
  if (initialHash && initialHash !== 'login') currentRoute = initialHash;
  renderShell();
})();
