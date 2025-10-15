
function scrollTo(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
}


function openLoginMock(){
  const m = document.getElementById('loginModal');
  if(m){
    m.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
}
function closeLoginMock(){
  const m = document.getElementById('loginModal');
  if(m){
    m.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
}

document.getElementById('loginModal').addEventListener('click', (e)=>{
  if(e.target.id === 'loginModal') closeLoginMock();
});

document.getElementById('contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Message sent (demo). Replace with real backend to actually send messages.');
  e.target.reset();
});

document.getElementById('loginMockForm').addEventListener('submit',(e)=>{
  e.preventDefault();
  alert('This is a static mock login (visual only).');
  closeLoginMock();
});
