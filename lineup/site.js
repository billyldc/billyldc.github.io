const root = document.documentElement;
function updateTitle() {
  document.title = root.lang === 'en'
    ? 'Lineup — A personal operating system for working with AI'
    : 'Lineup — 个人智能操作系统';
}
updateTitle();
document.querySelector('#language').addEventListener('click', () => {
  root.lang = root.lang === 'en' ? 'zh-CN' : 'en';
  try { localStorage.setItem('site.lang', root.lang.slice(0, 2)) } catch {}
  updateTitle();
});
const videos = [...document.querySelectorAll('.demo video')];
for (const video of videos) {
  const section = video.closest('section');
  const chapters = [...section.querySelectorAll('.chapters button')];
  const link = document.querySelector('.watch[href="#' + section.id + '"]');

  function highlight() {
    const current = chapters.filter(b => +b.dataset.time <= video.currentTime).pop();
    for (const button of chapters) {
      if (button === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
  }
  function playAt(time) {
    video.currentTime = time;
    video.play().catch(() => video.focus({preventScroll:true}));
    video.scrollIntoView({block:'center'});
  }
  video.addEventListener('play', () => {
    for (const other of videos) if (other !== video) other.pause();
  });
  video.addEventListener('timeupdate', highlight);
  highlight();
  chapters.forEach(button => button.addEventListener('click', () => playAt(+button.dataset.time)));
  link.addEventListener('click', event => {
    event.preventDefault();
    playAt(0);
  });
}
