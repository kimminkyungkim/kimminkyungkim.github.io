// ===== 점선: 일정한 간격, 스크롤하면 흘러감 =====
(function () {
  var GAP = 32;      // 점 사이 간격(px)
  var SPEED = 0.4;   // 스크롤할 때 움직이는 정도

  var box = document.querySelector('.dots');
  if (!box) return;
  var dots = [];
  var offset = 0, target = 0;

  function build() {
    box.innerHTML = '';
    dots = [];
    var n = Math.ceil(window.innerHeight / GAP) + 2;
    for (var i = 0; i < n; i++) {
      var d = document.createElement('span');
      d.className = 'dot';
      box.appendChild(d);
      dots.push(d);
    }
  }

  function draw() {
    var total = dots.length * GAP;
    for (var i = 0; i < dots.length; i++) {
      var y = (((i * GAP + offset) % total) + total) % total - GAP;
      dots[i].style.transform = 'translateY(' + y + 'px)';
    }
  }

  function loop() {
    offset += (target - offset) * 0.12;
    draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener('wheel', function (e) { target += e.deltaY * SPEED; }, { passive: true });

  var touchY = null;
  window.addEventListener('touchstart', function (e) { touchY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    var y = e.touches[0].clientY;
    target += (touchY - y) * SPEED;
    touchY = y;
  }, { passive: true });

  window.addEventListener('resize', build);
  build();
  loop();
})();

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
