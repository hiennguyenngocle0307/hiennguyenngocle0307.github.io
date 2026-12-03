/* IELTS CITY — learning layer (loaded after the main game script).
   1. Quest chain + Quest Tracker panel + 3D guide (light beacon over the target, ground arrow at the player, "🧭 Dẫn đường" auto-walk).
   2. One quiz flow everywhere: choose → "Kiểm tra" → instant Đúng/Sai feedback (colour, sound, explanation) → "Tiếp tục".
   3. Bigger question banks with no repeats inside a session, and mixed challenge types:
      multiple choice, typing, matching pairs, sentence ordering, listen-and-choose situations, dictation. */

// ---------------------------------------------------------------- styles
(function injectCityLearnCss() {
  const css = `
  #cq-tracker { position: fixed; z-index: 11; left: max(10px, var(--sal, 0px)); top: calc(max(10px, var(--sat, 0px)) + 56px);
    width: min(300px, calc(100vw - 86px)); color: #fff; border-radius: 18px; padding: 10px 11px 10px; pointer-events: auto;
    background: linear-gradient(160deg, rgba(15,23,42,.88), rgba(30,41,59,.86)); border: 1px solid rgba(251,191,36,.55);
    box-shadow: 0 10px 30px rgba(15,23,42,.35); backdrop-filter: blur(12px); font-size: 12px; line-height: 1.35; }
  #cq-tracker .cq-head { display: flex; align-items: center; gap: 6px; cursor: pointer; }
  #cq-tracker .cq-kicker { font-size: 10px; font-weight: 900; letter-spacing: .06em; color: #fcd34d; text-transform: uppercase; flex: 1; }
  #cq-tracker .cq-fold { background: rgba(255,255,255,.12); border-radius: 8px; padding: 1px 7px; font-weight: 900; font-size: 11px; }
  #cq-tracker .cq-title { font-weight: 900; font-size: 13.5px; margin: 3px 0 2px; }
  #cq-tracker .cq-how { color: #cbd5e1; font-size: 11.5px; }
  #cq-tracker .cq-meta { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; align-items: center; }
  #cq-tracker .cq-chip { font-size: 10.5px; font-weight: 800; padding: 2px 7px; border-radius: 999px; background: rgba(34,211,238,.18); color: #a5f3fc; border: 1px solid rgba(34,211,238,.35); }
  #cq-tracker .cq-chip.gold { background: rgba(251,191,36,.18); color: #fde68a; border-color: rgba(251,191,36,.45); }
  #cq-tracker .cq-bar { height: 5px; border-radius: 99px; background: rgba(255,255,255,.14); margin-top: 7px; overflow: hidden; }
  #cq-tracker .cq-bar i { display: block; height: 100%; background: linear-gradient(90deg, #fbbf24, #f472b6); border-radius: 99px; }
  #cq-tracker .cq-actions { display: flex; gap: 6px; margin-top: 8px; }
  #cq-tracker button.cq-go { flex: 1; padding: 7px 8px; border-radius: 12px; font-weight: 900; font-size: 12px; color: #0f172a; background: linear-gradient(90deg, #fde047, #fb923c); border: 2px solid #fff; box-shadow: 0 4px 14px rgba(251,146,60,.45); }
  #cq-tracker button.cq-do { padding: 7px 9px; border-radius: 12px; font-weight: 900; font-size: 12px; color: #fff; background: rgba(16,185,129,.9); border: 2px solid rgba(255,255,255,.8); }
  #cq-tracker.folded .cq-body { display: none; }
  #cq-tracker.flash { animation: cqFlash 1.2s ease 2; }
  @keyframes cqFlash { 50% { box-shadow: 0 0 0 4px rgba(251,191,36,.85), 0 10px 30px rgba(15,23,42,.35); } }
  #vocab-check-btn:disabled { opacity: .4; }
  @media (max-width: 640px), (max-height: 560px) { .cq-micro { display: none !important; } }
  @media (max-height: 560px) { #cq-tracker { width: min(270px, 38vw); top: calc(max(8px, var(--sat, 0px)) + 52px); padding: 8px 9px; } #cq-tracker .cq-how { display: none; } }

  .cq { color: #0f172a; }
  .cq-top { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
  .cq-top .cq-ic { font-size: 30px; line-height: 1; }
  .cq-top .cq-t { font-weight: 900; font-size: 16px; }
  .cq-top .cq-st { font-size: 11px; color: #64748b; font-weight: 700; }
  .cq-x { margin-left: auto; padding: 4px 11px; border-radius: 10px; background: #f1f5f9; font-weight: 900; font-size: 13px; }
  .cq-steps { display: flex; gap: 4px; margin-bottom: 10px; }
  .cq-steps i { flex: 1; height: 7px; border-radius: 99px; background: #e2e8f0; }
  .cq-steps i.now { background: #818cf8; } .cq-steps i.ok { background: #10b981; } .cq-steps i.bad { background: #f43f5e; }
  .cq-kind { display: inline-block; font-size: 10.5px; font-weight: 900; padding: 2px 8px; border-radius: 999px; background: #e0e7ff; color: #3730a3; margin-bottom: 6px; }
  .cq-prompt { font-weight: 800; font-size: 14.5px; margin-bottom: 8px; }
  .cq-ctx { padding: 9px 11px; border-radius: 14px; background: #eff6ff; border: 1px solid #bfdbfe; font-size: 13px; margin-bottom: 8px; }
  .cq-ctx .vi { color: #475569; font-size: 12px; margin-top: 3px; }
  .cq-say { display: flex; gap: 6px; margin-bottom: 9px; flex-wrap: wrap; }
  .cq-say button { padding: 7px 12px; border-radius: 12px; font-weight: 900; font-size: 12.5px; color: #fff; background: #0891b2; }
  .cq-say button.slow { background: #0ea5e9; }
  .cq-opts { display: grid; gap: 7px; }
  @media (min-width: 640px) { .cq-opts.two { grid-template-columns: 1fr 1fr; } }
  .cq-opt { text-align: left; padding: 11px 12px; border-radius: 14px; border: 2px solid #e2e8f0; background: #fff; font-weight: 700; font-size: 13.5px; display: flex; gap: 8px; align-items: flex-start; min-height: 46px; }
  .cq-opt b.k { flex: none; width: 22px; height: 22px; border-radius: 7px; background: #f1f5f9; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; }
  .cq-opt.sel { border-color: #6366f1; background: #eef2ff; box-shadow: 0 0 0 3px rgba(99,102,241,.18); }
  .cq-opt.sel b.k { background: #6366f1; color: #fff; }
  .cq-opt.ok { border-color: #10b981; background: #ecfdf5; } .cq-opt.ok b.k { background: #10b981; color: #fff; }
  .cq-opt.bad { border-color: #f43f5e; background: #fff1f2; } .cq-opt.bad b.k { background: #f43f5e; color: #fff; }
  .cq-opt:disabled { cursor: default; }
  .cq-input { width: 100%; padding: 11px 12px; border-radius: 14px; border: 2px solid #cbd5e1; font-size: 15px; font-weight: 800; }
  .cq-input.ok { border-color: #10b981; background: #ecfdf5; } .cq-input.bad { border-color: #f43f5e; background: #fff1f2; }
  .cq-hint { font-size: 11.5px; color: #64748b; margin-top: 5px; font-family: ui-monospace, monospace; }
  .cq-match { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
  .cq-match .col { display: grid; gap: 7px; align-content: start; }
  .cq-m { position: relative; padding: 10px 9px; border-radius: 13px; border: 2px solid #e2e8f0; background: #fff; font-weight: 800; font-size: 12.5px; text-align: left; min-height: 44px; }
  .cq-m.pick { border-color: #6366f1; background: #eef2ff; box-shadow: 0 0 0 3px rgba(99,102,241,.2); }
  .cq-m[data-tag]::after { content: attr(data-tag); position: absolute; top: -7px; right: -5px; width: 20px; height: 20px; border-radius: 50%; color: #fff; font-size: 11px; display: flex; align-items: center; justify-content: center; background: var(--tagc, #6366f1); border: 2px solid #fff; }
  .cq-m.ok { border-color: #10b981; background: #ecfdf5; } .cq-m.bad { border-color: #f43f5e; background: #fff1f2; }
  .cq-build { min-height: 52px; padding: 8px; border-radius: 14px; border: 2px dashed #a5b4fc; background: #f8fafc; display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
  .cq-build.ok { border-color: #10b981; background: #ecfdf5; border-style: solid; } .cq-build.bad { border-color: #f43f5e; background: #fff1f2; border-style: solid; }
  .cq-build .ph { color: #94a3b8; font-size: 12px; font-weight: 700; }
  .cq-tiles { display: flex; flex-wrap: wrap; gap: 6px; }
  .cq-tile { padding: 8px 11px; border-radius: 12px; border: 2px solid #c7d2fe; background: #fff; font-weight: 900; font-size: 13.5px; color: #3730a3; box-shadow: 0 2px 0 #c7d2fe; }
  .cq-tile.used { visibility: hidden; }
  .cq-fb { margin-top: 10px; padding: 10px 12px; border-radius: 14px; font-size: 13px; font-weight: 700; display: none; }
  .cq-fb.ok { display: block; background: #ecfdf5; border: 2px solid #34d399; color: #065f46; }
  .cq-fb.bad { display: block; background: #fff1f2; border: 2px solid #fb7185; color: #9f1239; }
  .cq-fb .ex { font-weight: 600; color: #334155; margin-top: 4px; font-size: 12.5px; }
  .cq-fb .big { font-size: 15px; font-weight: 900; }
  .cq-foot { position: sticky; bottom: -22px; margin: 12px -4px -6px; padding: 10px 4px 6px; background: linear-gradient(rgba(255,255,255,0), #fff 30%); display: flex; gap: 8px; }
  .cq-main { flex: 1; padding: 13px 12px; border-radius: 16px; font-weight: 900; font-size: 15px; color: #fff; background: linear-gradient(90deg, #6366f1, #8b5cf6); box-shadow: 0 6px 18px rgba(99,102,241,.35); }
  .cq-main.next { background: linear-gradient(90deg, #10b981, #059669); box-shadow: 0 6px 18px rgba(16,185,129,.35); }
  .cq-main:disabled { background: #cbd5e1; box-shadow: none; color: #f8fafc; }
  .cq-sec { padding: 13px 14px; border-radius: 16px; font-weight: 900; font-size: 13px; background: #f1f5f9; color: #334155; }
  .cq-pop { animation: cqPop .35s ease; } @keyframes cqPop { 0% { transform: scale(.96); } 60% { transform: scale(1.02); } 100% { transform: none; } }
  .cq-shake { animation: cqShake .35s ease; } @keyframes cqShake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
  .cq-sum { text-align: center; padding: 8px 4px; }
  .cq-sum .em { font-size: 52px; } .cq-sum .sc { font-size: 22px; font-weight: 900; margin: 4px 0; }
  .cq-sum .msg { font-size: 13px; color: #475569; font-weight: 600; }
  .cq-sum .rv { text-align: left; margin-top: 10px; display: grid; gap: 5px; }
  .cq-sum .rv div { font-size: 12px; padding: 6px 9px; border-radius: 10px; background: #f8fafc; border: 1px solid #e2e8f0; }
  `;
  const el = document.createElement("style"); el.id = "city-learn-css"; el.textContent = css; document.head.appendChild(el);
})();

// ---------------------------------------------------------------- helpers
const cqShuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const cqEsc = (s) => (typeof esc === "function" ? esc(s) : String(s ?? ""));
const cqRand = (a) => a[Math.floor(Math.random() * a.length)];

// Session memory of questions already asked, so nothing repeats until a pool is used up.
const CQ_SEEN_KEY = "ilcity_seen_v1";
let cqSeen = {};
try { cqSeen = JSON.parse(sessionStorage.getItem(CQ_SEEN_KEY) || "{}") || {}; } catch (e) { cqSeen = {}; }
function cqMarkSeen(pool, id) { (cqSeen[pool] = cqSeen[pool] || []).includes(id) || cqSeen[pool].push(id); try { sessionStorage.setItem(CQ_SEEN_KEY, JSON.stringify(cqSeen)); } catch (e) {} }
function cqPick(pool, items, n = 1, filter = null) {
  let cand = filter ? items.filter(filter) : items; if (!cand.length) cand = items;
  const seen = new Set(cqSeen[pool] || []);
  let fresh = cand.filter((it) => !seen.has(it.id));
  if (fresh.length < n) { cqSeen[pool] = (cqSeen[pool] || []).filter((id) => !cand.some((c) => c.id === id)); fresh = cqShuffle(cand); } // pool used up: start a new cycle
  const out = cqShuffle(fresh).slice(0, n); out.forEach((it) => cqMarkSeen(pool, it.id)); return out;
}

// ---------------------------------------------------------------- question banks
// Listening dictation: the first five are the original Officer Liam sentences (reward keys listen_0..4 stay the same).
const LISTEN_BANK = [
  ...((QUEST_TEMPLATES[2] && QUEST_TEMPLATES[2].items) || []).map((it, i) => ({ id: i, full: it.full, answer: it.answer, hint: it.hint })),
  { full: "The new metro line will reduce traffic congestion in the city centre.", answer: "congestion" },
  { full: "Many students prefer to rent an apartment near the university campus.", answer: "rent" },
  { full: "Please remember to bring your passport and two passport photos.", answer: "passport" },
  { full: "The museum is closed on Mondays but opens late on Fridays.", answer: "Fridays" },
  { full: "Our flower shop delivers fresh bouquets every Tuesday morning.", answer: "deliver" },
  { full: "The library card costs twelve pounds for one year.", answer: "twelve" },
  { full: "You should book the tennis court at least two days in advance.", answer: "advance" },
  { full: "Recycling bins are placed at the entrance of every building.", answer: "entrance" },
  { full: "The lecture on renewable energy starts at half past nine.", answer: "renewable" },
  { full: "Volunteers are needed to plant trees in the community garden.", answer: "volunteers" },
  { full: "The supermarket offers a ten percent discount for students.", answer: "discount" },
  { full: "Patients must arrive fifteen minutes before their appointment.", answer: "appointment" },
  { full: "The ferry to the island leaves from the northern harbour.", answer: "harbour", alt: ["harbor"] },
  { full: "A good negotiator listens carefully before making an offer.", answer: "negotiator" },
  { full: "The workshop will focus on time management and teamwork.", answer: "management" },
  { full: "Cycling to work is cheaper and healthier than driving.", answer: "healthier" },
  { full: "Tickets for the concert are available at the main reception.", answer: "reception" },
  { full: "The hotel has a swimming pool, a gym and free breakfast.", answer: "breakfast" },
  { full: "Our survey shows that most residents want more green spaces.", answer: "survey" },
  { full: "The bus timetable changes during the summer holidays.", answer: "timetable" },
  { full: "Please fill in the application form with a black pen.", answer: "application" },
  { full: "The city council plans to build a new public library.", answer: "council" },
  { full: "Smart traffic lights help ambulances reach hospitals faster.", answer: "ambulances" },
  { full: "Visitors can borrow bicycles from the stand near the fountain.", answer: "borrow" },
  { full: "The bakery opens at six o'clock every morning except Sunday.", answer: "bakery" },
  { full: "Our guided tour lasts approximately ninety minutes.", answer: "approximately" },
].map((it, i) => ({ id: i, ...it }));

// Listen-and-choose situations around the city (tagged by place).
const SITUATION_BANK = [
  { place: "pho", say: "Could I have a large bowl of beef pho without onions, please?", q: "What does the customer want?", opts: ["Large beef pho, no onions", "Small chicken pho with onions", "Beef pho with extra onions", "A bowl of rice with beef"], ans: 0, ex: "\"without onions\" = không hành; \"large bowl\" = tô lớn." },
  { place: "pho", say: "Two iced teas and one spring roll to take away, thanks.", q: "How will the customer eat the food?", opts: ["Take it away", "Eat in the shop", "Have it delivered", "Order later"], ans: 0, ex: "\"to take away\" = mang đi." },
  { place: "pho", say: "Excuse me, this soup is a bit cold. Could you heat it up?", q: "What is the problem?", opts: ["The soup is not hot enough", "The soup is too spicy", "The bill is wrong", "The table is dirty"], ans: 0, ex: "\"a bit cold… heat it up\" → canh bị nguội, nhờ hâm nóng." },
  { place: "market", say: "Where can I find organic vegetables? I need some spinach.", q: "What is the shopper looking for?", opts: ["Organic spinach", "Frozen fish", "Fresh bread", "Orange juice"], ans: 0, ex: "\"organic vegetables… spinach\" = rau hữu cơ, rau chân vịt." },
  { place: "market", say: "Is there a discount if I buy three bottles of milk?", q: "What does the shopper ask about?", opts: ["A lower price for buying more", "The milk's expiry date", "Where the milk is", "Paying by card"], ans: 0, ex: "\"discount\" = giảm giá khi mua nhiều." },
  { place: "hospital", say: "I've had a headache and a sore throat since Monday.", q: "What are the patient's symptoms?", opts: ["Headache and sore throat", "Back pain and fever", "Stomach ache", "A broken arm"], ans: 0, ex: "\"headache\" = đau đầu, \"sore throat\" = đau họng." },
  { place: "hospital", say: "Take this medicine twice a day after meals for one week.", q: "How should the patient take the medicine?", opts: ["Twice a day after eating", "Once a week", "Before breakfast only", "Every hour"], ans: 0, ex: "\"twice a day after meals\" = ngày 2 lần sau ăn." },
  { place: "school", say: "The essay deadline has been moved from Friday to next Monday.", q: "What changed?", opts: ["The essay is due later", "The essay is cancelled", "The essay is due earlier", "The topic changed"], ans: 0, ex: "Hạn nộp dời từ thứ Sáu sang thứ Hai tuần sau → muộn hơn." },
  { place: "school", say: "Group presentations will take place in Room 204 on the second floor.", q: "Where are the presentations?", opts: ["Room 204, second floor", "Room 402, fourth floor", "The main hall", "Room 24, ground floor"], ans: 0, ex: "Nghe kỹ số phòng: two-oh-four = 204." },
  { place: "bookstore", say: "Do you have the latest edition of the Cambridge IELTS book?", q: "What does the customer want?", opts: ["The newest IELTS book", "A second-hand novel", "A dictionary", "A magazine"], ans: 0, ex: "\"latest edition\" = ấn bản mới nhất." },
  { place: "bookstore", say: "I'd like to return this book. The pages are damaged.", q: "Why does she return the book?", opts: ["Some pages are damaged", "It is too expensive", "She bought two copies", "It is the wrong language"], ans: 0, ex: "\"damaged\" = bị hỏng/rách." },
  { place: "flower", say: "Could you wrap a dozen red roses for my mother's birthday?", q: "How many roses does he want?", opts: ["Twelve", "Ten", "Two", "Twenty"], ans: 0, ex: "\"a dozen\" = 12." },
  { place: "restaurant", say: "We have a reservation for four people at seven thirty under the name Lee.", q: "When is the reservation?", opts: ["7:30", "7:13", "4:30", "7:00"], ans: 0, ex: "\"seven thirty\" = 7 giờ 30; \"four people\" là số người." },
  { place: "restaurant", say: "I'm allergic to peanuts. Does this dish contain any nuts?", q: "What is the customer worried about?", opts: ["A nut allergy", "The price", "The waiting time", "Spicy food"], ans: 0, ex: "\"allergic to peanuts\" = dị ứng đậu phộng." },
  { place: "corp", say: "Let's schedule the meeting for Thursday afternoon instead of Wednesday.", q: "When is the new meeting?", opts: ["Thursday afternoon", "Wednesday afternoon", "Thursday morning", "Next week"], ans: 0, ex: "\"instead of Wednesday\" = thay cho thứ Tư → chiều thứ Năm." },
  { place: "corp", say: "If you can deliver by Friday, we will sign a two-year contract.", q: "What is the condition for the contract?", opts: ["Delivery by Friday", "A lower price", "A bigger office", "More staff"], ans: 0, ex: "Câu điều kiện \"If you can deliver by Friday\" → điều kiện là giao hàng trước thứ Sáu." },
  { place: "arena", say: "The match has been delayed by thirty minutes because of the rain.", q: "Why is the match late?", opts: ["Because of the rain", "A player is injured", "The tickets sold out", "The lights broke"], ans: 0, ex: "\"because of the rain\" = vì mưa; \"delayed\" = bị hoãn." },
  { place: "street", say: "Go straight, turn left at the traffic lights, and the bank is on your right.", q: "Where is the bank?", opts: ["After turning left, on the right", "Straight ahead on the left", "Behind the traffic lights", "Next to the fountain"], ans: 0, ex: "Thứ tự: đi thẳng → rẽ trái ở đèn giao thông → ngân hàng bên phải." },
  { place: "street", say: "The next bus to the airport leaves in fifteen minutes from platform B.", q: "When does the bus leave?", opts: ["In 15 minutes", "In 50 minutes", "In 5 minutes", "At 15:00"], ans: 0, ex: "fifteen (15) ≠ fifty (50): nghe trọng âm ở cuối \"fif-TEEN\"." },
].map((it, i) => ({ id: i, ...it }));

// Sentence ordering (word tiles).
const ORDER_BANK = [
  { s: "Reading every day builds a strong vocabulary", vi: "Đọc mỗi ngày giúp xây vốn từ vững chắc." },
  { s: "Public transport reduces traffic and air pollution", vi: "Giao thông công cộng giảm kẹt xe và ô nhiễm." },
  { s: "Could you tell me the way to the library", vi: "Bạn chỉ giúp mình đường tới thư viện?" },
  { s: "I would like to book a table for two", vi: "Tôi muốn đặt bàn cho hai người." },
  { s: "Saving a little money every month is a smart habit", vi: "Tiết kiệm một ít mỗi tháng là thói quen thông minh." },
  { s: "Let's find a solution that works for both of us", vi: "Hãy tìm giải pháp có lợi cho cả hai." },
  { s: "Green parks make city life more peaceful", vi: "Công viên xanh làm cuộc sống đô thị yên bình hơn." },
  { s: "The chart shows a steady rise in online sales", vi: "Biểu đồ cho thấy doanh số online tăng đều." },
  { s: "In my opinion students should learn practical skills", vi: "Theo tôi học sinh nên học kỹ năng thực tế." },
  { s: "There are several ways to solve this problem", vi: "Có vài cách để giải quyết vấn đề này." },
  { s: "Could I pay by credit card please", vi: "Tôi trả bằng thẻ tín dụng được không?" },
  { s: "The museum is opposite the central post office", vi: "Bảo tàng nằm đối diện bưu điện trung tâm." },
  { s: "Working in a team improves communication skills", vi: "Làm việc nhóm cải thiện kỹ năng giao tiếp." },
  { s: "Many young people dream of starting their own business", vi: "Nhiều bạn trẻ mơ khởi nghiệp." },
  { s: "Technology has changed the way we study", vi: "Công nghệ đã thay đổi cách chúng ta học." },
  { s: "We should protect the environment for future generations", vi: "Ta nên bảo vệ môi trường cho thế hệ sau." },
].map((it, i) => ({ id: i, ...it }));

// Extra questions for the three mindset pillars.
const MINDSET_EXTRA = [
  { pillar: "wealth", q: "Which sentence describes an ASSET in English?", opts: ["It puts money into your pocket every month.", "It takes money out of your pocket every month.", "It is something expensive you show to friends.", "It is money you borrow for fun."], ans: 0, ex: "Asset (tài sản) = thứ sinh ra tiền cho bạn; liability (tiêu sản) = thứ lấy tiền của bạn." },
  { pillar: "wealth", q: "\"Pay yourself first\" means…", opts: ["Save part of your income before spending", "Buy yourself a gift every payday", "Pay your bills late", "Spend first, save what is left"], ans: 0, ex: "Trích tiết kiệm/đầu tư ngay khi có thu nhập, rồi mới chi tiêu." },
  { pillar: "nego", q: "Which phrase is the most polite way to disagree in a negotiation?", opts: ["I see your point, but could we consider…?", "That's a stupid idea.", "No. Never.", "Whatever you say."], ans: 0, ex: "Công nhận ý đối phương rồi mới đề xuất: \"I see your point, but…\"." },
  { pillar: "nego", q: "BATNA means your…", opts: ["Best alternative if no deal is made", "Biggest discount", "Final price", "Business partner"], ans: 0, ex: "Best Alternative To a Negotiated Agreement — phương án dự phòng tốt nhất." },
  { pillar: "problem", q: "What is the FIRST step in solving a problem well?", opts: ["Define the real cause of the problem", "Choose the cheapest solution", "Blame someone", "Wait for it to disappear"], ans: 0, ex: "Xác định đúng nguyên nhân gốc trước khi chọn giải pháp." },
  { pillar: "problem", q: "Looking at a problem \"from multiple perspectives\" means…", opts: ["Thinking about it from different people's points of view", "Asking only the boss", "Using one fixed method", "Ignoring the users"], ans: 0, ex: "Đa chiều = xem xét từ góc nhìn của nhiều bên liên quan." },
].map((it, i) => ({ id: i, ...it }));

const FAC_PLACE = { school: "school", hospital: "hospital", corp_hq: "corp", pho_shop: "pho", restaurant: "restaurant", supermarket: "market", bookstore: "bookstore", flower_shop: "flower", white_dome: "arena" };

// ---------------------------------------------------------------- question builders
function cqVocabDistractors(v, n = 3) { return cqShuffle(VOCAB_BANK.filter((x) => x.term !== v.term && x.meaning !== v.meaning)).slice(0, n); }
const QB = {
  enVi(v = pickFreshVocab()) {
    const opts = cqShuffle([v, ...cqVocabDistractors(v)]);
    return { type: "mcq", kind: `📘 Anh → Việt • Band ${v.band}`, prompt: `<span style="font-size:22px">${cqEsc(v.term)}</span> <span style="font-weight:500;color:#64748b;font-family:monospace">${cqEsc(v.ipa)}</span>`, say: v.term, opts: opts.map((o) => o.meaning), ans: opts.indexOf(v), ex: `<b>${cqEsc(v.term)}</b> = ${cqEsc(v.meaning)} — “${cqEsc(v.example)}”`, vocab: v.term };
  },
  viEn(v = pickFreshVocab()) {
    const opts = cqShuffle([v, ...cqVocabDistractors(v)]);
    return { type: "mcq", kind: `🇻🇳 Việt → Anh • Band ${v.band}`, prompt: `Từ tiếng Anh nào nghĩa là “${cqEsc(v.meaning)}”?`, opts: opts.map((o) => o.term), ans: opts.indexOf(v), ex: `<b>${cqEsc(v.term)}</b> ${cqEsc(v.ipa)} — “${cqEsc(v.example)}”`, vocab: v.term };
  },
  ctx(v = pickFreshVocab()) {
    const opts = cqShuffle([v, ...cqVocabDistractors(v)]);
    return { type: "mcq", kind: "✍️ Điền từ vào câu", prompt: `“${cqEsc(blankOut(v.example, v.term))}”`, opts: opts.map((o) => o.term), ans: opts.indexOf(v), ex: `<b>${cqEsc(v.term)}</b> (${cqEsc(v.meaning)}): “${cqEsc(v.example)}”`, vocab: v.term };
  },
  spell(v = pickFreshVocab()) {
    return { type: "type", kind: "🎧 Nghe & gõ chính tả", prompt: `Nghe và gõ từ tiếng Anh nghĩa là “${cqEsc(v.meaning)}”.`, say: v.term, answer: v.term, hint: `${v.term[0]}${v.term.slice(1).replace(/[a-zA-Z]/g, " _")} (${v.term.length} ký tự)`, ex: `<b>${cqEsc(v.term)}</b> ${cqEsc(v.ipa)} — “${cqEsc(v.example)}”`, vocab: v.term };
  },
  match(n = 4) {
    const words = []; const used = new Set();
    while (words.length < n) { const v = pickFreshVocab(); if (!used.has(v.meaning)) { used.add(v.meaning); words.push(v); } }
    return { type: "match", kind: "🔗 Nối từ với nghĩa", prompt: "Chạm 1 từ bên trái rồi chạm nghĩa đúng bên phải.", pairs: words.map((v) => [v.term, v.meaning]), ex: words.map((v) => `<b>${cqEsc(v.term)}</b> = ${cqEsc(v.meaning)}`).join(" • "), vocabList: words.map((v) => v.term) };
  },
  order(item = cqPick("order", ORDER_BANK)[0]) {
    const words = item.s.split(" ");
    return { type: "order", kind: "🧩 Ghép câu", prompt: `Sắp xếp thành câu đúng: <span style="font-weight:600;color:#475569">(${cqEsc(item.vi)})</span>`, words, ex: `“${cqEsc(item.s)}.”`, sayAfter: item.s };
  },
  situation(place = null) {
    const it = cqPick("sit", SITUATION_BANK, 1, place ? (x) => x.place === place : null)[0];
    const order = cqShuffle(it.opts.map((_, i) => i));
    return { type: "mcq", kind: "👂 Nghe tình huống & chọn", prompt: it.q, say: it.say, autoSay: true, opts: order.map((i) => it.opts[i]), ans: order.indexOf(it.ans), ex: `🔊 “${cqEsc(it.say)}”<br>${cqEsc(it.ex)}`, hideTextUntilCheck: true };
  },
  dictation(it) {
    const re = new RegExp(`\\b${it.answer.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\w*`, "i");
    const m = it.full.match(re); const display = m ? it.full.replace(m[0], "_____") : it.full;
    return { type: "type", kind: "🎧 Nghe & điền 1 từ", prompt: `“${cqEsc(display)}”`, say: it.full, autoSay: true, answer: m ? m[0] : it.answer, alt: [it.answer, ...(it.alt || [])], hint: `Gợi ý: ${it.hint || hintFor(m ? m[0] : it.answer)}`, ex: `🔊 “${cqEsc(it.full)}”`, listenId: it.id };
  },
  listenWord(it) {
    const others = cqShuffle(LISTEN_BANK.filter((x) => x.id !== it.id)).slice(0, 3).map((x) => x.answer);
    const opts = cqShuffle([it.answer, ...others]);
    const re = new RegExp(`\\b${it.answer}\\w*`, "i"); const m = it.full.match(re);
    return { type: "mcq", kind: "🎧 Nghe & chọn từ còn thiếu", prompt: `“${cqEsc(m ? it.full.replace(m[0], "_____") : it.full)}”`, say: it.full, autoSay: true, opts, ans: opts.indexOf(it.answer), ex: `🔊 “${cqEsc(it.full)}”`, listenId: it.id };
  },
  fromSituationRole(sit) { // the citizen's own role situation (existing data)
    const order = cqShuffle(sit.opts.map((_, i) => i));
    return { type: "mcq", kind: `${sit.emoji} ${sit.role}`, ctx: `“${cqEsc(sit.greet)}”<div class="vi">🇻🇳 ${cqEsc(sit.vi)}</div>${sit.passage ? `<div style="margin-top:6px">📖 ${cqEsc(sit.passage)}</div>` : ""}`, prompt: cqEsc(sit.q), say: sit.passage || sit.greet, opts: order.map((i) => sit.opts[i]), ans: order.indexOf(sit.ans), ex: cqEsc(sit.cheer || "Chính xác!") };
  },
  mindsetExtra(pillar) {
    const it = cqPick("mind_" + pillar, MINDSET_EXTRA.filter((x) => x.pillar === pillar))[0];
    const order = cqShuffle(it.opts.map((_, i) => i));
    return { type: "mcq", kind: "💡 Tư duy 2032", prompt: cqEsc(it.q), opts: order.map((i) => it.opts[i]), ans: order.indexOf(it.ans), ex: cqEsc(it.ex) };
  },
};
// Rotating challenge types for citizens so two people in a row never feel the same.
const CITIZEN_TYPES = ["enVi", "situation", "match", "order", "ctx", "listen", "viEn", "spell"];
let cqCitizenTurn = Math.floor(Math.random() * CITIZEN_TYPES.length);
function cqMakeByType(t) {
  if (t === "listen") { const it = cqPick("listen", LISTEN_BANK)[0]; return Math.random() < 0.5 ? QB.listenWord(it) : QB.dictation(it); }
  return QB[t]();
}

// ---------------------------------------------------------------- the 4-step quiz engine
let CQ = null;
const CQ_PRAISE = ["Tuyệt vời!", "Chuẩn luôn!", "Giỏi quá!", "Xuất sắc!", "Quá đỉnh!"];
const CQ_TAGC = ["#6366f1", "#f59e0b", "#ec4899", "#0ea5e9", "#10b981", "#8b5cf6"];
function runQuiz(cfg) {
  CQ = { cfg, i: 0, score: 0, results: [], done: false };
  openModal(`<div id="cq-root" class="cq"></div>`);
  const root = document.getElementById("cq-root");
  root.addEventListener("click", cqOnClick);
  root.addEventListener("input", (e) => { if (e.target.matches(".cq-input")) { CQ.sel = e.target.value.trim() ? e.target.value : null; cqSyncMain(); } });
  root.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches(".cq-input")) { e.preventDefault(); cqMain(); } });
  cqRenderQ();
}
function cqHeader() {
  const c = CQ.cfg, n = c.questions.length;
  const dots = c.questions.map((_, k) => `<i class="${k < CQ.results.length ? (CQ.results[k] ? "ok" : "bad") : k === CQ.i && !CQ.done ? "now" : ""}"></i>`).join("");
  return `<div class="cq-top"><span class="cq-ic">${c.icon || "🎯"}</span><div><div class="cq-t">${c.title}</div><div class="cq-st">${c.subtitle || ""}${CQ.done ? "" : `${c.subtitle ? " • " : ""}Câu ${CQ.i + 1}/${n}`}</div></div><button class="cq-x" data-act="close" aria-label="Đóng">✕</button></div><div class="cq-steps">${dots}</div>`;
}
function cqRenderQ() {
  const q = CQ.cfg.questions[CQ.i]; CQ.sel = null; CQ.checked = false; CQ.pairs = {}; CQ.pickL = null; CQ.built = [];
  const root = document.getElementById("cq-root"); if (!root) return;
  let body = `<span class="cq-kind">${q.kind || "Câu hỏi"}</span>`;
  if (q.ctx) body += `<div class="cq-ctx">${q.ctx}</div>`;
  body += `<div class="cq-prompt">${q.prompt}</div>`;
  if (q.say) body += `<div class="cq-say"><button data-act="say" data-rate="0.92">🔊 Nghe</button><button class="slow" data-act="say" data-rate="0.7">🐢 Chậm</button></div>`;
  if (q.type === "mcq") {
    const two = q.opts.every((o) => String(o).length < 34);
    body += `<div class="cq-opts ${two ? "two" : ""}">${q.opts.map((o, k) => `<button class="cq-opt" data-opt="${k}"><b class="k">${String.fromCharCode(65 + k)}</b><span>${cqEsc(o)}</span></button>`).join("")}</div>`;
  } else if (q.type === "type") {
    body += `<input class="cq-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu trả lời…"/>${q.hint ? `<div class="cq-hint">${cqEsc(q.hint)}</div>` : ""}`;
  } else if (q.type === "match") {
    q._right = q._right || cqShuffle(q.pairs.map((_, k) => k));
    body += `<div class="cq-match"><div class="col">${q.pairs.map((p, k) => `<button class="cq-m" data-ml="${k}">${cqEsc(p[0])}</button>`).join("")}</div><div class="col">${q._right.map((k) => `<button class="cq-m" data-mr="${k}">${cqEsc(q.pairs[k][1])}</button>`).join("")}</div></div>`;
  } else if (q.type === "order") {
    q._tiles = q._tiles || cqShuffle(q.words.map((_, k) => k));
    body += `<div class="cq-build"><span class="ph">Chạm các thẻ từ bên dưới theo đúng thứ tự…</span></div><div class="cq-tiles">${q._tiles.map((k) => `<button class="cq-tile" data-tile="${k}">${cqEsc(q.words[k])}</button>`).join("")}</div>`;
  }
  root.innerHTML = cqHeader() + `<div class="cq-pop">${body}</div><div class="cq-fb"></div><div class="cq-foot"><button class="cq-main" data-act="main" disabled>Kiểm tra ✔</button></div>`;
  if (q.autoSay && q.say) setTimeout(() => speakText(q.say, 0.92), 250);
  const inp = root.querySelector(".cq-input"); if (inp && window.matchMedia("(pointer:fine)").matches) inp.focus();
}
function cqSyncMain() { const b = document.querySelector("#cq-root .cq-main"); if (b && !CQ.checked) b.disabled = CQ.sel == null; }
function cqOnClick(e) {
  const t = e.target.closest("button"); if (!t || !CQ) return;
  const q = CQ.cfg.questions[CQ.i], root = document.getElementById("cq-root");
  const act = t.dataset.act;
  if (act === "close") { try { window.speechSynthesis.cancel(); } catch (er) {} closeModal(); if (typeof exitFocusInspect === "function" && focusTarget) exitFocusInspect(); if (CQ.cfg.onClose) CQ.cfg.onClose(); CQ = null; return; }
  if (act === "say") { speakText(q.say, +t.dataset.rate || 0.92); return; }
  if (act === "main") { cqMain(); return; }
  if (act === "retry") { const r = CQ.cfg.retry; CQ = null; r(); return; }
  if (act === "extra") { const f = CQ.cfg.extra && CQ.cfg.extra.fn; closeModal(); CQ = null; if (f) f(); return; }
  if (CQ.checked || CQ.done) return;
  if (t.dataset.opt != null) { root.querySelectorAll(".cq-opt").forEach((b) => b.classList.toggle("sel", b === t)); CQ.sel = +t.dataset.opt; playChime([520]); }
  else if (t.dataset.ml != null) {
    const k = +t.dataset.ml;
    if (CQ.pairs[k] != null) { delete CQ.pairs[k]; CQ.pickL = k; } else CQ.pickL = CQ.pickL === k ? null : k; // tap a paired word to re-pair it
    cqPaintMatch(); playChime([520]);
  } else if (t.dataset.mr != null) {
    const r = +t.dataset.mr;
    if (CQ.pickL == null) { const owner = Object.keys(CQ.pairs).find((l) => CQ.pairs[l] === r); if (owner != null) delete CQ.pairs[owner]; else showToast("👈 Chạm một từ bên trái trước nhé!"); }
    else { Object.keys(CQ.pairs).forEach((l) => { if (CQ.pairs[l] === r) delete CQ.pairs[l]; }); CQ.pairs[CQ.pickL] = r; CQ.pickL = null; playChime([620]); }
    cqPaintMatch();
  } else if (t.dataset.tile != null) {
    CQ.built.push(+t.dataset.tile); t.classList.add("used"); cqPaintBuild(); playChime([560]);
  } else if (t.dataset.built != null) {
    const pos = +t.dataset.built, k = CQ.built[pos]; CQ.built.splice(pos, 1);
    const tile = root.querySelector(`.cq-tile[data-tile="${k}"]`); if (tile) tile.classList.remove("used"); cqPaintBuild();
  }
  if (q.type === "match") CQ.sel = Object.keys(CQ.pairs).length === q.pairs.length ? 1 : null;
  if (q.type === "order") CQ.sel = CQ.built.length === q.words.length ? 1 : null;
  cqSyncMain();
}
function cqPaintMatch() {
  const root = document.getElementById("cq-root"); const lefts = Object.keys(CQ.pairs).map(Number);
  root.querySelectorAll("[data-ml]").forEach((b) => { const k = +b.dataset.ml, paired = CQ.pairs[k] != null; b.classList.toggle("pick", CQ.pickL === k); if (paired) { b.dataset.tag = lefts.indexOf(k) + 1; b.style.setProperty("--tagc", CQ_TAGC[k % CQ_TAGC.length]); } else { delete b.dataset.tag; } });
  root.querySelectorAll("[data-mr]").forEach((b) => { const r = +b.dataset.mr, owner = lefts.find((l) => CQ.pairs[l] === r); if (owner != null) { b.dataset.tag = lefts.indexOf(owner) + 1; b.style.setProperty("--tagc", CQ_TAGC[owner % CQ_TAGC.length]); } else delete b.dataset.tag; });
}
function cqPaintBuild() {
  const q = CQ.cfg.questions[CQ.i], box = document.querySelector("#cq-root .cq-build");
  box.innerHTML = CQ.built.length ? CQ.built.map((k, pos) => `<button class="cq-tile" data-built="${pos}">${cqEsc(q.words[k])}</button>`).join("") : `<span class="ph">Chạm các thẻ từ bên dưới theo đúng thứ tự…</span>`;
}
function cqMain() {
  if (!CQ) return;
  if (CQ.done) return;
  if (!CQ.checked) { if (CQ.sel == null) return; cqCheck(); return; }
  if (CQ.i < CQ.cfg.questions.length - 1) { CQ.i++; cqRenderQ(); } else cqSummary();
}
function cqCheck() {
  const q = CQ.cfg.questions[CQ.i], root = document.getElementById("cq-root"); let ok = false, right = "";
  CQ.checked = true;
  if (q.type === "mcq") {
    ok = CQ.sel === q.ans;
    root.querySelectorAll(".cq-opt").forEach((b) => { const k = +b.dataset.opt; b.disabled = true; b.classList.remove("sel"); if (k === q.ans) b.classList.add("ok"); else if (k === CQ.sel) b.classList.add("bad"); });
    right = q.opts[q.ans];
  } else if (q.type === "type") {
    const inp = root.querySelector(".cq-input"); ok = answerMatches(inp.value, q.answer, q.alt || []); inp.disabled = true; inp.classList.add(ok ? "ok" : "bad"); right = q.answer;
  } else if (q.type === "match") {
    let good = 0;
    root.querySelectorAll("[data-ml]").forEach((b) => { const k = +b.dataset.ml, g = CQ.pairs[k] === k; if (g) good++; b.classList.add(g ? "ok" : "bad"); b.disabled = true; });
    root.querySelectorAll("[data-mr]").forEach((b) => { const r = +b.dataset.mr, owner = Object.keys(CQ.pairs).find((l) => CQ.pairs[l] === r); b.classList.add(owner != null && +owner === r ? "ok" : "bad"); b.disabled = true; });
    ok = good === q.pairs.length; right = q.pairs.map((p) => `${p[0]} = ${p[1]}`).join(" • ");
  } else if (q.type === "order") {
    const said = CQ.built.map((k) => q.words[k]).join(" "); ok = said === q.words.join(" ");
    root.querySelector(".cq-build").classList.add(ok ? "ok" : "bad"); root.querySelectorAll(".cq-tile").forEach((b) => (b.disabled = true)); right = q.words.join(" ") + ".";
  }
  CQ.results.push(ok); if (ok) CQ.score++;
  const fb = root.querySelector(".cq-fb");
  fb.className = `cq-fb ${ok ? "ok" : "bad"}`;
  fb.innerHTML = ok
    ? `<div class="big">✅ Chính xác! ${cqRand(CQ_PRAISE)}</div>${q.ex ? `<div class="ex">${q.ex}</div>` : ""}`
    : `<div class="big">❌ Chưa đúng rồi.</div><div class="ex">👉 Đáp án đúng: <b>${cqEsc(right)}</b></div>${q.ex && q.type !== "match" ? `<div class="ex">💡 ${q.ex}</div>` : ""}`;
  root.querySelector(".cq-pop").classList.add(ok ? "cq-pop" : "cq-shake");
  if (ok) playChime([660, 880, 1175]); else { playChime([330, 247]); try { navigator.vibrate && navigator.vibrate(60); } catch (er) {} }
  if (ok && q.sayAfter) setTimeout(() => speakText(q.sayAfter, 0.92), 500);
  root.querySelectorAll(".cq-steps i")[CQ.i].className = ok ? "ok" : "bad";
  const last = CQ.i === CQ.cfg.questions.length - 1, b = root.querySelector(".cq-main");
  b.disabled = false; b.classList.add("next"); b.textContent = last ? "Xem kết quả 🏁" : "Tiếp tục ➜";
  if (CQ.cfg.onAnswer) { try { CQ.cfg.onAnswer(q, ok); } catch (er) { console.warn(er); } }
  setTimeout(() => fb.scrollIntoView({ block: "nearest", behavior: "smooth" }), 30);
}
function cqSummary() {
  const c = CQ.cfg, n = c.questions.length, pass = CQ.score >= (c.pass ?? Math.ceil(n * 0.6));
  CQ.done = true;
  let extraMsg = "";
  if (c.onFinish) { try { extraMsg = c.onFinish(CQ.score, n, pass) || ""; } catch (er) { console.warn(er); } }
  const root = document.getElementById("cq-root"); if (!root) return;
  if (pass) { playChime([523, 659, 784, 1046]); if (typeof confetti === "function") confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } }); }
  root.innerHTML = cqHeader() + `<div class="cq-sum cq-pop"><div class="em">${pass ? (CQ.score === n ? "🏆" : "🎉") : "💪"}</div><div class="sc">${CQ.score}/${n} câu đúng</div><div class="msg">${pass ? (c.passText || "Hoàn thành thử thách!") : (c.failText || `Cần đúng ít nhất ${c.pass ?? Math.ceil(n * 0.6)} câu. Thử lại với câu hỏi mới nhé!`)}${extraMsg ? `<br><b>${extraMsg}</b>` : ""}</div>
    <div class="rv">${c.questions.map((q, k) => `<div>${CQ.results[k] ? "✅" : "❌"} ${q.kind || ""}</div>`).join("")}</div></div>
    <div class="cq-foot">${!pass && c.retry ? `<button class="cq-main" data-act="retry">🔁 Thử lại (câu mới)</button>` : ""}${pass && c.extra ? `<button class="cq-main next" data-act="extra">${c.extra.label}</button>` : ""}<button class="${(!pass && c.retry) || (pass && c.extra) ? "cq-sec" : "cq-main next"}" data-act="close">${pass ? "Tuyệt! Đóng" : "Đóng"}</button></div>`;
}

// ---------------------------------------------------------------- quest chain
function qcState() { if (!state.questChain || typeof state.questChain !== "object") state.questChain = { flags: {}, scrolls: {}, folded: false }; state.questChain.flags = state.questChain.flags || {}; state.questChain.scrolls = state.questChain.scrolls || {}; return state.questChain; }
function qcFlag(k) { return !!qcState().flags[k]; }
function qcSet(k) { const s = qcState(); if (s.flags[k]) return; s.flags[k] = true; saveState(); setTimeout(qcRefresh, 50); }
const npcPos = (slot) => { const q = QUEST_TEMPLATES[slot]; return { x: q.x, z: q.z, label: q.npcName }; };
const mgrPos = (id) => { const f = FACILITIES.find((x) => x.id === id); return { x: f.x, z: f.id === "white_dome" ? f.z - 13.5 : f.z + 6.8, label: `${f.icon} ${f.vi}` }; };
const SCROLL_SPOTS = [[-20, -31], [-56, -31], [-40, -54], [-24, -16], [-58, -15], [-17, -53], [-33, -33]];
const SCROLL_WORDS = ["Reading", "builds", "vocabulary"];
let qcScrollPos = null;
function qcScrollPositions() {
  if (qcScrollPos && COLLIDERS.length) return qcScrollPos;
  const out = [];
  for (const [x, z] of SCROLL_SPOTS) { if (out.length >= 3) break; if (!isBlockedAt(x, z, 1.0)) out.push({ x, z }); }
  while (out.length < 3) out.push({ x: -20 - out.length * 6, z: -18 });
  if (COLLIDERS.length) qcScrollPos = out;
  return out;
}
function qcNearestUnmetCitizen() {
  let best = null, bd = Infinity;
  for (const c of citizens) { if (state.metCitizens[c.idx]) continue; const d = Math.hypot(c.mesh.position.x - playerState.x, c.mesh.position.z - playerState.z); if (d < bd) { bd = d; best = c; } }
  return best ? { x: best.mesh.position.x, z: best.mesh.position.z, label: best.name, live: true } : null;
}
const QUEST_CHAIN = [
  { id: "vocab", title: "Gặp Coach Minh & dò 5 từ vựng", how: "Coach Minh 📘 đứng ở Quảng trường, cạnh đài phun nước. Tới gần, bấm 💬 rồi làm 5 câu (đúng ≥ 3).", target: () => npcPos(0), done: () => qcFlag("vocab"), act: () => openQuestModal(0) },
  { id: "citizens", title: "Kết bạn với 3 cư dân", how: "Cư dân đi dạo khắp phố. Tới gần một người, bấm 💬 và vượt qua thử thách nhỏ của họ.", target: qcNearestUnmetCitizen, done: () => getMetCount() >= 3, progress: () => [Math.min(3, getMetCount()), 3] },
  { id: "scrolls", title: "Tìm 3 cuộn bản đồ 📜 ở Block 1", how: "Chạy vào Khu Học xá & Doanh nghiệp (Block 1) — tìm cột sáng vàng. Chạy qua cuộn giấy để nhặt.", target: () => { const s = qcState().scrolls; const p = qcScrollPositions().find((_, k) => !s[k]); return p ? { ...p, label: "Cuộn bản đồ 📜" } : null; }, done: () => Object.keys(qcState().scrolls).length >= 3, progress: () => [Object.keys(qcState().scrolls).length, 3] },
  { id: "puzzle", title: "Giải câu đố ở Nhà sách Cambridge", how: "Mang 3 cuộn tới Ông Arthur trước Nhà sách (Block 3): ghép câu từ 3 chữ trên cuộn & nối từ.", target: () => mgrPos("bookstore"), done: () => qcFlag("puzzle"), act: () => openSiteManagerDialogue("bookstore") },
  { id: "pho", title: "Làm ca ở Quán Phở Gia Truyền", how: "Cô Lan đứng trước Quán Phở (Block 2). Nghe khách gọi món và chọn đúng.", target: () => mgrPos("pho_shop"), done: () => qcFlag("fac_pho_shop"), act: () => openSiteManagerDialogue("pho_shop") },
  { id: "listen", title: "Officer Liam: Listening (đúng ≥ 4/5)", how: "Officer Liam 🎧 ở góc dưới-trái Quảng trường. Nghe câu và điền / chọn từ còn thiếu.", target: () => npcPos(2), done: () => qcFlag("listen"), act: () => openQuestModal(2) },
  { id: "reading", title: "Prof. Elena: làm đúng 1 bài Reading", how: "Prof. Elena 📖 ở góc trên-trái Quảng trường. Đọc đoạn văn, trả lời rồi bấm Chấm điểm.", target: () => npcPos(1), done: () => Object.keys(state.rewardLog || {}).some((k) => k.startsWith("reading_")), act: () => openQuestModal(1) },
  { id: "nego", title: "Đàm phán cùng Chuyên gia Minh Anh", how: "Chuyên gia Minh Anh 🤝 đang chờ trong Block 1. Chọn cách đàm phán đôi bên cùng thắng.", target: () => { const m = MINDSET_MISSIONS.find((x) => x.id === "ms_nego_1"); return { x: m.x, z: m.z, label: m.npcName }; }, done: () => !!state.completedMindset.ms_nego_1, act: () => openMindsetMissionModal("ms_nego_1") },
  { id: "writing", title: "Dr. Arthur: Writing Task 1 & 2", how: "Dr. Arthur ✍️ đứng phía trên đài phun nước. Làm đúng hết phần trắc nghiệm Writing.", target: () => npcPos(4), done: () => !!(state.rewardLog || {}).writing_mcq, act: () => openQuestModal(4) },
  { id: "speaking", title: "Ms. Hien: Speaking", how: "Examiner Ms. Hien 🎙️ ở góc dưới-phải Quảng trường. Nói (hoặc gõ) câu trả lời và nhận nhận xét.", target: () => npcPos(3), done: () => !!(state.rewardLog || {}).speaking, act: () => openQuestModal(3) },
  { id: "final", title: "Thử thách cuối ở Nhà Vòm Trắng", how: "Tới Quản trò Trưởng trước Nhà Vòm Trắng (Block 4): 6 câu tổng hợp đủ dạng.", target: () => mgrPos("white_dome"), done: () => qcFlag("final"), act: () => openSiteManagerDialogue("white_dome") },
];
function qcCurrent() {
  for (let k = 0; k < QUEST_CHAIN.length; k++) if (!QUEST_CHAIN[k].done()) return { k, q: QUEST_CHAIN[k] };
  // Chain finished: keep guiding to free-roam goals.
  const m = MINDSET_MISSIONS.find((x) => !state.completedMindset[x.id]);
  if (m) return { k: QUEST_CHAIN.length, q: { id: "free_" + m.id, title: `${m.badge}: gặp ${m.npcName}`, how: `${m.npcName} ở ${m.zone}. Bấm 💬 để nhận tình huống tư duy.`, target: () => ({ x: m.x, z: m.z, label: m.npcName }), done: () => !!state.completedMindset[m.id], act: () => openMindsetMissionModal(m.id) } };
  return { k: QUEST_CHAIN.length, q: { id: "free_cit", title: `Kết bạn thêm cư dân (${getMetCount()}/100)`, how: "Mỗi cư dân có một thử thách khác nhau — không câu nào lặp lại trong phiên chơi.", target: qcNearestUnmetCitizen, done: () => getMetCount() >= 100 } };
}

// ---------------------------------------------------------------- tracker panel
let qcLastId = null, qcTimer = 0;
function qcEnsurePanel() {
  let el = document.getElementById("cq-tracker"); if (el) return el;
  el = document.createElement("div"); el.id = "cq-tracker"; el.className = "hud-interactive";
  el.innerHTML = `<div class="cq-head" data-qc="fold"><span class="cq-kicker">🎯 Nhiệm vụ</span><span class="cq-fold">▾</span></div><div class="cq-title"></div><div class="cq-body"><div class="cq-how"></div><div class="cq-meta"></div><div class="cq-bar"><i></i></div><div class="cq-actions"><button class="cq-go" data-qc="go">🧭 Dẫn đường</button></div></div>`;
  el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-qc]"); if (!b) return;
    if (b.dataset.qc === "fold") { const s = qcState(); s.folded = !s.folded; saveState(); qcRefresh(); }
    else if (b.dataset.qc === "go") qcGuide();
    else if (b.dataset.qc === "do") { const cur = qcCurrent(); if (cur.q.act) cur.q.act(); }
  });
  document.getElementById("hud").appendChild(el);
  const micro = document.getElementById("micro-task-text"); if (micro && micro.closest(".glass")) micro.closest(".glass").classList.add("cq-micro");
  return el;
}
function qcRefresh() {
  if (!state.started) return;
  const el = qcEnsurePanel(), cur = qcCurrent(), s = qcState();
  el.classList.toggle("folded", !!s.folded);
  el.querySelector(".cq-fold").textContent = s.folded ? "▸ mở" : "▾";
  const n = QUEST_CHAIN.length, stepNo = Math.min(cur.k + 1, n);
  el.querySelector(".cq-kicker").textContent = cur.k < n ? `🎯 Nhiệm vụ ${stepNo}/${n}` : "🏆 Chuỗi chính xong • Khám phá tự do";
  el.querySelector(".cq-title").textContent = cur.q.title;
  el.querySelector(".cq-how").textContent = cur.q.how;
  el.querySelector(".cq-bar i").style.width = `${Math.round((Math.min(cur.k, n) / n) * 100)}%`;
  const tg = cur.q.target ? cur.q.target() : null, meta = [];
  if (cur.q.progress) { const [a, b] = cur.q.progress(); meta.push(`<span class="cq-chip gold">${a}/${b}</span>`); }
  if (tg) { const d = Math.round(Math.hypot(tg.x - playerState.x, tg.z - playerState.z)); meta.push(`<span class="cq-chip">📍 ${cqEsc(tg.label)} • ${d < 4 ? "ngay đây!" : d + "m"}</span>`); }
  const metaHtml = meta.join(""), metaEl = el.querySelector(".cq-meta"); if (metaEl.dataset.h !== metaHtml) { metaEl.innerHTML = metaHtml; metaEl.dataset.h = metaHtml; }
  const near = tg && Math.hypot(tg.x - playerState.x, tg.z - playerState.z) < 6.5;
  const acts = el.querySelector(".cq-actions");
  const actHtml = `<button class="cq-go" data-qc="go" ${tg ? "" : "disabled"}>🧭 Dẫn đường</button>${near && cur.q.act ? `<button class="cq-do" data-qc="do">💬 Bắt đầu</button>` : ""}`;
  if (acts.dataset.h !== actHtml) { acts.innerHTML = actHtml; acts.dataset.h = actHtml; }
  if (qcLastId !== cur.q.id) {
    if (qcLastId !== null) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); showToast(`🎯 Nhiệm vụ mới: ${cur.q.title}`); playChime([784, 988, 1318]); }
    qcLastId = cur.q.id;
  }
}
function qcGuide() {
  const cur = qcCurrent(), tg = cur.q.target ? cur.q.target() : null; if (!tg) return;
  if (document.getElementById("modal-root") && !document.getElementById("modal-root").classList.contains("hidden")) closeModal();
  const ok = goTo(tg.x, tg.z, { stopDist: cur.q.id === "scrolls" ? 0.3 : 2.4, onArrive: () => { qcRefresh(); if (cur.q.id !== "scrolls") showToast(`📍 Đã tới ${tg.label}! Bấm nút 💬 để bắt đầu.`); } });
  if (ok) showToast(`🧭 Đang dẫn đường tới ${tg.label}…`);
}

// ---------------------------------------------------------------- 3D guide: beacon + ground arrow + map scrolls
let qcGroup = null, qcBeacon = null, qcArrow = null, qcScrollMeshes = [];
function qcBuild3D() {
  if (typeof scene === "undefined" || !scene) return;
  if (qcGroup) scene.remove(qcGroup);
  qcScrollPos = null;
  qcGroup = new THREE.Group(); qcGroup.name = "quest-guide"; scene.add(qcGroup);
  // beacon: light column + ring + floating gem
  qcBeacon = new THREE.Group();
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.3, 26, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  col.position.y = 13; qcBeacon.add(col);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.75, 40), new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.07; qcBeacon.add(ring); qcBeacon.userData.ring = ring;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.75), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.9, metalness: 0.2, roughness: 0.3 }));
  gem.scale.y = 1.4; gem.position.y = 5.2; qcBeacon.add(gem); qcBeacon.userData.gem = gem;
  const down = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  down.rotation.x = Math.PI; down.position.y = 3.6; qcBeacon.add(down); qcBeacon.userData.down = down;
  qcGroup.add(qcBeacon);
  // ground arrow that circles the player and points at the target
  const sh = new THREE.Shape(); sh.moveTo(0, 1.25); sh.lineTo(0.75, 0.2); sh.lineTo(0.28, 0.2); sh.lineTo(0.28, -0.75); sh.lineTo(-0.28, -0.75); sh.lineTo(-0.28, 0.2); sh.lineTo(-0.75, 0.2); sh.lineTo(0, 1.25);
  qcArrow = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide }));
  qcArrow.rotation.order = "YXZ"; qcGroup.add(qcArrow);
  // map scrolls
  qcScrollMeshes = qcScrollPositions().map((p, k) => {
    const g = new THREE.Group();
    const paper = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.2, 16), new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xf59e0b, emissiveIntensity: 0.35, roughness: 0.6 }));
    paper.rotation.z = Math.PI / 2; g.add(paper);
    [-0.66, 0.66].forEach((x) => { const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.12, 16), new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.5 })); cap.rotation.z = Math.PI / 2; cap.position.x = x; g.add(cap); });
    const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 8, 20), new THREE.MeshStandardMaterial({ color: 0xdc2626 })); ribbon.rotation.y = Math.PI / 2; g.add(ribbon);
    const glow = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.05, 32), new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide }));
    glow.rotation.x = -Math.PI / 2; glow.position.y = -1.05; g.add(glow);
    g.position.set(p.x, 1.15, p.z); g.userData = { k, x: p.x, z: p.z }; qcGroup.add(g); return g;
  });
}
function onWorldBuilt() { qcBuild3D(); setTimeout(qcRefresh, 60); }
function onGameStarted() {
  qcRefresh();
  try { if (!sessionStorage.getItem("ilcity_taphint")) { sessionStorage.setItem("ilcity_taphint", "1"); const h = document.getElementById("tap-hint"); if (h) { h.classList.remove("hidden"); setTimeout(() => h.classList.add("hidden"), 7000); } } } catch (e) {}
}
function cityLearnTick(dt, t) {
  if (!qcGroup || !state.started) return;
  qcTimer -= dt;
  const cur = qcCurrent(), tg = cur.q.target ? cur.q.target() : null;
  const s = qcState(), scrollStep = QUEST_CHAIN.findIndex((q) => q.id === "scrolls");
  // scrolls: visible from the scroll step on, until picked up
  qcScrollMeshes.forEach((g) => {
    const picked = !!s.scrolls[g.userData.k]; g.visible = !picked && cur.k >= scrollStep && !s.flags.puzzle;
    if (!g.visible) return;
    g.rotation.y = t * 1.6 + g.userData.k; g.position.y = 1.15 + Math.sin(t * 2.4 + g.userData.k) * 0.18;
    if (cur.q.id === "scrolls" && Math.hypot(playerState.x - g.userData.x, playerState.z - g.userData.z) < 1.9) {
      s.scrolls[g.userData.k] = true; saveState();
      const n = Object.keys(s.scrolls).length;
      showToast(`📜 Nhặt được cuộn ${n}/3 — trên cuộn có chữ “${SCROLL_WORDS[g.userData.k]}”!`);
      playChime([784, 988, 1175]); if (typeof confetti === "function") confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      speakText(SCROLL_WORDS[g.userData.k]);
      qcRefresh();
    }
  });
  if (tg) {
    qcBeacon.visible = true; qcBeacon.position.set(tg.x, 0, tg.z);
    const k = 1 + Math.sin(t * 4) * 0.12; qcBeacon.userData.ring.scale.set(k, k, 1);
    qcBeacon.userData.gem.rotation.y = t * 2; qcBeacon.userData.gem.position.y = 5.2 + Math.sin(t * 2.5) * 0.35; qcBeacon.userData.down.position.y = 3.5 + Math.sin(t * 5) * 0.25;
    const dx = tg.x - playerState.x, dz = tg.z - playerState.z, d = Math.hypot(dx, dz);
    qcArrow.visible = d > 5;
    if (qcArrow.visible) { const a = Math.atan2(dx, dz); qcArrow.position.set(playerState.x + Math.sin(a) * 2.2, 0.12, playerState.z + Math.cos(a) * 2.2); qcArrow.rotation.set(-Math.PI / 2, a + Math.PI, 0); qcArrow.material.opacity = 0.65 + Math.sin(t * 6) * 0.25; }
  } else { qcBeacon.visible = false; qcArrow.visible = false; }
  if (qcTimer <= 0) { qcTimer = 0.5; qcRefresh(); }
}

// ---------------------------------------------------------------- rewired activities
// Citizens: two short, different challenges (pass with ≥ 1 correct) — types rotate, nothing repeats in the session.
openCitizenSocialModal = function (idx) {
  const c = citizens[idx]; if (!c) return;
  focusCameraOn(c.mesh.position.x, 1.9, c.mesh.position.z, 4.4, c.name);
  const t1 = CITIZEN_TYPES[cqCitizenTurn++ % CITIZEN_TYPES.length];
  const qs = [idx % 4 === 0 && c.sit ? QB.fromSituationRole(c.sit) : cqMakeByType(t1), cqMakeByType(CITIZEN_TYPES[cqCitizenTurn++ % CITIZEN_TYPES.length])];
  if (!qs[0].autoSay && qs[0].say) speakText(qs[0].say);
  runQuiz({
    icon: c.sit ? c.sit.emoji : "💬", title: c.name, subtitle: c.sit ? c.sit.role : "Cư dân", questions: qs, pass: 1,
    passText: state.metCitizens[idx] ? "Hai bạn đã là bạn bè — ôn luyện tốt lắm!" : `Bạn đã kết bạn với ${cqEsc(c.name)}! 🤝`,
    failText: "Chưa qua thử thách — thử lại với câu khác nhé!",
    onAnswer: cqVocabMastery,
    onFinish: (sc, n, pass) => {
      if (!pass) return "";
      if (!state.metCitizens[idx]) { state.metCitizens[idx] = true; c.ring.material = MAT.greenGlow; awardCoins(20 + sc * 10, "Kết bạn thành công!", false); advanceMicroTask(); return `+${20 + sc * 10}🪙 • Bạn bè: ${getMetCount()}/100`; }
      saveState(); return "";
    },
    retry: () => openCitizenSocialModal(idx), onClose: qcRefresh,
  });
};
function cqVocabMastery(q, ok) {
  if (!ok) return;
  if (q.vocab) state.masteredVocab[q.vocab] = true;
  if (q.vocabList) q.vocabList.forEach((t) => (state.masteredVocab[t] = true));
  if (q.vocab || q.vocabList) { recomputeBand(); saveState(); }
}

// Facility managers: the facility's own question + listen-and-choose situations from that place.
openSiteManagerDialogue = function (id) {
  const f = FACILITIES.find((x) => x.id === id); if (!f) return;
  const step = qcCurrent().q.id;
  if (id === "bookstore" && step === "puzzle") return cqBookstorePuzzle(f);
  if (id === "white_dome" && (step === "final" || qcFlag("final"))) return cqFinalChallenge(f);
  if (id === "bookstore" && step === "scrolls") showToast("📜 Ông Arthur: Tìm đủ 3 cuộn bản đồ ở Block 1 rồi quay lại giải câu đố nhé!");
  focusCameraOn(f.x, 3.6, f.z, 15, `${f.icon} ${f.vi}`);
  const order = cqShuffle(f.opts.map((_, i) => i));
  const main = { type: "mcq", kind: `${f.icon} ${f.setting}`, ctx: `${cqEsc(f.story)} <b>(Tiến độ ${f.progress}%)</b>${f.passage ? `<div style="margin-top:6px">📖 ${cqEsc(f.passage)}</div>` : ""}`, prompt: cqEsc(f.q), say: f.passage || f.mgrGreet, opts: order.map((i) => f.opts[i]), ans: order.indexOf(f.ans), ex: cqEsc(f.tip || "") };
  const place = FAC_PLACE[id] || "street";
  const qs = [QB.situation(place), main];
  if (id === "pho_shop" || id === "supermarket" || id === "restaurant") qs.push(QB.situation(place));
  runQuiz({
    icon: f.icon, title: f.manager, subtitle: "Ca làm mini & Quản lý công trình", questions: qs, pass: qs.length - 1,
    passText: "Ca làm hoàn thành xuất sắc!", failText: `Cần đúng ít nhất ${qs.length - 1}/${qs.length} câu. Thử lại ca mới nhé!`,
    onFinish: (sc, n, pass) => {
      if (!pass) return "";
      qcSet("fac_" + id);
      if (f.progress < 100) { f.progress = Math.min(100, f.progress + 34); if (f.progress >= 99) f.progress = 100; rebuildFacilities3D(); awardCoins(45, "Hoàn thành ca làm & nâng tiến độ!", false); advanceMicroTask(); saveState(); return `+45🪙 • Tiến độ ${f.icon} ${f.progress}%`; }
      if (rewardOnce("shift_" + id, 25, `Ca làm đầu tiên ở ${f.vi}`)) return "+25🪙";
      return "Công trình đã hoàn thành 100% — luyện thêm vẫn tính kinh nghiệm!";
    },
    retry: () => openSiteManagerDialogue(id), onClose: qcRefresh,
  });
};
function cqBookstorePuzzle(f) {
  focusCameraOn(f.x, 3.6, f.z, 15, `${f.icon} ${f.vi}`);
  const words = ["Reading", "every", "day", "builds", "a", "strong", "vocabulary"];
  runQuiz({
    icon: "📜", title: "Câu đố của Ông Arthur", subtitle: "3 cuộn: Reading • builds • vocabulary",
    questions: [
      { type: "order", kind: "🧩 Ghép câu từ 3 cuộn bản đồ", prompt: "Ghép các thẻ thành câu hoàn chỉnh (có 3 chữ trên cuộn của bạn):", words, ex: "“Reading every day builds a strong vocabulary.” — Đọc mỗi ngày giúp xây vốn từ vững chắc.", sayAfter: words.join(" ") },
      QB.match(4),
      QB.situation("bookstore"),
    ],
    pass: 2, passText: "Ông Arthur: “Brilliant! The city map is complete!” 🗺️",
    onAnswer: cqVocabMastery,
    onFinish: (sc, n, pass) => { if (!pass) return ""; qcSet("puzzle"); return rewardOnce("quest_puzzle", 60, "Giải câu đố Nhà sách!") ? "+60🪙" : ""; },
    retry: () => cqBookstorePuzzle(f), onClose: qcRefresh,
  });
}
function cqFinalChallenge(f) {
  focusCameraOn(f.x, 3.6, f.z, 18, `${f.icon} ${f.vi}`);
  const li = cqPick("listen", LISTEN_BANK)[0];
  runQuiz({
    icon: "🏟️", title: "Thử thách cuối — Nhà Vòm Trắng", subtitle: "6 câu • đủ mọi dạng",
    questions: [QB.enVi(), QB.situation("arena"), QB.match(4), QB.order(), QB.dictation(li), QB.ctx()],
    pass: 4, passText: "🏆 Bạn đã chinh phục IELTS CITY! Tiếp tục khám phá Tư duy 2032 & 100 cư dân nhé.",
    onAnswer: cqVocabMastery,
    onFinish: (sc, n, pass) => { if (!pass) return ""; qcSet("final"); playEmote("cheer"); return rewardOnce("quest_final", 150, "Chinh phục Nhà Vòm Trắng!") ? "+150🪙" : ""; },
    retry: () => cqFinalChallenge(f), onClose: qcRefresh,
  });
}

// Mindset missions: the story question + one extra thinking question.
openMindsetMissionModal = function (id) {
  const m = MINDSET_MISSIONS.find((x) => x.id === id); if (!m) return;
  focusCameraOn(m.x, 1.9, m.z, 5.2, m.npcName);
  const order = cqShuffle(m.opts.map((_, i) => i));
  const main = { type: "mcq", kind: m.badge, ctx: `<b>${cqEsc(m.setting)}:</b> ${cqEsc(m.story)}`, prompt: cqEsc(m.q), opts: order.map((i) => m.opts[i]), ans: order.indexOf(m.ans), ex: cqEsc(m.lesson) };
  runQuiz({
    icon: "💡", title: m.npcName, subtitle: m.badge, questions: [main, QB.mindsetExtra(m.pillar)], pass: 2,
    passText: m.lesson, failText: "Hãy suy nghĩ đa chiều và thử lại nhé!",
    onFinish: (sc, n, pass) => {
      if (!pass) return "";
      if (!state.completedMindset[m.id]) { state.completedMindset[m.id] = true; state.skills[m.pillar]++; buildMindsetNpcs(); awardCoins(m.reward, `+1 ${m.badge}!`, false); advanceMicroTask(); saveState(); return `+${m.reward}🪙 • +1 ${m.badge}`; }
      return "";
    },
    retry: () => openMindsetMissionModal(id), onClose: qcRefresh,
  });
};

// Officer Liam listening: 5 fresh sentences per round from a 30-sentence bank (dictation + choose-the-word).
renderListening = function () {
  const items = cqPick("listen", LISTEN_BANK, 5);
  const qs = items.map((it, k) => (k % 2 === 0 ? QB.dictation(it) : QB.listenWord(it)));
  runQuiz({
    icon: "🎧", title: "Officer Liam — Listening", subtitle: "Nghe & điền / chọn từ còn thiếu", questions: qs, pass: 4,
    passText: "Đôi tai IELTS tuyệt vời!", failText: "Cần đúng ít nhất 4/5. Bấm 🐢 Chậm để nghe kỹ hơn nhé!",
    onAnswer: (q, ok) => { if (ok && q.listenId != null) { state.rewardLog = state.rewardLog || {}; const key = `listen_${q.listenId}`; if (!state.rewardLog[key]) { state.rewardLog[key] = true; CQ.fresh = (CQ.fresh || 0) + 1; } } },
    onFinish: (sc, n, pass) => {
      const fresh = (CQ && CQ.fresh) || 0; let msg = "";
      if (fresh) { awardCoins(fresh * 15, `Listening: +${fresh} câu mới đúng!`, false); recomputeBand(); msg = `+${fresh * 15}🪙`; }
      if (pass) { if (!qcFlag("listen")) advanceMicroTask(); qcSet("listen"); }
      saveState(); return msg;
    },
    retry: () => renderListening(), onClose: qcRefresh,
  });
};
gradeListening = function () { renderListening(); };

// Vocab drill: finishing a round with ≥ 3 correct completes the first quest step.
(function wrapVocabRound() {
  const orig = nextVocabQuestion;
  nextVocabQuestion = function () { orig(); if (vocabSession.idx >= vocabSession.queue.length && vocabSession.score >= 3) qcSet("vocab"); };
})();
// Vocab drill buttons: select first, then "Kiểm tra" (the old buttons answered on the first tap).
let cqVocabPick = null;
function pickVocabChoice(btn, term) {
  if (vocabSession.answered) return;
  cqVocabPick = term;
  btn.parentElement.querySelectorAll("button").forEach((b) => { b.style.borderColor = b === btn ? "#6366f1" : ""; b.style.background = b === btn ? "#eef2ff" : ""; b.style.boxShadow = b === btn ? "0 0 0 3px rgba(99,102,241,.18)" : ""; });
  const c = document.getElementById("vocab-check-btn"); if (c) c.disabled = false;
  playChime([520]);
}
function checkVocabPick() {
  if (vocabSession.answered || cqVocabPick == null) return;
  const cur = vocabSession.queue[vocabSession.idx];
  answerVocabChoice(cqVocabPick);
  document.querySelectorAll("[data-vterm]").forEach((b) => { const t = b.dataset.vterm; b.disabled = true; b.style.boxShadow = ""; if (t === cur.term) { b.style.borderColor = "#10b981"; b.style.background = "#ecfdf5"; } else if (t === cqVocabPick) { b.style.borderColor = "#f43f5e"; b.style.background = "#fff1f2"; } });
  if (cqVocabPick === cur.term) playChime([660, 880, 1175]);
  const c = document.getElementById("vocab-check-btn"); if (c) c.classList.add("hidden");
  cqVocabPick = null;
}
(function wrapVocabModal() {
  const orig = openVocabModal;
  openVocabModal = function (mode) { cqVocabPick = null; return orig.apply(this, arguments); };
})();

// Paint the tracker right away if the game is already running (e.g. returning player).
if (typeof scene !== "undefined" && scene && !qcGroup) qcBuild3D();
setTimeout(() => { if (state.started) onGameStarted(); }, 300);
