// ===== Sidebar Navigation =====
const sidebarItems = document.querySelectorAll('.sidebar h2');
const sections = document.querySelectorAll('section');
function showSection(id){
  sections.forEach(s=>s.style.display='none');
  document.getElementById(id).style.display='block';
  sidebarItems.forEach(h=>h.classList.remove('active'));
  document.querySelector(`.sidebar h2[data-section="${id}"]`).classList.add('active');
}
sidebarItems.forEach(item=>{ item.addEventListener('click',()=>showSection(item.dataset.section)); });
showSection('grade-section');

// ===== Score System =====
// let score=0,level=1;
// function updateScore(pts){
//   score+=pts;
//   while(score>=level*100){ score-=level*100; level++; /* No alert */ }
//   const scoreboard=document.getElementById('scoreboard');
//   scoreboard.style.display='block'; // Show scoreboard after first points
//   scoreboard.textContent=`Score: ${score} | Level: ${level}`;
// }

// ===== Knowledge Test =====
function calculateGrade(){
  const marks=[1,2,3,4,5].map(i=>Number(document.getElementById('m'+i).value));
  if(marks.some(isNaN)){ return; }
  let avg=marks.reduce((a,b)=>a+b,0)/marks.length;
  let grade='', pts=0;
  if(avg>=90){ grade='A ⭐⭐⭐'; pts=50; }
  else if(avg>=75){ grade='B ⭐⭐'; pts=40; }
  else if(avg>=50){ grade='C ⭐'; pts=30; }
  else{ grade='F ❌ Retry!'; pts=0; }
  document.getElementById('result').innerText=`Average: ${avg.toFixed(2)} | Grade: ${grade} | Points: ${pts}`;
  updateScore(pts);
}

// ===== Study Missions =====
let subjects=[{name:'Math',hours:45},{name:'Physics',hours:30},{name:'Chemistry',hours:50}];
const renderSubjects=arr=>{
  const container=document.getElementById('subjects-list'); container.innerHTML='';
  arr.forEach(({name,hours},idx)=>{
    const div=document.createElement('div'); div.className='chip';
    div.innerHTML=`<span>${name} | Hours: ${hours}</span><button class='alt' data-remove='${idx}'>Remove</button>`;
    container.appendChild(div);
  });
};
renderSubjects(subjects);
document.getElementById('add-subject').addEventListener('click',()=>{
  const name=document.getElementById('new-subject').value.trim();
  const hours=Number(document.getElementById('new-hours').value);
  if(!name||isNaN(hours)){ return; }
  subjects.push({name,hours}); document.getElementById('new-subject').value=''; document.getElementById('new-hours').value='';
  renderSubjects(subjects);
});
// 
document.getElementById('show-names').addEventListener('click',()=>renderSubjects(subjects));
document.getElementById('filter-40').addEventListener('click',()=>{ renderSubjects(subjects.filter(s=>s.hours>40)); updateScore(10); });
document.getElementById('total-hours').addEventListener('click',()=>alert('Total hours: '+subjects.reduce((a,b)=>a+b.hours,0)));
  document.getElementById('subjects-list').addEventListener('click', e=>{
  const btn=e.target.closest('[data-remove]');
  if(btn){ subjects.splice(Number(btn.dataset.remove),1); renderSubjects(subjects); updateScore(5);}
});

// ===== Study Buddies =====
document.getElementById('load-users').addEventListener('click', async()=>{
  const output=document.getElementById('users-output'); 
  output.innerHTML='Loading...';
  try{
    const res=await fetch('https://jsonplaceholder.typicode.com/users'); 
    const users=await res.json();
    output.innerHTML='';
    users.forEach(u=>{
      const div=document.createElement('div'); 
      div.className='user-card';
      div.innerHTML = `<span class="name">${u.name}</span> | <span class="email">${u.email}</span> | <span class="city">${u.address.city}</span>`;
      div.addEventListener('click',()=>{ updateScore(10); }); // No alert
      output.appendChild(div);
    });
  }catch(e){ output.innerHTML='Failed to load buddies'; }
});

// ===== Quotes =====
// 

const quotes = ["Keep going!", "Never give up!", "Study smart, not hard!", "Every day counts!"];
const fonts = ["Arial, sans-serif", "Georgia, serif", "'Courier New', monospace", "'Lucida Console', monospace", "'Comic Sans MS', cursive"];
const colors = ["#45a29e", "#ff4757", "#ffa502", "#1e90ff", "#2ed573", "#e84393"];
const fontSizes = ["16px", "18px", "20px", "22px", "24px", "26px", "28px"];

// Change quote button
document.getElementById('change-quote').addEventListener('click', () => {
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote-box').textContent = q;
    updateScore(5); // Assuming you already have this function
});

// Change font, color & size button
document.getElementById('change-style').addEventListener('click', () => {
    const f = fonts[Math.floor(Math.random() * fonts.length)];
    const c = colors[Math.floor(Math.random() * colors.length)];
    const s = fontSizes[Math.floor(Math.random() * fontSizes.length)];
    const box = document.getElementById('quote-box');
    box.style.fontFamily = f;
    box.style.color = c;
    box.style.fontSize = s;
});

// ===== Quests =====
document.getElementById('add-todo').addEventListener('click',()=>{
  const val=document.getElementById('todo-input').value.trim();
  if(!val) return;
  const li=document.createElement('li'); li.textContent=val;
  const btn=document.createElement('button'); btn.textContent='Remove'; btn.className='alt';
  btn.addEventListener('click',()=>{ li.remove(); updateScore(5); });
  li.appendChild(btn);
  document.getElementById('todo').appendChild(li);
  document.getElementById('todo-input').value=''; updateScore(10);
});

// ===== Typing Challenge =====
const keyInput=document.getElementById('key-input'); const savedNotes=document.getElementById('saved-notes');
keyInput.addEventListener('keydown', e=>{
  if(e.key==='Enter'){ const note=document.createElement('p'); note.textContent='Mission: '+keyInput.value;
    savedNotes.appendChild(note); updateScore(10); keyInput.value=''; } else { savedNotes.textContent=`Last key pressed: ${e.key}`; }
});

 const gallery = document.getElementById("gallery");
  const overlay = document.getElementById("overlay");
  const overlayImg = document.getElementById("overlay-img");
  const overlayTitle = document.getElementById("overlay-title");
  const closeBtn = document.getElementById("close-btn");

  // Show overlay on image click
  gallery.addEventListener("click", e => {
    const img = e.target.closest("img");
    if(!img) return;
    overlayImg.src = img.dataset.large;
    overlayTitle.textContent = img.dataset.title;
    overlay.style.display = "flex";
  });

  // Close overlay
  closeBtn.addEventListener("click", () => overlay.style.display = "none");
  overlay.addEventListener("click", e => {
    if(e.target === overlay) overlay.style.display = "none";
  });