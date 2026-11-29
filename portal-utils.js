export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const $=(selector,root=document)=>root.querySelector(selector);
export function download(name,text,type='application/json'){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function speak(text,rate=.9,onend=()=>{}){if(!window.speechSynthesis){onend();return;}window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=rate;u.onend=onend;u.onerror=onend;window.speechSynthesis.speak(u);}
const cached=new Map();export function learningData(name){if(!cached.has(name))cached.set(name,fetch('/learning-data/'+name+'.json').then(r=>{if(!r.ok)throw Error('Chưa mở được học liệu. Em tải lại trang để thử nhé.');return r.json();}).catch(e=>{cached.delete(name);throw e;}));return cached.get(name);}
export const dateLabel=value=>new Intl.DateTimeFormat('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z'));
export const heading=(tag,title,description)=>`<div class="portal-heading"><span class="eyebrow">${esc(tag)}</span><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;
export const emptyState=message=>`<div class="portal-card empty-learning">${esc(message)}</div>`;
