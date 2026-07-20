
ScrollReveal().reveal('.animate', {
  distance: '0px',
  origin: 'bottom',
  opacity: 0,
  duration: 0, // 禁用 ScrollReveal 的动画系统，改用 CSS
  reset: true,
  cleanup: true,
  viewOffset: { top: -window.innerHeight / 10, bottom: window.innerHeight / 10},
  beforeReveal: el => el.classList.add('reveal-active'),
  beforeReset: el => el.classList.remove('reveal-active'),
});
  


ScrollReveal().reveal('.line-move', {
duration: 0,
reset: true,
cleanup: true,
opacity: 1,
interval: 200, // 每个 span 依次触发
viewOffset: { top: 0, bottom: window.innerHeight / 10 },
beforeReveal(el) {
el.classList.add('underline-active');
},
beforeReset(el) {
el.classList.remove('underline-active');
}
});


