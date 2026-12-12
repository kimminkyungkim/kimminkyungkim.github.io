// ===== min kim: 호버할 때마다 랜덤 색 =====
(function () {
  var colors = ['rgb(0, 255, 0)', 'rgb(0, 255, 255)', 'rgb(255, 0, 255)'];
  var name = document.querySelector('.name');
  if (!name) return;
  var last = -1;
  name.addEventListener('mouseenter', function () {
    var n;
    do { n = Math.floor(Math.random() * colors.length); } while (n === last);
    last = n;
    name.style.color = colors[n];
  });
  name.addEventListener('mouseleave', function () { name.style.color = ''; });
})();

// ===== 아직 페이지 없는 메뉴(#)는 클릭하면 색 유지 =====
document.querySelectorAll('nav a[href="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelectorAll('nav a').forEach(function (l) { l.classList.remove('on'); });
    link.classList.add('on');
  });
});
