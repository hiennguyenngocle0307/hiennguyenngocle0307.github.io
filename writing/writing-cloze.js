import {createCloze,wireCloze} from './cloze.js';
export function writingClozeTask(lesson,unit){
 const candidates=lesson.vocab.map(([target,vi])=>({target,vi,reason:`“${target}” diễn đạt “${vi}” trong câu mẫu của chủ đề này. Giữ đúng cách kết hợp và dạng từ trong câu.`}));
 candidates.push({target:unit.reference.subject,vi:'Khôi phục chủ ngữ chính theo nghĩa tiếng Việt.',hint:'Xác định ai hoặc điều gì thực hiện hành động.',reason:`“${unit.reference.subject}” là chủ ngữ chính. Cụm này xác định đối tượng của nhận định, giúp câu giữ đúng phạm vi đề.`});
 candidates.push({target:unit.reference.verb,vi:'Khôi phục động từ chính của câu.',hint:'Đọc quan hệ giữa chủ ngữ và phần còn lại của câu.',reason:`Động từ chính trong câu mẫu là “${unit.reference.verb}”. Đọc lại chủ ngữ, thì và cấu trúc đi sau động từ; mở Grammar Lab để luyện thêm.`});
 return createCloze(unit.reference.en,candidates,3);
}
export function mountWritingCloze(host,lesson,unit,answers,save){return wireCloze(host,writingClozeTask(lesson,unit),{initial:answers||[],save});}
