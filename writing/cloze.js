// Exact contextual gap practice. Scores describe this exercise, never an IELTS band.
export const clozeNormal=value=>String(value??'').normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[–—]/g,'-').trim().replace(/[.,;!?]+$/,'').replace(/\s+/g,' ');
const clozeEsc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function createCloze(text,candidates,max=3){
 const slots=[];
 for(const c of [...candidates].sort((a,b)=>b.target.length-a.target.length)){
  if(!c.target?.trim())continue;
  const literal=c.target.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const m=new RegExp(`(?<![\\p{L}\\p{N}])${literal}(?![\\p{L}\\p{N}])`,'iu').exec(text);
  if(!m||slots.some(s=>m.index<s.end&&m.index+m[0].length>s.start))continue;
  slots.push({start:m.index,end:m.index+m[0].length,answer:m[0],vi:c.vi||'',reason:c.reason||'',hint:c.hint||'',aliases:c.aliases||[]});
  if(slots.length>=max)break;
 }
 return {text,slots:slots.sort((a,b)=>a.start-b.start)};
}
export function gradeCloze(task,answers){return task.slots.map((s,i)=>({index:i,correct:[s.answer,...s.aliases].some(a=>clozeNormal(a)===clozeNormal(answers[i])),blank:!String(answers[i]||'').trim(),answer:s.answer,typed:String(answers[i]||'')}));}
export function clozeSentence(task,answers=[],reveal=false){let pos=0,out='';task.slots.forEach((s,i)=>{out+=clozeEsc(task.text.slice(pos,s.start))+(reveal?`<mark class="cloze-key">${clozeEsc(s.answer)}</mark>`:`<label class="cloze-gap"><span>${i+1}</span><input data-cloze-gap="${i}" aria-label="Điền từ ô ${i+1}" lang="en" value="${clozeEsc(answers[i]||'')}" autocomplete="off" spellcheck="false" maxlength="150"></label>`);pos=s.end;});return out+clozeEsc(task.text.slice(pos));}
export function clozeMarkup(task,answers=[]){
 if(!task.slots.length)return '<p>Chưa có chỗ trống được chuẩn bị cho câu này. Em vẫn có thể đối chiếu câu tham khảo.</p>';
 return `<div class="cloze-exercise"><p class="cloze-instruction">Đọc nghĩa và ngữ cảnh, điền cụm phù hợp rồi nói lại cả câu. Đáp án bên dưới theo đúng câu mẫu này.</p><div class="cloze-sentence" lang="en">${clozeSentence(task,answers)}</div><ol class="cloze-hints">${task.slots.map(s=>`<li>${clozeEsc(s.vi||'Khôi phục cụm trong câu mẫu.')} ${s.hint?`<small>${clozeEsc(s.hint)}</small>`:''}</li>`).join('')}</ol><div class="cloze-actions"><button type="button" data-cloze-check>Kiểm tra từng ô</button><button type="button" data-cloze-reveal>Hiện đáp án & lý do</button><button type="button" data-cloze-reset>Làm lại</button><button type="button" data-cloze-timer>Thử 15 giây</button><span data-cloze-clock role="status"></span></div><div data-cloze-feedback aria-live="polite"></div></div>`;
}
export function wireCloze(host,task,{initial=[],save=()=>{},speak=null}={}){
 let timer=null,deadline=0;
 const values=()=>[...host.querySelectorAll('[data-cloze-gap]')].map(e=>e.value);
 host.innerHTML=clozeMarkup(task,initial);if(!task.slots.length)return ()=>{};
 const stop=()=>{if(timer)clearInterval(timer);timer=null;};
 function feedback(reveal){stop();const answers=values(),results=gradeCloze(task,answers),score=results.filter(r=>r.correct).length;save(answers);host.querySelector('[data-cloze-clock]').textContent='';const out=host.querySelector('[data-cloze-feedback]');out.innerHTML=`<div class="cloze-feedback"><strong>${reveal?'Đáp án theo câu mẫu':`Đúng ${score}/${results.length} ô`}</strong><ol>${results.map((r,i)=>`<li><b>Ô ${i+1}: ${r.correct?'đúng':r.blank?'chưa điền':'cần sửa'}</b>${!r.correct&&!r.blank?` · Em điền: <del>${clozeEsc(r.typed)}</del>`:''}<p>Đáp án: <mark class="cloze-key">${clozeEsc(r.answer)}</mark></p><p>${clozeEsc(task.slots[i].reason||'Cụm được khôi phục từ câu tham khảo; đọc lại toàn câu để kiểm tra cách kết hợp từ và ý nghĩa.')}</p></li>`).join('')}</ol><p class="cloze-complete" lang="en">${clozeSentence(task,[],true)}</p>${speak?'<button type="button" data-cloze-speak>Nghe cả câu mẫu</button>':''}<p class="cloze-small">Bài nhỏ kiểm tra các cụm trong mẫu. Những cách diễn đạt khác có thể hợp ý nhưng cần được xem riêng; kết quả không phải điểm band.</p></div>`;out.querySelector('[data-cloze-speak]')?.addEventListener('click',()=>speak(task.text));host.querySelectorAll('[data-cloze-gap]').forEach((e,i)=>e.setAttribute('aria-invalid',String(!results[i].correct)));}
 host.addEventListener('input',e=>{if(e.target.matches('[data-cloze-gap]')){save(values());host.querySelector('[data-cloze-feedback]').textContent='';e.target.removeAttribute('aria-invalid');}});
 host.querySelector('[data-cloze-check]').onclick=()=>feedback(false);
 host.querySelector('[data-cloze-reveal]').onclick=()=>feedback(true);
 host.querySelector('[data-cloze-reset]').onclick=()=>{stop();host.querySelectorAll('[data-cloze-gap]').forEach(e=>{e.value='';e.removeAttribute('aria-invalid');});save([]);host.querySelector('[data-cloze-feedback]').textContent='';host.querySelector('[data-cloze-clock]').textContent='';host.querySelector('[data-cloze-gap]')?.focus();};
 host.querySelector('[data-cloze-timer]').onclick=()=>{stop();deadline=Date.now()+15000;host.querySelector('[data-cloze-gap]')?.focus();const tick=()=>{if(!host.isConnected){stop();return;}const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));host.querySelector('[data-cloze-clock]').textContent=left?`${left} giây`:'Hết lượt phản xạ. Em có thể kiểm tra hoặc thử lại.';if(!left)stop();};tick();timer=setInterval(tick,200);};
 return stop;
}
