import {COURSES} from './courses.js';
const PORTAL_LINKS=[{url:'/#plan',short:'Kế hoạch'},{url:'/#mindset',short:'Mindset'},{url:'/#vocabulary',short:'Ôn từ'},{url:'/#typing',short:'Gõ Writing'},{url:'/#exam',short:'Phòng thi'}];
export function currentRoom(path,hash){if(path.startsWith('/speaking/'))return hash==='#podcasts'?'podcast':hash==='#sources'?'sources':'speaking';return COURSES.find(c=>new URL(c.url,'https://learning.example').pathname===path)?.id||null;}
class Campus extends HTMLElement{
 connectedCallback(){
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>
   :host{position:fixed;inset:0 0 auto;height:64px;z-index:10000;font:14px 'Be Vietnam Pro',system-ui,sans-serif;color:#173b56}
   *{box-sizing:border-box}header{height:64px;background:#fff;border-bottom:1px solid #dce5ed;display:flex;align-items:center;gap:24px;padding:0 24px;box-shadow:0 2px 12px #173b5608}
   a{color:inherit;text-decoration:none}.brand{display:flex;align-items:center;gap:10px;white-space:nowrap}.brand img{height:38px;width:38px;object-fit:cover;object-position:43% 25%;border-radius:50%}.brand b{display:block;letter-spacing:1px;font-size:15px}.brand small{font-size:11px;color:#64748b}
   nav{display:flex;align-items:center;gap:5px;margin-left:auto}nav a{padding:9px 11px;border-radius:9px;font-weight:600}nav a:hover{background:#f0f5fa}nav a[aria-current=page]{background:#e8f1ff;color:#185ab3}select{display:none;max-width:185px;padding:10px 26px 10px 12px;border:1px solid #d5e0ea;border-radius:10px;background:#f5f8fc;color:#173b56;font:inherit;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' stroke='%23173b56' stroke-width='2'%3E%3Cpath d='m3 5 4 4 4-4'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 9px center}a:focus-visible,select:focus-visible{outline:3px solid #85b6ff;outline-offset:3px}
   @media(max-width:1500px){header{padding:0 14px;gap:12px}nav{display:none}select{display:block;margin-left:auto}}@media(max-width:370px){.brand small{display:none}.brand img{width:30px;height:30px}select{max-width:155px;font-size:13px}}
   header{background:#0c263f;border-bottom:1px solid #bda16c;color:#eaf0f6;box-shadow:0 3px 14px #06172a22}.brand small{color:#d8bd89}.brand img{border:1px solid #d8bd89}nav a:hover{background:#ffffff12}nav a[aria-current=page]{background:#ffffff14;color:#f1d9ab}select{background-color:#eaf0f5;border-color:#6d8498}</style><header><a class="brand" href="/" aria-label="MS HIEN · Về trang chủ"><img src="/ms-hien-portrait.jpg" alt=""><span><b>MS HIEN</b><small>HITA LEARNING · Miễn phí</small></span></a><nav aria-label="Chuyển kỹ năng">${COURSES.map(c=>`<a href="${c.url}" data-room="${c.id}">${c.id==='sources'?'Kho nguồn':c.short}</a>`).join('')}${PORTAL_LINKS.map(c=>`<a href="${c.url}">${c.short}</a>`).join('')}</nav><select aria-label="Chọn phòng học"><option value="/">Trang chủ</option>${COURSES.map(c=>`<option value="${c.url}">${c.short}</option>`).join('')}${PORTAL_LINKS.map(c=>`<option value="${c.url}">${c.short}</option>`).join('')}</select></header>`;
  const update=()=>{const id=currentRoom(location.pathname,location.hash);root.querySelectorAll('[data-room]').forEach(a=>{if(a.dataset.room===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});root.querySelector('select').value=COURSES.find(c=>c.id===id)?.url||'/';try{if(id)localStorage.setItem('ms-hien-last-room',id);}catch{}};
  root.querySelector('select').addEventListener('change',e=>location.assign(e.target.value));
  window.addEventListener('hashchange',update);update();
 }
}
if(typeof customElements!=='undefined')customElements.define('ms-hien-campus',Campus);
