const items = [
  ['Rani silk kurta set','festive',2499,'#a3174f','#e9a23b'],
  ['Marigold anarkali','festive',3199,'#e9a23b','#a3174f'],
  ['Cotton daily kurti','daily',899,'#0f4c4a','#8cc7b5'],
  ['Printed co-ord set','daily',1499,'#d9688f','#f6c6a8'],
  ['Wine evening gown','party',2999,'#4a0f2b','#b4456f'],
  ['Sequin saree','party',3499,'#2a1f5c','#c98bb9']
];
const $ = s => document.querySelector(s);
let count = 0, timer;

function toast(msg){
  $('#toast').textContent = msg;
  $('#toast').classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => $('#toast').classList.remove('show'), 2000);
}

function show(filter){
  $('#products').innerHTML = items
    .map((p,i) => ({p,i}))
    .filter(({p}) => filter === 'all' || p[1] === filter)
    .map(({p,i}) => `<article class="card">
      <div class="pic" style="background-image:url('images/product${i+1}.jpg'),linear-gradient(160deg,${p[3]},${p[4]})"></div>
      <h3>${p[0]}</h3>
      <div class="row"><span>&#8377;${p[2].toLocaleString('en-IN')}</span><button class="add">Add to bag</button></div>
    </article>`).join('');
  document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('on', b.dataset.f === filter));
}

$('#products').addEventListener('click', e => {
  if(e.target.matches('.add')){ $('#count').textContent = ++count; toast('Added to bag'); }
});
document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => show(b.dataset.f));
document.querySelectorAll('[data-pick]').forEach(a => a.onclick = () => show(a.dataset.pick));
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
$('#nav').onclick = () => $('#nav').classList.remove('open');
$('#join').onsubmit = e => { e.preventDefault(); toast('This is a demo form. Connect it to save emails.'); e.target.reset(); };
$('#year').textContent = new Date().getFullYear();
show('all');
