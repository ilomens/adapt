/* mobile.js — на телефоне и планшете при открытии папки навыков страница сама
   прокручивается к ней (папки идут вертикально) */
(function () {
  var box = document.getElementById('folders');
  if (!box) return;
  // capture: чтобы сработало, даже если у вкладки стоит stopPropagation
  box.addEventListener('click', function () {
    if (box.clientWidth >= 1200) return;           // на компьютере папки горизонтальные
    setTimeout(function () {
      var f = box.querySelector('.fold.open');
      if (!f) return;
      var y = f.getBoundingClientRect().top + window.pageYOffset - 80;  // язычок + запас
      window.scrollTo({ top: y, behavior: 'smooth' });
    }, 60);
  }, true);
})();
