import {AVATAR_IDS} from './hita-core.js';
const DAY=86400000;
export const SKILLS={reading:'Reading',listening:'Listening',writing:'Writing',speaking:'Speaking',vocabulary:'Từ vựng'};
export const todayKey=(now=new Date())=>`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
export function parseDay(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(value)))throw Error('Ngày chưa đúng định dạng.');const [y,m,d]=value.split('-').map(Number),n=Date.UTC(y,m-1,d);if(new Date(n).toISOString().slice(0,10)!==value)throw Error('Ngày không tồn tại.');return n;}
export const addDays=(date,n)=>new Date(parseDay(date)+n*DAY).toISOString().slice(0,10);
export function minutesFromTime(value){if(!/^\d{2}:\d{2}$/.test(value))throw Error('Giờ học chưa hợp lệ.');const [h,m]=value.split(':').map(Number);if(h>23||m>59)throw Error('Giờ học chưa hợp lệ.');return h*60+m;}
export const timeFromMinutes=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
export function validateProfile(raw,today=todayKey()){
 const p={name:String(raw.name||'').trim().slice(0,60),avatar:AVATAR_IDS.includes(raw.avatar)?raw.avatar:'hita',style:['structured','flexible','together'].includes(raw.style)?raw.style:'flexible',energy:['morning','afternoon','evening','custom'].includes(raw.energy)?raw.energy:'evening',time:raw.time||'19:30',minutes:Number(raw.minutes),days:[...new Set((raw.days||[]).map(Number))].sort(),priority:raw.priority||'balanced',goal:Number(raw.goal)||7,weeks:Number(raw.weeks)||8,start:raw.start||today,exam:raw.exam||'',course:String(raw.course||'Lộ trình IELTS cùng MS HIEN').slice(0,100)};
 if(![10,20,30,40,60,90].includes(p.minutes))throw Error('Chọn thời gian rảnh từ 10 đến 90 phút.');
 if(!p.days.length||p.days.some(d=>!Number.isInteger(d)||d<0||d>6))throw Error('Em chọn ít nhất một ngày có thể học nhé.');
 if(!['balanced','reading','listening','writing','speaking'].includes(p.priority))throw Error('Kỹ năng ưu tiên chưa hợp lệ.');
 if(![4,6,8,12,16].includes(p.weeks))throw Error('Chọn khóa 4, 6, 8, 12 hoặc 16 tuần.');
 if(p.goal<4||p.goal>9)throw Error('Mục tiêu band cần nằm trong khoảng 4–9.');
 parseDay(today);parseDay(p.start);if(p.start<today)throw Error('Chọn ngày bắt đầu từ hôm nay trở đi.');
 if(p.exam){parseDay(p.exam);if(p.exam<today||p.exam<p.start)throw Error('Ngày thi cần từ ngày bắt đầu trở đi.');}
 if(minutesFromTime(p.time)+p.minutes>1440)throw Error('Buổi học kéo qua nửa đêm. Em chọn giờ sớm hơn hoặc giảm thời lượng nhé.');
 return p;
}
const foundation=[['reading','Đọc lướt, quét và kiểm tra bằng chứng','/reading/#skills/reading-gears'],['listening','Nghe và viết từng câu trong một Part','/listening/'],['writing','Viết một câu có ý rõ','/writing/#learn'],['speaking','Điền cụm trọng điểm rồi nói lại','/speaking/#reflex']];
const practice=[['reading','Luyện một nhóm câu và đối chiếu bằng chứng','/reading/#practice/c20-t1-p2'],['listening','Nghe lại câu khó, tự gõ trước đáp án','/listening/'],['writing','Luyện một câu Task 2 và sửa một điểm','/writing/#learn'],['speaking','Trả lời một câu, ghi âm và nghe lại','/speaking/#topics']];
export function generatePlan(profile,{from=profile.start,days=14}={}){
 const start=parseDay(profile.start),end=Math.min(start+(profile.weeks*7-1)*DAY,profile.exam?parseDay(profile.exam):Infinity),first=Math.max(parseDay(from),start),sessions=[];let serial=Math.floor((first-start)/DAY);
 for(let t=first;t<=end&&t<first+days*DAY;t+=DAY,serial++){
  const date=new Date(t).toISOString().slice(0,10),weekday=new Date(t).getUTCDay();if(!profile.days.includes(weekday)||date===profile.exam)continue;
  const week=Math.floor((t-start)/DAY/7)+1,remaining=profile.exam?Math.round((parseDay(profile.exam)-t)/DAY):null;
  const phase=remaining!==null&&remaining<=7?'review':week<=Math.max(1,Math.ceil(profile.weeks*.3))?'foundation':week>=Math.ceil(profile.weeks*.8)?'review':'practice';
  const rest=profile.minutes>=40?5:0,work=profile.minutes-rest;
  const splits=profile.style==='flexible'&&work>25?[Math.ceil(work*.6),Math.floor(work*.4)]:work<=15?[work]:work<=25?[Math.ceil(work*.6),Math.floor(work*.4)]:[Math.floor(work*.45),Math.floor(work*.3),work-Math.floor(work*.45)-Math.floor(work*.3)];
  let order=[0,1,2,3].map((_,i)=>(serial+i)%4);
  if(profile.priority!=='balanced'){const ix=foundation.findIndex(row=>row[0]===profile.priority);order=[ix,...order.filter(n=>n!==ix)];}
  const bank=phase==='foundation'?foundation:practice;let at=minutesFromTime(profile.time);
  const tasks=splits.map((duration,i)=>{const entry=i===splits.length-1&&splits.length>2?['vocabulary','Truy xuất 5 từ từ bài Reading đã học','/#vocabulary']:bank[order[i%4]];const task={id:`${date}-${entry[0]}-${duration}-${profile.time}-${phase}-${profile.style}`,date,skill:entry[0],title:(profile.style==='together'&&entry[0]==='speaking'?'Luyện cùng bạn nếu thuận tiện: ':'')+(phase==='review'&&i===0?'Ôn lỗi đã ghi: '+entry[1].toLowerCase():entry[1]),url:entry[2],minutes:duration,start:timeFromMinutes(at),end:timeFromMinutes(at+duration),week,phase};at+=duration;if(rest&&i===0)at+=rest;return task;});
  sessions.push({date,week,phase,remaining,rest,minutes:profile.minutes,tasks});
 }
 return sessions;
}
export function calendarICS(sessions,manual=[],name='MS HIEN · Kế hoạch học'){
 const clean=s=>String(s).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
 const events=[...sessions.flatMap(s=>s.tasks),...manual];
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MS HIEN//Lifelong Learning//VI','CALSCALE:GREGORIAN',...events.flatMap(e=>['BEGIN:VEVENT',`UID:${e.id}@ms-hien-learning`,`DTSTAMP:${todayKey().replaceAll('-','')}T000000Z`,`DTSTART;TZID=Asia/Bangkok:${e.date.replaceAll('-','')}T${e.start.replace(':','')}00`,`DTEND;TZID=Asia/Bangkok:${e.date.replaceAll('-','')}T${e.end.replace(':','')}00`,`SUMMARY:${clean(e.title)}`,`DESCRIPTION:${clean(name+' · '+(e.url||''))}`,'END:VEVENT']),'END:VCALENDAR'].join('\r\n');
}
export function validatePortalBackup(raw){
 if(!raw||raw.version!==1||raw.site!=='MS HIEN Learning Home')throw Error('Chọn đúng file sao lưu của trang chủ MS HIEN.');
 if(!raw.done||typeof raw.done!=='object'||Array.isArray(raw.done)||Object.keys(raw.done).length>10000)throw Error('Tiến độ trong file chưa hợp lệ.');
 if(raw.profile)raw.profile=validateProfile(raw.profile,raw.profile.start);
 const plain=x=>x&&typeof x==='object'&&!Array.isArray(x),safeKeys=x=>Object.keys(x).every(k=>!['__proto__','constructor','prototype'].includes(k));
 for(const field of ['done','journal','typing','cards'])if(raw[field]!==undefined&&(!plain(raw[field])||!safeKeys(raw[field])))throw Error('File có mục dữ liệu chưa hợp lệ.');
 if(Object.values(raw.done).some(v=>typeof v!=='boolean'))throw Error('Tiến độ trong file chưa hợp lệ.');
 if(raw.manual!==undefined&&(!Array.isArray(raw.manual)||raw.manual.length>1000))throw Error('Danh sách buổi học chưa hợp lệ.');
 for(const m of raw.manual||[]){if(!plain(m)||typeof m.id!=='string'||typeof m.title!=='string'||m.title.length>120||!SKILLS[m.skill])throw Error('Buổi học trong file chưa hợp lệ.');parseDay(m.date);if(minutesFromTime(m.end)-minutesFromTime(m.start)!==m.minutes||m.minutes<5||m.minutes>180)throw Error('Thời lượng trong file chưa hợp lệ.');m.url=({reading:'/reading/',listening:'/listening/',writing:'/writing/',speaking:'/speaking/',vocabulary:'/#vocabulary'})[m.skill];m.manual=true;}
 for(const journal of Object.values(raw.journal||{}))if(!plain(journal)||!safeKeys(journal)||Object.values(journal).some(v=>typeof v!=='string'||v.length>5000))throw Error('Nhật ký trong file chưa hợp lệ.');
 for(const draft of Object.values(raw.typing||{}))if(!(typeof draft==='string'&&draft.length<=12000)&&!(Array.isArray(draft)&&draft.length<=10&&draft.every(v=>typeof v==='string'&&v.length<=150)))throw Error('Bài gõ trong file chưa hợp lệ.');
 for(const card of Object.values(raw.cards||{}))if(!plain(card)||!Number.isFinite(card.due)||!Number.isInteger(card.count)||card.count<0)throw Error('Lượt ôn từ trong file chưa hợp lệ.');
 if(raw.examWriting){const e=raw.examWriting;if(typeof e.one!=='string'||typeof e.two!=='string'||!Array.isArray(e.answers)||e.answers.length!==2||e.answers.some(a=>typeof a!=='string'||a.length>20000)||!(e.deadline===null||Number.isFinite(e.deadline))||typeof e.submitted!=='boolean')throw Error('Bài Writing trong file chưa hợp lệ.');}
 if(raw.examListening){const e=raw.examListening;if(!Number.isInteger(e.part)||e.part<0||e.part>3||typeof e.submitted!=='boolean'||!plain(e.answers)||!safeKeys(e.answers)||Object.values(e.answers).some(a=>!(typeof a==='string'&&a.length<=100)&&!(Array.isArray(a)&&a.length<=2&&a.every(x=>typeof x==='string'&&/^[A-E]$/.test(x)))))throw Error('Bài Listening trong file chưa hợp lệ.');}
 return raw;
}
