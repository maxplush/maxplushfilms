// One entry per day that's been posted. Add the next day here and it fills in
// on the calendar; every day without an entry shows as "Coming soon".
//
//   day     1–30
//   video   path to the clip, e.g. 'https://media.maxplushfilms.com/videos/30/day-01.mp4'
//   poster  optional still for the tile, e.g. 'videos/30/day-01.jpg'
//           (without one, the tile shows the video's first frame)
//   title   optional short caption
const DAYS = [
  { day: 1, video: 'https://media.maxplushfilms.com/videos/30/day-01.mp4', poster: 'videos/30/day-01.jpg' },
  { day: 2, video: 'https://media.maxplushfilms.com/videos/30/day-02.mp4', poster: 'videos/30/day-02.jpg' },
  { day: 3, video: 'https://media.maxplushfilms.com/videos/30/day-03.mp4', poster: 'videos/30/day-03.jpg' },
  { day: 4, video: 'https://media.maxplushfilms.com/videos/30/day-04.mp4', poster: 'videos/30/day-04.jpg' },
  { day: 5, video: 'https://media.maxplushfilms.com/videos/30/day-05.mp4', poster: 'videos/30/day-05.jpg' },
  { day: 6, video: 'https://media.maxplushfilms.com/videos/30/day-06.mp4', poster: 'videos/30/day-06.jpg' },
  { day: 7, video: 'https://media.maxplushfilms.com/videos/30/day-07.mp4', poster: 'videos/30/day-07.jpg' },
  { day: 8, video: 'https://media.maxplushfilms.com/videos/30/day-08.mp4', poster: 'videos/30/day-08.jpg' },
  { day: 9, video: 'https://media.maxplushfilms.com/videos/30/day-09.mp4', poster: 'videos/30/day-09.jpg' },
  { day: 10, video: 'https://media.maxplushfilms.com/videos/soleil.mp4', poster: 'videos/30/day-10.jpg' },
  { day: 11, video: 'https://media.maxplushfilms.com/videos/30/day-11.mp4?v=1', poster: 'videos/30/day-11.jpg' },
  { day: 12, video: 'https://media.maxplushfilms.com/videos/30/day-12.mp4?v=2', poster: 'videos/30/day-12.jpg' },
  { day: 13, video: 'https://media.maxplushfilms.com/videos/30/day-13.mp4', poster: 'videos/30/day-13.jpg' },
  { day: 14, video: 'https://media.maxplushfilms.com/videos/30/day-14.mp4', poster: 'videos/30/day-14.jpg' },
  { day: 15, video: 'https://media.maxplushfilms.com/videos/30/day-15.mp4', poster: 'videos/30/day-15.jpg' },
  { day: 16, video: 'https://media.maxplushfilms.com/videos/30/day-16.mp4', poster: 'videos/30/day-16.jpg' },
  { day: 17, video: 'https://media.maxplushfilms.com/videos/30/day-17.mp4', poster: 'videos/30/day-17.jpg' },
  { day: 18, video: 'https://media.maxplushfilms.com/videos/30/day-18.mp4', poster: 'videos/30/day-18.jpg' },
  { day: 19, video: 'https://media.maxplushfilms.com/videos/30/day-19.mp4', poster: 'videos/30/day-19.jpg' },
  { day: 20, video: 'https://media.maxplushfilms.com/videos/30/day-20.mp4', poster: 'videos/30/day-20.jpg' },
  { day: 21, video: 'https://media.maxplushfilms.com/videos/30/day-21.mp4', poster: 'videos/30/day-21.jpg' },
  { day: 22, video: 'https://media.maxplushfilms.com/videos/30/day-22.mp4', poster: 'videos/30/day-22.jpg' },
  { day: 23, video: 'https://media.maxplushfilms.com/videos/30/day-23.mp4', poster: 'videos/30/day-23.jpg' },
  { day: 24, video: 'https://media.maxplushfilms.com/videos/30/day-24.mp4', poster: 'videos/30/day-24.jpg' },
];

(() => {
  const calendar = document.getElementById('calendar');
  const count = document.getElementById('posted-count');
  const byDay = new Map(DAYS.map((d) => [d.day, d]));

  for (let day = 1; day <= 30; day++) {
    const entry = byDay.get(day);
    const num = String(day).padStart(2, '0');
    let tile;

    if (entry) {
      tile = document.createElement('a');
      tile.className = 'day filled';
      tile.href = entry.video;
      tile.dataset.lightbox = '';
      tile.dataset.video = entry.video;
      if (entry.poster) {
        tile.dataset.poster = entry.poster;
        const img = document.createElement('img');
        img.src = entry.poster;
        img.alt = entry.title ? `Day ${day}: ${entry.title}` : `Day ${day}`;
        img.loading = 'lazy';
        tile.append(img);
      } else {
        const preview = document.createElement('video');
        preview.src = `${entry.video}#t=0.5`;
        preview.muted = true;
        preview.playsInline = true;
        preview.preload = 'metadata';
        preview.setAttribute('aria-label', `Day ${day}`);
        tile.append(preview);
      }
    } else {
      tile = document.createElement('div');
      tile.className = 'day empty';
    }

    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.innerHTML = `<span>Day ${num}</span><span></span>`;
    tag.lastChild.textContent = entry ? entry.title || '' : 'Coming soon';
    tile.append(tag);
    calendar.append(tile);
  }

  count.textContent = `${byDay.size} of 30 posted`;
})();
