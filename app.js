import {COURSES,resolveCourse,shareURL} from './courses.js';
const icons={headphones:'<path d="M4 13v-2a8 8 0 0 1 16 0v2M4 12h3v8H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 1-2Zm16 0h-3v8h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-1-2Z"/>',book:'<path d="M12 6v15M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z"/>',pen:'<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14l-1 7 1-1ZM11 21h10"/>',mic:'<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 11v2a7 7 0 0 0 14 0v-2M12 20v3M8 23h8"/>',wave:'<path d="M3 10v4M7 5v14M12 2v20M17 5v14M21 10v4"/>',spark:'<path d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6ZM20 2v4M18 4h4"/>'};
const $=s=>document.querySelector(s);
$('#course-grid').innerHTML=COURSES.map(c=>`<article class="course-card ${c.color}"><div class="course-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[c.icon]}</svg></div><div><span class="tag">${c.tag}</span><h3>${c.title}</h3></div><p>${c.description}</p><ul>${c.features.map(f=>`<li>${f}</li>`).join('')}</ul><div class="course-bottom"><a class="button" href="${c.url}">${c.action}</a><span>MIỄN PHÍ</span></div></article>`).join('');
function readLast(){try{return resolveCourse('#'+localStorage.getItem('ms-hien-last-room'));}catch{return null;}}
function updateResume(){const last=readLast(),a=$('#resume-link');a.hidden=!last;if(last){a.href=last.url;a.textContent='Học tiếp: '+last.short;}}
// Retain links shared before the apps were moved into this website.
function renderRoute(){const c=resolveCourse(location.hash);if(c)location.replace(c.url);}
window.addEventListener('hashchange',renderRoute);
let shareTimer;$('#copy-link').onclick=async()=>{const url=shareURL(location.href),feedback=$('#share-feedback');try{await navigator.clipboard.writeText(url);feedback.textContent='Đã sao chép link chung. Cô và các em có thể gửi cho nhau nhé!';}catch{const input=$('#copy-fallback');input.hidden=false;input.value=url;input.focus();input.select();feedback.textContent='Link chung đã hiện bên dưới để em sao chép.';}feedback.classList.add('show');clearTimeout(shareTimer);shareTimer=setTimeout(()=>feedback.classList.remove('show'),4000);};
updateResume();renderRoute();
