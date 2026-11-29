const contractions={"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","i've":"i have","you've":"you have","we've":"we have","they've":"they have","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","don't":"do not","doesn't":"does not","didn't":"did not","can't":"can not","cannot":"can not","couldn't":"could not","won't":"will not","wouldn't":"would not","shouldn't":"should not","hasn't":"has not","haven't":"have not","hadn't":"had not","mustn't":"must not","it's":"it is","that's":"that is","there's":"there is","what's":"what is","let's":"let us","i'll":"i will","you'll":"you will","we'll":"we will","they'll":"they will","it'll":"it will"};
const units=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function numberWords(n){if(n<20)return units[n];if(n<100)return tens[Math.floor(n/10)]+(n%10?' '+units[n%10]:'');if(n<1000)return units[Math.floor(n/100)]+' hundred'+(n%100?' '+numberWords(n%100):'');if(n<1000000)return numberWords(Math.floor(n/1000))+' thousand'+(n%1000?' '+numberWords(n%1000):'');return String(n);}
const ordinals={one:'first',two:'second',three:'third',four:'fourth',five:'fifth',six:'sixth',seven:'seventh',eight:'eighth',nine:'ninth',ten:'tenth',eleven:'eleventh',twelve:'twelfth',twenty:'twentieth',thirty:'thirtieth',forty:'fortieth',fifty:'fiftieth',sixty:'sixtieth',seventy:'seventieth',eighty:'eightieth',ninety:'ninetieth'};
export const tokenize = text => {
 let t=String(text).normalize('NFKC').replace(/[’‘]/g,"'").toLowerCase().replace(/(?<=\d),(?=\d)/g,'');
 t=t.replace(/\b[a-z]+(?:'[a-z]+)?\b/g,w=>contractions[w]||w).replace(/\b(\d+)(st|nd|rd|th)?\b/g,(_,n,o)=>{let s=numberWords(Number(n));if(o)s=s.replace(/[a-z]+$/,w=>ordinals[w]||w+'th');return s;});
 t=t.replace(/\b(hundred|thousand) and (?=(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b)/g,'$1 ');
 return t.match(/[\p{L}\p{N}]+(?:'[\p{L}\p{N}]+)*/gu)||[];
};
export function compare(answer, expected) {
 const a=tokenize(answer), b=tokenize(expected);
 const d=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);
 let i=a.length,j=b.length;const diff=[];
 while(i||j){if(i&&j&&a[i-1]===b[j-1]){diff.unshift({type:'correct',text:b[--j]});i--;}else if(j&&(!i||d[i][j-1]>=d[i-1][j])){diff.unshift({type:'missing',text:b[--j]});}else{diff.unshift({type:'extra',text:a[--i]});}}
 const matched=d[a.length][b.length],score=Math.round(100*matched/Math.max(a.length,b.length,1));
 return {score,exact:a.length===b.length&&matched===b.length,matched,total:b.length,diff};
}
export function parseTranscript(text, filename='') {
 let rows;
 if(filename.toLowerCase().endsWith('.json')||text.trim().startsWith('['))rows=JSON.parse(text);
 else {
  const seconds=s=>{const p=s.replace(',','.').split(':').map(Number);return p[0]*3600+p[1]*60+p[2];};
  rows=text.replace(/\r/g,'').trim().split(/\n\s*\n/).map(block=>{
   const m=block.match(/(\d{2}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/);
   if(!m)throw new Error('SRT cần mốc thời gian và nội dung ở mỗi đoạn.');
   return {start:seconds(m[1]),end:seconds(m[2]),text:m[3].replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()};
  });
 }
 if(rows && !Array.isArray(rows) && Array.isArray(rows.sentences))rows=rows.sentences;
 if(!Array.isArray(rows)||!rows.length||rows.length>2000)throw new Error('Transcript cần từ 1 đến 2.000 câu.');
 return rows.map((r,i)=>{
  const start=Number(r.start),end=Number(r.end),text=String(r.text??'').trim();
  if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<=start||!text||text.length>3000)throw new Error(`Câu ${i+1}: kiểm tra nội dung, start và end.`);
  if(i&&start<Number(rows[i-1].start))throw new Error(`Câu ${i+1}: mốc thời gian cần tăng dần.`);
  return {start,end,text};
 });
}
export const formatTime = seconds => `${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
