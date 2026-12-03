// Shows Arabic or English: ?lang= in the link, else the saved choice, else the phone's language.
(function () {
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = q || saved || ((navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
  if (lang !== 'ar') lang = 'en';
  function apply(l) {
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    var b = document.getElementById('lang');
    if (b) b.textContent = l === 'ar' ? 'English' : 'العربية';
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.lang);
    var b = document.getElementById('lang');
    if (b) b.addEventListener('click', function () {
      var l = document.documentElement.lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('lang', l); } catch (e) {}
      apply(l);
    });
  });
})();
