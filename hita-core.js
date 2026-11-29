import {EXTRA_AVATARS} from './avatar-library.js';
export const AVATARS=[
 {id:'hita',name:'Hita · Hiền Tài',group:'Linh thú',index:0,meaning:'Tử tế với mình, bền bỉ rèn tài.'},
 {id:'hita-explorer',name:'Hita khám phá',group:'Linh thú',index:1,meaning:'Một câu hỏi mới, một chân trời mới.'},
 {id:'owl',name:'Cú thông thái',group:'Linh thú',index:2,meaning:'Đọc kỹ, nghĩ sâu, tìm bằng chứng.'},
 {id:'fox',name:'Cáo dẫn đường',group:'Linh thú',index:3,meaning:'Thử một cách khác khi gặp câu khó.'},
 {id:'raccoon',name:'Gấu mèo kỹ sư',group:'Linh thú',index:4,meaning:'Sửa từng chi tiết để tiến bộ.'},
 {id:'cat',name:'Mèo ham đọc',group:'Linh thú',index:5,meaning:'Tò mò với từng câu chuyện.'},
 {id:'panda',name:'Gấu trúc điềm tĩnh',group:'Linh thú',index:6,meaning:'Học vừa sức, nghỉ đúng lúc.'},
 {id:'rabbit',name:'Thỏ khám phá',group:'Linh thú',index:7,meaning:'Can đảm thử một điều chưa biết.'},
 {id:'robot',name:'Robot Nova',group:'Nhân vật 3D',index:8,meaning:'Thực hành, nhìn lại, điều chỉnh.'},
 {id:'pilot',name:'Phi công khối',group:'Nhân vật 3D',index:9,meaning:'Tự tin khởi đầu bằng một câu.'},
 {id:'engineer',name:'Kỹ sư khối',group:'Nhân vật 3D',index:10,meaning:'Hiểu cách làm, rồi tự vận dụng.'},
 {id:'explorer',name:'Nhà thám hiểm khối',group:'Nhân vật 3D',index:11,meaning:'Học để hiểu thêm thế giới.'}
,...EXTRA_AVATARS];
export const AVATAR_IDS=AVATARS.map(a=>a.id);
export const getAvatar=id=>AVATARS.find(a=>a.id===id)||AVATARS[0];
export function avatarPortrait(id,decorative=false){const a=getAvatar(id),cols=a.cols||4,rows=a.rows||3,x=(a.index%cols)*100/(cols-1),y=Math.floor(a.index/cols)*100/(rows-1);return `<span class="avatar-portrait" style="--avatar-sheet:url('/assets/hita/${a.atlas||'companion-atlas.webp'}');--avatar-cols:${cols*100}%;--avatar-rows:${rows*100}%;--avatar-x:${x}%;--avatar-y:${y}%" ${decorative?'aria-hidden="true"':`role="img" aria-label="${a.name}"`}></span>`;}
export const HITA_QUOTES=[
 {en:'A small step can open a wider horizon.',vi:'Một bước nhỏ có thể mở ra một chân trời rộng hơn.'},
 {en:'Curiosity is a good place to begin.',vi:'Sự tò mò là một khởi đầu đáng quý.'},
 {en:'Understand one thing more clearly today.',vi:'Hôm nay, mình hiểu rõ thêm một điều là được.'},
 {en:'Make room for questions, practice and another try.',vi:'Dành chỗ cho câu hỏi, thực hành và một lần thử nữa.'},
 {en:'Your pace can change. Your next step still matters.',vi:'Nhịp học có thể đổi. Bước tiếp theo của em vẫn có ý nghĩa.'},
 {en:'Be kind to yourself. Keep learning with purpose.',vi:'Tử tế với chính mình. Tiếp tục học với một mục đích rõ ràng.'}
];
export function quoteForDay(day=new Date().toISOString().slice(0,10)){return HITA_QUOTES[[...day].reduce((n,c)=>n+c.charCodeAt(0),0)%HITA_QUOTES.length];}
export function learningContext(path,hash=''){if(path.includes('/reading/'))return hash.startsWith('#skills/')?'readingSkills':'reading';if(path.includes('/listening/'))return 'listening';if(path.includes('/speaking/'))return 'speaking';if(path.includes('/writing/'))return 'writing';if(hash.startsWith('#sentence-clinic')||hash.startsWith('#ideas'))return 'writing';if(hash.startsWith('#podcast-lab'))return 'listening';if(hash.startsWith('#grammar'))return 'grammar';if(hash.startsWith('#translation'))return 'translation';if(hash.startsWith('#typing'))return 'typing';if(hash.startsWith('#vocabulary'))return 'vocabulary';if(hash.startsWith('#exam/listening'))return 'listening';if(hash.startsWith('#exam/writing'))return 'writing';return 'general';}
export function feedbackKind(text='',classes=''){
 const s=String(text).toLowerCase();if(/\b(?:incorrect|needs-review|wrong)\b/.test(classes)||/chưa (?:khớp|đúng|điền)|vượt giới hạn|vượt số từ|điểm cần xem lại|thiếu từ|còn thiếu\/sai/.test(s))return 'review';
 const score=s.match(/(\d+)\s*\/\s*(\d+)\s*(?:từ|điểm|ô)/);if(score&&+score[2]>0)return +score[1]<+score[2]?'review':'success';
 if(/\bcorrect\b/.test(classes)||/em đã nhớ đúng|khớp đáp án|đã khớp câu|đã chọn đúng|điền đúng/.test(s))return 'success';return 'reflect';
}
export function feedbackAdvice(context,kind='review'){
 if(context==='translation')return 'Đối chiếu ý chính, thời gian, số liệu và mức độ của hai câu. Bản dịch khác chữ vẫn có thể đúng; chọn một chỗ em chưa chắc để giải thích hoặc hỏi cô.';
 if(context==='grammar')return kind==='success'?'Thử nói lại quy tắc bằng lời em, rồi đổi chủ ngữ hoặc bối cảnh để viết một câu mới.':'Xác định chỗ quyết định trong quy tắc, đối chiếu với câu và thử giải thích vì sao lựa chọn khác chưa phù hợp.';
 if(context==='readingSkills')return kind==='success'?'Thử giải thích bằng lời của em vì sao chiến lược này phù hợp. Sau đó dùng lại cách đọc đó trong một đoạn mới.':'Xác định yêu cầu của bài nhỏ, rồi đọc lại bước hướng dẫn liên quan. So sánh lý do của em với lời giải: chỗ nào giúp chọn cách đọc hoặc kiểm tra ý chính xác hơn?';
 const review={reading:'Đọc lại điều câu hỏi đang hỏi, rồi đối chiếu đúng câu dẫn chứng. Với NOT GIVEN, chỉ ra thông tin còn thiếu; đừng tự bổ sung bằng kiến thức ngoài bài.',listening:'Chọn một chỗ đang khác mẫu, nghe lại đoạn đó và tự gõ lần nữa. Chú ý từ ngắn, dạng số nhiều và âm cuối trước khi chuyển câu.',writing:'Chọn một điểm cần sửa trước. Xem vị trí, đọc lý do và thử viết lại bằng ý của em. Mẫu là chỗ để đối chiếu; em có thể có cách diễn đạt đúng khác.',typing:'Mình sửa từng cụm được đánh dấu nhé. Nghe lại hoặc đọc nghĩa tiếng Việt, thử gõ từ trí nhớ rồi mới mở mẫu.',speaking:'Dùng nghĩa và ngữ cảnh để nhớ lại cụm. Sau khi đối chiếu, nói lại cả câu rồi thử một câu mới về chính em.',vocabulary:'Đọc câu nguồn và nối từ với ý của câu. Che đáp án, thử nhớ lại một lần nữa; chưa nhớ ngay thì để lượt ôn sau.',general:'Chọn một điều còn chưa rõ, mở một gợi ý và thử lại. Em không cần giải quyết tất cả trong một lượt.'};
 if(kind==='success')return ({reading:'Em đã khớp đáp án ở lượt này. Thử tự nói vì sao câu dẫn chứng trả lời được câu hỏi trước khi chuyển tiếp.',listening:'Câu này đã khớp mẫu. Thử nghe thêm một lần và nói lại cụm em vừa nhận ra.',writing:'Giữ lại cách em vừa sửa được. Đọc cả câu để kiểm tra ý nghĩa và mối liên hệ với câu trước.',typing:'Em đã khớp phần mẫu ở lượt này. Thử che mẫu và viết lại một cụm quan trọng từ trí nhớ.',speaking:'Cụm này đã khớp câu mẫu. Dùng nó trong một câu mới khi phù hợp với điều em muốn nói.',vocabulary:'Em đã nhớ đúng từ ở lượt này. Nói lại ý của câu nguồn hoặc đặt một câu ngắn để dùng từ.'})[context]||'Ghi lại điều em vừa hiểu và thử vận dụng ở một tình huống mới.';
 return review[context]||review.general;
}
export const HITA_SUPPORT={
 start:{title:'Mình bắt đầu thật nhỏ nhé.',steps:['Chọn một kỹ năng đang cần nhất hôm nay.','Dành 5–10 phút cho một câu hoặc một đoạn nhỏ.','Ghi một điều đã hiểu và một câu muốn hỏi.'],url:'/reading/#skills',action:'Học một kỹ năng Reading'},
 mistakes:{title:'Một lỗi cụ thể có thể chỉ cho mình cách sửa.',steps:['Tách bài làm khỏi cách đánh giá bản thân: “câu này cần sửa” thay cho “mình kém”.','Chọn một lỗi, đọc lời giải và chỉ ra vì sao.','Thử lại trước khi chuyển sang lỗi khác.'],url:'/#mindset/learn-from-errors',action:'Gỡ rối khi sợ sai'},
 focus:{title:'Thu nhỏ việc học, bớt phải quyết định.',steps:['Đóng một nguồn gây xao nhãng mà em có thể chủ động tắt.','Chọn một việc nhìn thấy được: nghe một câu, tìm một dẫn chứng hoặc viết một ý.','Làm trong vài phút rồi quyết định tiếp tục hay nghỉ.'],url:'/#plan',action:'Lập một lịch vừa sức'},
 words:{title:'Nhớ lại trước, xem đáp án sau.',steps:['Đọc từ trong câu nguồn và đoán nghĩa.','Che từ rồi gõ lại từ trí nhớ.','Đánh dấu “còn khó” để ôn lại; dùng từ trong một câu ngắn khi đã hiểu.'],url:'/#vocabulary',action:'Thử trò nhớ từ'},
 speaking:{title:'Nói một ý thật, rồi thêm một chi tiết.',steps:['Trả lời trực tiếp bằng một ý gần với trải nghiệm của em.','Thêm một lý do hoặc một ví dụ cụ thể.','Ghi âm, nghe lại và chọn đúng một điều để làm rõ hơn.'],url:'/speaking/#topics',action:'Mở một chủ đề Speaking'},
 tired:{title:'Em có thể nghỉ và quay lại.',steps:['Kiểm tra xem em cần nghỉ, đổi việc hay giảm thời lượng.','Giữ lại ghi chú “lần sau mình làm tiếp từ đâu”.','Chọn lại lịch phù hợp; hôm nay không cần học bù tất cả.'],url:'/#mindset/rest-and-return',action:'Một bước quay lại nhẹ hơn'}
};
