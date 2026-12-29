/* ABC Company Portal - LocalStorage State Store */
window.ABC_STORE = (function () {
  var KEY = 'abc.portal.state.v2';

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function defaultSignatureDataUrl(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="72" viewBox="0 0 180 72">' +
      '<rect width="180" height="72" fill="#ffffff"/>' +
      '<path d="M22 44 C36 22, 54 18, 60 36 C64 48, 86 24, 102 36 C118 48, 134 26, 158 34" ' +
      'fill="none" stroke="#1F4A8A" stroke-width="3.2" stroke-linecap="round"/>' +
      (label ? '<text x="90" y="64" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748B">' + label + '</text>' : '') +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function makeInitialState() {
    var d = window.ABC_DATA;
    return {
      loggedIn: false,
      rememberMe: true,
      lang: (function () { try { return localStorage.getItem('abc.lang') || 'ar'; } catch (e) { return 'ar'; } })(),
      user: clone(d.defaultUser),
      requests: clone(d.requests),
      notifications: clone(d.notifications),
      messages: clone(d.messages),
      complaints: clone(d.complaints),
      suggestions: clone(d.suggestions),
      announcements: clone(d.announcements),
      customLists: [],
      openTabs: [
        { id: 'department', title: 'لوحة القسم', icon: 'building', pinned: false },
        { id: 'overview', title: 'الرئيسية', icon: 'home', pinned: false },
        { id: 'requests', title: 'طلباتي', icon: 'send', pinned: false },
        { id: 'branches', title: 'الفروع والمواقع', icon: 'pin', pinned: false }
      ],
      kpiCollapsed: false,
      notifPrefs: { hr: true, system: true, emailDigest: false, browserToast: true },
      signatures: [
        { id: 'sig-1', dataUrl: defaultSignatureDataUrl(''), label: 'توقيع 1' },
        { id: 'sig-2', dataUrl: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="72" viewBox="0 0 180 72"><rect width="180" height="72" fill="#fff"/><path d="M26 42 Q58 14 78 40 T146 30" fill="none" stroke="#1E3A8A" stroke-width="2.8" stroke-linecap="round"/></svg>'), label: 'توقيع 2' }
      ],
      activeSignatureId: 'sig-1',
      seq: 2001
    };
  }

  var state = (function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.user && Array.isArray(parsed.requests)) return parsed;
      }
    } catch (e) {}
    return makeInitialState();
  })();

  if (!Array.isArray(state.announcements)) state.announcements = clone(window.ABC_DATA.announcements);

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      localStorage.setItem('abc.lang', state.lang || 'ar');
    } catch (e) {}
  }

  function formatNow() {
    var now = new Date();
    var dd = String(now.getDate()).padStart(2, '0');
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var yyyy = now.getFullYear();
    var hh = String(now.getHours()).padStart(2, '0');
    var mi = String(now.getMinutes()).padStart(2, '0');
    return dd + '/' + mm + '/' + yyyy + ' ' + hh + ':' + mi;
  }

  function todayIso() {
    var now = new Date();
    return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  }

  function addNotification(category, title, body, link) {
    var now = new Date();
    state.notifications.unshift({
      id: 'N-' + Date.now(),
      category: category || 'hr',
      categoryLabel: category === 'system' ? 'النظام والإدارة' : 'الموارد البشرية',
      title: title,
      body: body,
      meta: category === 'system' ? 'تنبيهات النظام' : 'تحديث تلقائي للطلبات',
      date: todayIso(),
      time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
      read: false,
      link: link || 'requests'
    });
  }

  return {
    get: function () { return state; },
    save: save,
    formatNow: formatNow,
    todayIso: todayIso,
    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      state = makeInitialState();
      save();
      return state;
    },
    addRequest: function (payload) {
      var id = 'DEMO-' + (state.seq++);
      var req = {
        id: id,
        type: payload.type || 'leave',
        typeLabel: payload.typeLabel || 'إجازة',
        typeLabelEn: payload.typeLabelEn || payload.typeLabel || 'Demo request',
        subType: payload.subType || 'اعتيادية',
        days: Number(payload.days) || 1,
        date: payload.date || todayIso(),
        status: 'review',
        statusLabel: 'قيد المراجعة',
        statusLabelEn: 'In review',
        submittedAt: formatNow(),
        reply: '',
        note: payload.note || '',
        deductNote: payload.subType === 'اعتيادية' ? (Number(payload.days) || 1) + ' من الاعتيادي' : payload.subType,
        steps: [
          { title: 'تقديم الطلب', by: state.user.name, at: formatNow(), done: true },
          { title: 'مراجعة مدير الفرع', by: 'قيد الانتظار', at: '—', done: false },
          { title: 'اعتماد نهائي', by: 'الموارد البشرية', at: '—', done: false }
        ]
      };
      state.requests.unshift(req);
      addNotification('hr', 'تم استلام طلبك ' + id, req.typeLabel + ' (' + req.subType + ') بتاريخ ' + req.date, 'request:' + id);
      save();
      return req;
    },
    approveRequest: function (id) {
      var r = state.requests.find(function (x) { return x.id === id; });
      if (!r) return null;
      r.status = 'approved';
      r.statusLabel = 'مقبول';
      r.tableStatus = 'تم التنفيذ';
      r.decidedAt = todayIso();
      r.reply = 'تمت الموافقة';
      r.steps = r.steps.map(function (s, idx) {
        return idx === 0 ? s : { title: s.title, by: 'المشرف', at: formatNow(), done: true };
      });
      if (r.type === 'leave' && r.subType === 'اعتيادية') {
        state.user.annualBalance = Math.max(0, Number((state.user.annualBalance - r.days).toFixed(2)));
      }
      addNotification('hr', 'تم اعتماد الطلب ' + r.id, 'حالة الطلب الآن: مقبول وتم التنفيذ.', 'request:' + r.id);
      save();
      return r;
    },
    rejectRequest: function (id) {
      var r = state.requests.find(function (x) { return x.id === id; });
      if (!r) return null;
      r.status = 'rejected';
      r.statusLabel = 'مرفوض';
      r.tableStatus = 'مرفوض';
      r.decidedAt = todayIso();
      r.reply = 'مرفوض';
      addNotification('hr', 'تم رفض الطلب ' + r.id, 'يمكنك مراجعة مدير الفرع للتفاصيل.', 'request:' + r.id);
      save();
      return r;
    },
    openTab: function (tab) {
      var exists = state.openTabs.find(function (t) { return t.id === tab.id; });
      if (!exists) {
        state.openTabs.unshift({ id: tab.id, title: tab.title, icon: tab.icon || 'fileText', pinned: false });
        if (state.openTabs.length > 10) {
          var dropIdx = state.openTabs.findIndex(function (t, i) { return i > 0 && !t.pinned && t.id !== tab.id; });
          if (dropIdx >= 0) state.openTabs.splice(dropIdx, 1);
        }
      } else {
        exists.title = tab.title;
      }
      save();
    },
    closeTab: function (id) {
      state.openTabs = state.openTabs.filter(function (t) { return t.id !== id; });
      save();
    },
    closeAllTabs: function () {
      state.openTabs = state.openTabs.filter(function (t) { return t.pinned; });
      save();
    },
    togglePin: function (id) {
      var t = state.openTabs.find(function (x) { return x.id === id; });
      if (t) t.pinned = !t.pinned;
      save();
    },
    unreadNotifCount: function () {
      return state.notifications.filter(function (n) { return !n.read; }).length;
    },
    unreadMsgCount: function () {
      return state.messages.filter(function (m) { return !m.read; }).length;
    }
  };
})();
