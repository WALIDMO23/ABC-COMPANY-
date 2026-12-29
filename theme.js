/* ABC Company Portal - Theme & Mode Manager (8 Complete Themes) */
window.ABC_THEME = (function () {
  var THEMES = {
    light: [
      { id: 'light', name: 'ABC Burgundy Light', tag: 'أساسي', swatches: ['#722F37', '#6B3439', '#F3EFEF'] },
      { id: 'citron', name: 'Citron', tag: '', swatches: ['#262A2F', '#DDE23A', '#F4F3EC'] },
      { id: 'matcha', name: 'Matcha', tag: '', swatches: ['#4B2A57', '#C5D84F', '#F0F3E4'] },
      { id: 'cream-teal', name: 'Cream Teal', tag: '', swatches: ['#0E5B5E', '#9FD8CF', '#F1E8DF'] },
      { id: 'azure', name: 'Azure', tag: '', swatches: ['#0B3A75', '#8FC0F5', '#EEF4FC'] }
    ],
    dark: [
      { id: 'dark', name: 'ABC Burgundy Dark', tag: 'أساسي', swatches: ['#722F37', '#5E3C3E', '#454545'] },
      { id: 'slate-night', name: 'Slate Night', tag: '', swatches: ['#282830', '#31343F', '#7FA3EE'] },
      { id: 'neoflow', name: 'NeoFlow', tag: '', swatches: ['#17202C', '#212C3B', '#FB8B3A'] }
    ]
  };

  function getMode() {
    try { return localStorage.getItem('abc.mode') === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; }
  }

  function getTheme(mode) {
    mode = mode || getMode();
    try {
      var k = mode === 'dark' ? 'abc.theme.dark' : 'abc.theme.light';
      var saved = localStorage.getItem(k);
      if (saved && THEMES[mode].some(function (t) { return t.id === saved; })) return saved;
    } catch (e) {}
    return mode === 'dark' ? 'dark' : 'light';
  }

  function apply(mode, themeId) {
    mode = mode === 'light' ? 'light' : 'dark';
    var valid = THEMES[mode].some(function (t) { return t.id === themeId; });
    var th = valid ? themeId : (mode === 'dark' ? 'dark' : 'light');
    try {
      localStorage.setItem('abc.mode', mode);
      localStorage.setItem(mode === 'dark' ? 'abc.theme.dark' : 'abc.theme.light', th);
    } catch (e) {}
    var root = document.documentElement;
    root.setAttribute('data-mode', mode);
    root.setAttribute('data-theme', th);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', mode === 'dark' ? '#454545' : '#722F37');
    }
    return { mode: mode, theme: th };
  }

  return {
    list: THEMES,
    getMode: getMode,
    getTheme: getTheme,
    apply: apply,
    setMode: function (mode) { return apply(mode, getTheme(mode)); },
    setTheme: function (themeId) { return apply(getMode(), themeId); }
  };
})();
