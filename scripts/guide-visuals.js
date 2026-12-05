const photos = require('../data/guide-photography.json');

module.exports = function guideVisual(kind) {
  const photo = photos[kind];
  if (photo) {
    return '<img src="/images/' + photo.file + '" srcset="/images/' + photo.smallFile + ' ' + photo.smallWidth + 'w, /images/' + photo.file + ' ' + photo.width + 'w" sizes="(max-width: 760px) 88vw, (max-width: 1100px) 29vw, 410px" alt="' + photo.alt + '" width="' + photo.width + '" height="' + photo.height + '" loading="lazy" decoding="async">';
  }

  // The overview illustration is used separately in the homepage introduction.
  const shell = body => `<svg viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;
  return shell(`<circle cx="264" cy="80" r="52" fill="#E5EFFD" stroke="#B4C8E9"/><ellipse cx="264" cy="80" rx="23" ry="52" stroke="#8BAAD7"/><path d="M212 80h104M219 57h90M219 103h90" stroke="#8BAAD7"/><rect x="69" y="36" width="134" height="40" rx="7" fill="white" stroke="#B4C8E9"/><rect x="69" y="86" width="134" height="40" rx="7" fill="white" stroke="#B4C8E9"/><circle cx="87" cy="56" r="4" fill="#54AAA0"/><circle cx="87" cy="106" r="4" fill="#54AAA0"/><path d="M103 56h60M103 106h60" stroke="#8CA9D5" stroke-width="4" stroke-linecap="round"/><path d="M204 55h23M204 105h23" stroke="#8CA9D5" stroke-width="2"/><rect x="280" y="107" width="42" height="34" rx="7" fill="#2858C4"/><path d="m291 123 7 7 13-15" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
};
