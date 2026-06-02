(function () {
  try {
    var stored = localStorage.getItem('theme')
    var theme = stored || 'system'
    var root = document.documentElement
    var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    root.setAttribute('data-theme', isDark ? 'dark' : 'light')
  } catch {}
})()
