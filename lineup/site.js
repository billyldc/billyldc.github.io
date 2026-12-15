const root = document.documentElement;
const englishTitle = document.title;
const metadata = Array.from(document.querySelectorAll('meta[data-zh]'), tag => [tag, tag.content]);
function updateMetadata() {
  const zh = root.lang === 'zh-CN';
  document.title = zh ? '一封改期邮件，如何唤醒 Lineup · 后端架构' : englishTitle;
  for (const [tag, english] of metadata) tag.content = zh ? tag.dataset.zh : english;
}
updateMetadata();
document.querySelector('#language').addEventListener('click', () => {
  root.lang = root.lang === 'en' ? 'zh-CN' : 'en';
  try { localStorage.setItem('site.lang', root.lang.slice(0, 2)) } catch {}
  updateMetadata();
});
const videos = [...document.querySelectorAll('.demo video')];
for (const video of videos) {
  const section = video.closest('section');
  const chapters = [...section.querySelectorAll('.chapters button')];
  const link = document.querySelector('.watch[href="#' + section.id + '"]');
  const story = section.querySelector('.story');

  function highlight(time) {
    const current = chapters.filter(b => +b.dataset.time <= time).pop();
    chapters.forEach((button, index) => {
      if (button === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      if (video.hidden) story.children[index].classList.toggle('current', button === current);
    });
  }
  function showStory() {
    video.hidden = true;
    section.querySelector('details').hidden = true;
    section.querySelector('[download]').hidden = true;
    section.querySelector('.unavailable').hidden = false;
    link.querySelector('svg').remove();
    video.after(story);
    highlight(video.currentTime);
  }
  function playAt(time) {
    if (video.hidden) {
      highlight(time);
      story.querySelector('.current').scrollIntoView({block:'center'});
      return;
    }
    video.currentTime = time;
    video.play().catch(() => video.focus({preventScroll:true}));
    video.scrollIntoView({block:'center'});
  }
  video.addEventListener('play', () => {
    for (const other of videos) if (other !== video) other.pause();
  });
  video.addEventListener('timeupdate', () => highlight(video.currentTime));
  highlight(video.currentTime);
  if (story) {
    if (video.error) showStory();
    else video.addEventListener('error', showStory, {once:true});
  }
  chapters.forEach(button => button.addEventListener('click', () => playAt(+button.dataset.time)));
  link.addEventListener('click', event => {
    event.preventDefault();
    playAt(0);
  });
}
