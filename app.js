/* TutorBridge shared logic: theme, accounts (salted hash only), data, helpers */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('tb_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('tb_'+k,JSON.stringify(v))}};
const taka=n=>'৳'+Number(n).toLocaleString('en-IN');
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}
function applyTheme(){document.documentElement.dataset.theme=store.get('theme','light')}
applyTheme();
function toggleTheme(){store.set('theme',store.get('theme','light')==='dark'?'light':'dark');applyTheme();toast(store.get('theme')==='dark'?'Dark theme on':'Light theme on')}
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+'::'+pw);const buf=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const users=()=>store.get('users',[]), session=()=>store.get('session',null);
function currentUser(){const s=session();return s?users().find(u=>u.email===s)||null:null}
function requireLogin(){if(!currentUser()){toast('Please log in first');setTimeout(()=>location.href='login.html',700);return false}return true}
function logout(){store.set('session',null);toast('Logged out. See you soon!');setTimeout(()=>location.href='index.html',600)}
const NAV=[['index.html','Home'],['tutors.html','Find Tutors'],['subjects.html','Subjects'],['pricing.html','Packages'],['become.html','Become a Tutor']];
function chrome(){
  const page=location.pathname.split('/').pop()||'index.html';const u=currentUser();
  const h=document.createElement('header');h.className='site';
  h.innerHTML=`<div class="wrap nav"><a class="logo" href="index.html">Tutor<span>Bridge</span><small>Verified Tutors · Bangladesh</small></a>
  <nav>${NAV.map(([f,l])=>`<a href="${f}" class="${f===page?'active':''}">${l}</a>`).join('')}</nav>
  <button class="icon-btn" onclick="toggleTheme()" title="Toggle theme" aria-label="Toggle theme">◐</button>
  ${u?`<a class="btn small" href="dashboard.html">Dashboard</a><button class="btn small ghost" onclick="logout()">Log out</button>`
     :`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small coral" href="signup.html">Join free</a>`}</div>`;
  document.body.prepend(h);
  const f=document.createElement('footer');f.className='site';
  f.innerHTML=`<div class="wrap"><div class="foot-grid">
  <div><a class="logo" style="color:#fff" href="index.html">Tutor<span>Bridge</span></a>
  <p>Bangladesh's trusted tutor marketplace — identity-verified tutors for school, college, admission and skills, online or at your home.</p>
  <p>House 21, Road 7, Uttara, Dhaka 1230<br>+880 1700-000000 · hello@tutorbridge.example</p></div>
  <div><h4>Learn</h4><ul><li><a href="tutors.html">Find tutors</a></li><li><a href="subjects.html">Subjects</a></li><li><a href="pricing.html">Lesson packages</a></li><li><a href="become.html">Become a tutor</a></li></ul></div>
  <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  <div><h4>Account</h4><ul><li><a href="signup.html">Create account</a></li><li><a href="login.html">Log in</a></li><li><a href="forgot.html">Forgot password</a></li><li><a href="dashboard.html">Dashboard</a></li></ul></div>
  </div><hr style="border-color:#265049"><p>© 2026 TutorBridge Ltd. All rights reserved. Every tutor is NID + certificate verified before their first lesson.</p></div>`;
  document.body.appendChild(f);
}
document.addEventListener('DOMContentLoaded',chrome);
/* ---------- data ---------- */
const TUTORS=[
{id:'farhana',name:'Farhana Rahman',subject:'Mathematics',levels:['SSC','HSC'],rate:600,rating:4.9,reviews:214,lessons:1840,exp:8,mode:'Online + Home',area:'Dhanmondi, Dhaka',lang:'Bangla · English',img:'images/t1.jpg',edu:'BSc & MSc Mathematics, University of Dhaka',bio:'Board-exam specialist who turns Higher Math fear into full marks. My students average A+ in SSC/HSC Math with chapter-wise drills, creative-question technique and weekly timed practice.',slots:['Sat 10:00 AM','Sat 4:00 PM','Sun 6:00 PM','Mon 7:00 PM','Wed 6:00 PM','Thu 8:00 PM']},
{id:'arif',name:'Arif Chowdhury',subject:'Physics',levels:['HSC','Admission'],rate:750,rating:4.9,reviews:187,lessons:1520,exp:7,mode:'Online',area:'Chattogram',lang:'Bangla · English',img:'images/t2.jpg',edu:'BSc EEE, BUET',bio:'BUET graduate coaching HSC Physics and engineering admission. Concept-first teaching with real-life examples, then hundreds of admission-standard problems until speed becomes automatic.',slots:['Fri 9:00 AM','Sat 8:00 PM','Sun 8:00 PM','Tue 7:00 PM','Thu 7:00 PM']},
{id:'sharmin',name:'Sharmin Akter',subject:'English',levels:['SSC','HSC','IELTS'],rate:550,rating:5.0,reviews:326,lessons:2410,exp:10,mode:'Online + Home',area:'Uttara, Dhaka',lang:'Bangla · English',img:'images/t3.jpg',edu:'MA English, Jahangirnagar University · IELTS 8.0',bio:'English grammar, writing and IELTS specialist. I fix the exact mistakes examiners deduct marks for — my IELTS students improve by 1.0–1.5 bands in eight weeks on average.',slots:['Sat 11:00 AM','Sun 10:00 AM','Mon 5:00 PM','Tue 6:00 PM','Wed 7:00 PM','Fri 4:00 PM']},
{id:'tanvir',name:'Tanvir Hasan',subject:'Chemistry',levels:['HSC','Admission'],rate:700,rating:4.8,reviews:154,lessons:1190,exp:6,mode:'Online',area:'Rajshahi',lang:'Bangla · English',img:'images/t4.jpg',edu:'BSc Chemistry, University of Rajshahi',bio:'Organic Chemistry made simple with reaction maps and memory systems. Medical and university admission coaching with daily MCQ practice and error-log review.',slots:['Sat 7:00 PM','Sun 7:00 PM','Mon 8:00 PM','Wed 8:00 PM','Thu 6:00 PM']},
{id:'rakib',name:'Rakibul Islam',subject:'Biology',levels:['SSC','HSC','Admission'],rate:650,rating:4.9,reviews:201,lessons:1675,exp:7,mode:'Online + Home',area:'Mirpur, Dhaka',lang:'Bangla',img:'images/t5.jpg',edu:'MBBS, Dhaka Medical College',bio:'Medical admission mentor teaching Biology the way DMC expects it — diagrams, labelling practice and chapter-wise previous-year questions from every medical college.',slots:['Fri 10:00 AM','Sat 6:00 PM','Sun 5:00 PM','Tue 8:00 PM','Thu 7:00 PM']},
{id:'nusrat',name:'Nusrat Jahan',subject:'Bangla',levels:['Primary','SSC'],rate:400,rating:4.8,reviews:143,lessons:980,exp:9,mode:'Home',area:'Narail Sadar',lang:'Bangla',img:'images/t6.jpg',edu:'BA & MA Bangla, National University',bio:'Patient, caring Bangla tutor for primary and SSC students. Reading fluency, handwriting, grammar and creative writing built step by step with monthly parent updates.',slots:['Sat 9:00 AM','Sun 4:00 PM','Mon 4:00 PM','Wed 5:00 PM','Thu 4:00 PM']},
{id:'imran',name:'Imran Sheikh',subject:'ICT & Coding',levels:['HSC','Skills'],rate:800,rating:4.9,reviews:176,lessons:1340,exp:6,mode:'Online',area:'Khulna',lang:'Bangla · English',img:'images/t7.jpg',edu:'BSc CSE, KUET',bio:'HSC ICT plus real programming: Python, web development and problem solving. Students build a portfolio project while covering the full board syllabus.',slots:['Sat 8:00 PM','Sun 9:00 PM','Tue 8:00 PM','Wed 9:00 PM','Fri 7:00 PM']},
{id:'ayesha',name:'Ayesha Siddiqua',subject:'Accounting',levels:['SSC','HSC'],rate:500,rating:4.8,reviews:129,lessons:860,exp:8,mode:'Online + Home',area:'Mohammadpur, Dhaka',lang:'Bangla · English',img:'images/t8.jpg',edu:'BBA & MBA Accounting, University of Dhaka',bio:'Business Studies specialist: Accounting, Finance and Management with journal-to-ledger clarity. My SSC/HSC students consistently score 90+ in Accounting.',slots:['Sat 3:00 PM','Sun 3:00 PM','Mon 6:00 PM','Wed 6:00 PM','Fri 11:00 AM']},
{id:'mahmud',name:'Mahmudul Karim',subject:'Mathematics',levels:['Primary','SSC'],rate:450,rating:4.7,reviews:98,lessons:720,exp:5,mode:'Home',area:'Sylhet',lang:'Bangla',img:'images/t9.jpg',edu:'BSc Mathematics, SUST',bio:'Friendly maths tutor for classes 4–10. I rebuild weak foundations first, then move to board-standard creative questions with parents updated every month.',slots:['Sat 10:00 AM','Sun 11:00 AM','Tue 5:00 PM','Thu 5:00 PM','Fri 3:00 PM']},
{id:'sadia',name:'Sadia Afrin',subject:'Physics',levels:['SSC','HSC'],rate:600,rating:4.9,reviews:167,lessons:1215,exp:6,mode:'Online',area:'Barishal',lang:'Bangla · English',img:'images/t10.jpg',edu:'BSc Physics, University of Barishal',bio:'Physics with experiments you can do at home and math tricks examiners love. Special focus on numerical problem speed for SSC and HSC board exams.',slots:['Sat 5:00 PM','Sun 6:00 PM','Mon 7:00 PM','Wed 7:00 PM','Thu 8:00 PM']},
{id:'hasan',name:'Hasan Mahmud',subject:'English',levels:['Primary','SSC'],rate:420,rating:4.7,reviews:87,lessons:640,exp:5,mode:'Online + Home',area:'Cumilla',lang:'Bangla · English',img:'images/t11.jpg',edu:'BA English, Cumilla University',bio:'Spoken English and school English for young learners. Fun, conversation-first lessons that build grammar naturally — parents get a progress note after every class.',slots:['Sat 9:00 AM','Sun 9:00 AM','Mon 5:00 PM','Tue 5:00 PM','Thu 6:00 PM']},
{id:'priya',name:'Priya Das',subject:'Chemistry',levels:['SSC','HSC'],rate:580,rating:4.8,reviews:138,lessons:1045,exp:7,mode:'Online',area:'Rangpur',lang:'Bangla · English',img:'images/t12.jpg',edu:'MSc Chemistry, Begum Rokeya University',bio:'Chemistry equations, periodic-table patterns and practical-exam preparation. I teach students to predict reactions instead of memorising them.',slots:['Fri 9:00 AM','Sat 4:00 PM','Sun 7:00 PM','Tue 7:00 PM','Wed 6:00 PM']}];
const SUBJECTS=[
{name:'Mathematics',tutors:342,from:400,img:'images/study.jpg',desc:'General & Higher Math for Primary to HSC, plus admission problem-solving labs.'},
{name:'Physics',tutors:218,from:500,img:'images/focus.jpg',desc:'Concept-first Physics with numerical speed training for boards and BUET admission.'},
{name:'Chemistry',tutors:196,from:480,img:'images/desk.jpg',desc:'Organic reaction maps, equations and practical preparation that actually sticks.'},
{name:'Biology',tutors:174,from:450,img:'images/group.jpg',desc:'Diagram mastery and medical-admission Biology from MBBS mentors.'},
{name:'English',tutors:388,from:380,img:'images/online.jpg',desc:'Grammar, writing, spoken English and IELTS band improvement.'},
{name:'Bangla',tutors:265,from:350,img:'images/hero.jpg',desc:'Reading fluency, grammar, literature and creative writing for every class.'},
{name:'ICT & Coding',tutors:142,from:600,img:'images/online.jpg',desc:'HSC ICT, Python and web development with real portfolio projects.'},
{name:'Accounting',tutors:118,from:420,img:'images/desk.jpg',desc:'Business Studies: Accounting, Finance and Management made crystal clear.'}];
const PACKAGES=[
{id:'trial',name:'Trial Lesson',lessons:1,price:0,per:'Free first lesson',feats:['One full 60-minute lesson','Meet your tutor before paying','Learning-level assessment','No card required']},
{id:'starter',name:'Starter Pack',lessons:8,price:3990,per:'8 lessons · save 12%',feats:['8 one-to-one lessons','Free rescheduling up to 6h before','Lesson notes & homework','Monthly parent progress report']},
{id:'pro',name:'Pro Pack',lessons:16,price:7190,per:'16 lessons · save 20%',pop:true,feats:['16 one-to-one lessons','Priority slot booking','Weekly mock tests','Direct tutor messaging','Monthly parent progress report']},
{id:'exam',name:'Exam Sprint',lessons:24,price:9990,per:'24 lessons · save 26%',feats:['24 intensive lessons','Board/admission question marathons','Answer-script checking','Daily doubt-clearing chat','Result guarantee review']}];
function tutorCard(t){
  const favs=store.get('favs',[]), cmp=store.get('compare',[]);
  return `<article class="card"><div class="photo"><img src="${t.img}" alt="${t.name}, ${t.subject} tutor">
  <span class="verified">✓ NID Verified</span>
  <button class="fav ${favs.includes(t.id)?'on':''}" onclick="toggleFav('${t.id}',this)" title="Save tutor" aria-label="Save tutor">♥</button></div>
  <div class="body"><div class="row"><span class="badge">${t.subject}</span>${t.levels.map(l=>`<span class="badge coral">${l}</span>`).join('')}</div>
  <h3>${t.name}</h3><p>${t.edu}</p>
  <div class="meta"><span class="stars">★★★★★</span><span>${t.rating} (${t.reviews})</span><span>${t.lessons.toLocaleString()} lessons</span><span>${t.exp} yrs exp</span></div>
  <div class="meta"><span>📍 ${t.area}</span><span>💻 ${t.mode}</span></div>
  <div class="row" style="margin-top:auto"><span class="price">${taka(t.rate)}<small>/hour</small></span><span class="spacer"></span>
  <button class="btn small ghost" onclick="toggleCompare('${t.id}')">${cmp.includes(t.id)?'✓ Comparing':'Compare'}</button>
  <a class="btn small" href="profile.html?id=${t.id}">View & book</a></div></div></article>`;
}
function toggleFav(id,btn){let f=store.get('favs',[]);if(f.includes(id)){f=f.filter(x=>x!==id);btn&&btn.classList.remove('on');toast('Removed from saved tutors')}else{f.push(id);btn&&btn.classList.add('on');toast('Tutor saved ♥')}store.set('favs',f)}
function toggleCompare(id){let c=store.get('compare',[]);if(c.includes(id))c=c.filter(x=>x!==id);else{if(c.length>=3){toast('Compare up to 3 tutors');return}c.push(id);toast('Added to compare')}store.set('compare',c);renderCompareBar();if(window.refreshTutors)refreshTutors()}
function renderCompareBar(){let b=$('#compare-bar');if(!b){b=document.createElement('div');b.id='compare-bar';b.className='compare-bar';document.body.appendChild(b)}
  const c=store.get('compare',[]);b.className='compare-bar'+(c.length?' show':'');
  b.innerHTML=`<span>${c.length} tutor${c.length>1?'s':''} to compare</span><a class="btn small coral" href="tutors.html#compare">Compare now</a><button class="btn small ghost" style="color:#fff;border-color:#fff" onclick="store.set('compare',[]);renderCompareBar();if(window.refreshTutors)refreshTutors()">Clear</button>`}
document.addEventListener('DOMContentLoaded',renderCompareBar);
