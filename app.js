/* Minimal frontend wiring for demo */
const signin = document.getElementById('signin');
const signup = document.getElementById('signup');
const authDiv = document.getElementById('auth');
const appDiv = document.getElementById('app');
const postsDiv = document.getElementById('posts');
const themeToggle = document.getElementById('themeToggle');

themeToggle.onclick = ()=>{ document.body.classList.toggle('dark'); themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙'; }

signin.onclick = async ()=>{ authDiv.style.display='none'; appDiv.style.display='block'; loadPosts(); }
signup.onclick = async ()=>{ authDiv.style.display='none'; appDiv.style.display='block'; loadPosts(); }

async function loadPosts(){
  try {
    const res = await fetch('/api/posts');
    const posts = await res.json();
    postsDiv.innerHTML = posts.map(p=>`<div class="card post"><div><strong>${p.author||p.authorName||'User'}</strong></div><img src="${p.imageUrl||p.image||''}" alt=""><p>${p.caption||''}</p></div>`).join('');
  } catch(e){ console.error(e); postsDiv.innerHTML='<p>No posts (offline demo)</p>' }
}
