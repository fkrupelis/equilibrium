// Google Ads: conta um clique em qualquer link do WhatsApp (conversão já criada na conta)
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
  a.addEventListener('click', function () {
    gtag('event', 'conversion', { send_to: 'AW-18457531016/imgRCKCHl9IdEIilnuFE' });
  });
});
// Google Ads: conta cliques nos links do Airbnb.
// Cole aqui o código da conversão "Clique Airbnb" (formato AW-18457531016/xxxxxxxx). Vazio = não conta.
var AIRBNB_CONVERSAO = '';
document.querySelectorAll('a[href*="airbnb.com"]').forEach(function (a) {
  a.addEventListener('click', function () {
    if (AIRBNB_CONVERSAO) gtag('event', 'conversion', { send_to: AIRBNB_CONVERSAO });
  });
});
var menu = document.querySelector('.menu'), nav = document.getElementById('nav');
menu.addEventListener('click', function () {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
// Submenu de preços: abre e fecha no clique
var sub = nav.querySelector('.sub button');
sub.addEventListener('click', function () {
  sub.setAttribute('aria-expanded', sub.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', function (e) {
  if (!sub.contains(e.target)) sub.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') sub.setAttribute('aria-expanded', 'false');
});
nav.addEventListener('click', function (e) {
  if (sub.contains(e.target)) return;
  nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
});
