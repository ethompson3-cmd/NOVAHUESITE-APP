'use strict';
// Local browser demo only: do not store real client health,
// payment, or private employee data here.
const $ = id => document.getElementById(id);
const backdrop = $('backdrop');
const body = $('panel-body');
const keys = {
booking: 'novahue-demo-bookings',
inventory: 'novahue-demo-inventory',
employees: 'novahue-demo-employees',
schedule: 'novahue-demo-shifts',
feed: 'novahue-demo-posts',
gallery: 'novahue-demo-gallery',
records: 'novahue-demo-records',
expenses: 'novahue-demo-expenses'
};

function load(k) {
try {
return JSON.parse(localStorage.getItem(keys[k])) || [];
} catch {
return [];
}
}

function save(k,v) {
try {
localStorage.setItem(keys[k],JSON.stringify(v));
return true;
} catch {
console.error('Browser storage unavailable');
return false;
}
}

function escapeHTML(s) {
return String(s ?? '').replace(/[&<>"']/g,c=>({
'&':'&amp;',
'<':'&lt;',
'>':'&gt;',
'"':'&quot;',
"'":'&#39;'
}[c]));
}

function closeMenus() {
document.querySelectorAll('.dropdown').forEach(m=>m.classList.remove('open'));
document.querySelectorAll('.mode-toggle').forEach(b=>b.setAttribute('aria-expanded','false'));
}

document.querySelectorAll('.mode-toggle').forEach(btn=>btn.addEventListener('click',e=>{
e.stopPropagation();
const menu = document.querySelector(`#${btn.getAttribute('aria-controls')}`);
let open=menu.classList.contains('open');
closeMenus();
if(!open) {
menu.classList.add('open');
btn.setAttribute('aria-expanded','true');
}
}));

document.addEventListener('click',e=>{
if(!e.target.closest('.mode-item')) closeMenus();
});

document.addEventListener('keydown',e=>{
if(e.key==='Escape') {
closeMenus();
closePanel();
}
if(e.key==='Tab' && backdrop.classList.contains('open')) {
const items=[...backdrop.querySelectorAll('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])')]
.filter(x=>!x.disabled && x.getClientRects().length);
if(items.length) {
let first=items[0],last=items[items.length-1];
if(e.shiftKey && document.activeElement===first) {
e.preventDefault();
last.focus();
} else if(!e.shiftKey && document.activeElement===last) {
e.preventDefault();
first.focus();
}
}
}
});

let returnFocus=null;
function openPanel(title,markup,setup) {
returnFocus=document.activeElement;
closeMenus();
$('panel-title').textContent=title;
body.innerHTML=markup;
backdrop.hidden=false;
backdrop.classList.add('open');
document.body.style.overflow='hidden';
if(setup) setup();
$('close-panel').focus();
}

function closePanel() {
if(!backdrop.classList.contains('open')) return;
backdrop.classList.remove('open');
backdrop.hidden=true;
document.body.style.overflow='';
if(returnFocus && returnFocus.isConnected) returnFocus.focus();
}

$('close-panel').onclick=closePanel;
backdrop.addEventListener('click',e=>{
if(e.target===backdrop) closePanel();
});

function field(label,id,type='text',required=true) {
return `<label class="field"><span>${label}</span><input id="${id}" type="${type}" ${required?'required':''}></label>`;
}

function list(k,render) {
return load(k).map((x,i)=>`<div class="item">${render(x)} <button class="secondary" data-delete="${i}">Delete</button></div>`).join('') || '<p class="note">Nothing saved in this browser yet.</p>';
}

function deletions(k,rerender) {
body.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{
let a=load(k);
a.splice(Number(b.dataset.delete),1);
save(k,a);
rerender();
});
}
function booking() {
const render=()=>openPanel('Appointment Booking',`
<p class="note">Demo bookings are stored only in this browser. They do not reserve a real appointment.</p>
<form id="booking-form">
${field('Name','b-name')}
${field('Date','b-date','date')}
${field('Time','b-time','time')}
<label class="field"><span>Service</span>
<select id="b-service">
<option>Haircut</option>
<option>Hair Color</option>
<option>Highlights</option>
<option>Consultation</option>
<option>Other</option>
</select>
</label>
<button class="primary">Save Demo Booking</button>
</form>
<h3>Saved Appointments</h3>
${list('booking',x=>`<strong>${escapeHTML(x.name)}</strong><p>${escapeHTML(x.date)} at ${escapeHTML(x.time)} — ${escapeHTML(x.service)}</p>`)}
`,()=>{
$('b-date').min=new Date().toISOString().slice(0,10);
$('booking-form').onsubmit=e=>{
e.preventDefault();
let x={
name:$('b-name').value.trim(),
date:$('b-date').value,
time:$('b-time').value,
service:$('b-service').value
};
if(!x.name||!x.date||!x.time) return;
save('booking',[...load('booking'),x]);
render();
};
deletions('booking',render);
});
render();
}

function client() {
openPanel('Client Information',`
<p class="note">Privacy notice: This demo does not securely store personal or medical information. Do not enter real client allergies, medications, or other sensitive details.</p>
<form id="client-form">
${field('Name (use a fictional name for testing)','c-name')}
${field('Email (demo only)','c-email','email',false)}
${field('Phone (demo only)','c-phone','tel',false)}
<button class="primary">Save Demo Contact</button>
</form>
<p id="client-message" role="status"></p>
`,()=>{
$('client-form').onsubmit=e=>{
e.preventDefault();
const name=$('c-name').value.trim();
if(!name) return;
$('client-message').textContent=`Demo contact ${name} entered. Sensitive client information is not stored.`;
$('client-form').reset();
};
});
}

function gallery() {
openPanel('Capture Your Prism — Photo Gallery',`
<p class="note">Choose hairstyle photos to preview. Photos stay on your device and are not uploaded.</p>
<label class="photo-picker" for="photo-upload">Choose a Photo</label>
<input class="visually-hidden-file" type="file" id="photo-upload" accept="image/*" multiple aria-describedby="photo-feedback">
<p id="photo-feedback" role="status">No photos selected yet.</p>
<div id="gallery-images" class="actions"></div>
`,()=>{
$('photo-upload').onchange=e=>{
let count=0;
for(const f of e.target.files) {
if(!f.type.startsWith('image/')) continue;
const url=URL.createObjectURL(f);
const img=document.createElement('img');
img.src=url;
img.alt='Selected hairstyle photo: '+f.name;
img.className='thumb';
img.onload=()=>URL.revokeObjectURL(url);
$('gallery-images').append(img);
count++;
}
$('photo-feedback').textContent=count?`${count} photo(s) selected.`:'No photos selected yet.';
};
});
}
function calculator() {
openPanel('Hair Color Formula Calculator', `
<p class="note">Mixing math only. Always follow manufacturer directions.</p>
${field('Color amount (grams)', 'color-g', 'number')}
${field('Developer ratio', 'dev-ratio', 'number')}
<button class="primary" id="calculate" type="button">Calculate</button>
<p id="calc-result" role="status"></p>

<section id="calculator-swatch-board">
<h3>Color Swatch Board</h3>

<label for="swatch-brand">Color line</label>
<select id="swatch-brand" style="width:100%; min-height:44px; font-size:16px; background:white; color:#32135d;">
</select>

<label for="swatch-shade">Shade</label>
<select id="swatch-shade" style="width:100%; min-height:44px; font-size:16px; background:white; color:#32135d;">
</select>

<a id="swatch-chart" target="_blank" rel="noopener">
View official shade chart
</a>

<figure>
<div id="swatch-preview" style="width:100%; height:80px; border:1px solid currentColor; border-radius:8px;"></div>
<figcaption id="swatch-caption"></figcaption>
<p>Approximate screen color</p>
</figure>

<button class="primary" id="swatch-add" type="button">
Add to Palette
</button>

<h3>My Palette</h3>
<p id="swatch-status" role="status">
Choose a shade to start your palette.
</p>
<ul id="swatch-palette"></ul>
</section>
`, () => {
$('color-g').min = '0.01';
$('color-g').step = 'any';
$('dev-ratio').min = '0.01';
$('dev-ratio').step = 'any';
$('dev-ratio').value = '2';

$('calculate').onclick = () => {
const c = Number($('color-g').value);
const r = Number($('dev-ratio').value);

$('calc-result').textContent =
c > 0 && r > 0
? `Use ${c.toFixed(1)} g color + ${(c*r).toFixed(1)} g developer = ${(c*(1+r)).toFixed(1)} g total.`
: 'Enter positive numbers for both fields.';
};

// Homework 7: DOM Color Swatch Board

const colorLines = {
'Redken Shades EQ': {
chart: 'https://www.redkenpro.com/education/shade-charts',
shades: [
{code:'09V', name:'Platinum Ice', color:'#dfd5ce'},
{code:'09N', name:'Cafe au Lait', color:'#cdb69b'},
{code:'08N', name:'Mojave', color:'#b69a80'},
{code:'07N', name:'Mirage', color:'#9d8068'}
]
},
'Joico LumiShine Demi-Liquid': {
chart: 'https://www.joico.com/wp-content/uploads/2024/09/lumishine-swatch-chart.pdf',
shades: [
{code:'9NV', name:'Natural Violet', color:'#cbbdb3'},
{code:'6NC', name:'Natural Copper', color:'#976349'},
{code:'6NG', name:'Natural Gold', color:'#967552'},
{code:'10NWB', name:'Natural Warm Beige', color:'#e4cfb5'}
]
}
};

const brand = $('swatch-brand');
const shade = $('swatch-shade');
const palette = $('swatch-palette');

function selectedShade() {
return colorLines[brand.value].shades[shade.selectedIndex];
}

function previewShade() {
const selected = selectedShade();

$('swatch-preview').style.backgroundColor = selected.color;

$('swatch-caption').textContent =
selected.code + ' - ' + selected.name;
}

function populateShades() {
shade.replaceChildren();

colorLines[brand.value].shades.forEach(item => {
const option = document.createElement('option');

option.value = item.code;
option.textContent = item.code + ' - ' + item.name;

shade.appendChild(option);
});

$('swatch-chart').href = colorLines[brand.value].chart;

previewShade();
}

Object.keys(colorLines).forEach(name => {
const option = document.createElement('option');

option.value = name;
option.textContent = name;

brand.appendChild(option);
});

brand.addEventListener('change', populateShades);
shade.addEventListener('change', previewShade);

populateShades();

$('swatch-add').addEventListener('click', () => {
const selected = selectedShade();

const item = document.createElement('li');
const chip = document.createElement('span');
const remove = document.createElement('button');

chip.style.display = 'inline-block';
chip.style.width = '24px';
chip.style.height = '24px';
chip.style.marginRight = '10px';
chip.style.border = '1px solid currentColor';
chip.style.borderRadius = '5px';
chip.style.backgroundColor = selected.color;

chip.setAttribute('aria-hidden', 'true');

const label = brand.value + ' - ' +
selected.code + ' ' + selected.name;

remove.type = 'button';
remove.className = 'secondary';
remove.textContent = 'Remove';
remove.style.marginLeft = '10px';

remove.setAttribute('aria-label', 'Remove ' + label);

remove.addEventListener('click', () => {
item.remove();

$('swatch-status').textContent =
'Swatch removed. Palette contains ' +
palette.children.length + ' swatches.';

$('swatch-add').focus();
});

item.style.marginBottom = '12px';

item.appendChild(chip);
item.appendChild(document.createTextNode(label));
item.appendChild(remove);

palette.appendChild(item);

$('swatch-status').textContent =
'Swatch added. Palette contains ' +
palette.children.length + ' swatches.';
});
});
}


 function scanner() {
openPanel('Ingredient Scanner',`
<p class="note">This is a manual ingredient search demo, not a verified product barcode scanner or safety assessment.</p>
${field('Paste an ingredient list','ingredient-list')}
<button class="primary" id="scan">Find Common Ingredients</button>
<div id="scan-results" role="status"></div>
`,()=>{
$('scan').onclick=()=>{
let text=$('ingredient-list').value.toLowerCase();
let terms=['water','glycerin','dimethicone','fragrance','parfum','alcohol denat','hydrogen peroxide','ammonia','ppd','panthenol','citric acid'];
let found=terms.filter(t=>text.includes(t));
$('scan-results').textContent=found.length?
`Found: ${found.join(', ')}. This is not an allergy or product-safety determination.`:
'No listed example ingredients matched. This does not mean the product is safe.';
};
});
}

function genericRecords(k,title,fields) {
const render=()=>openPanel(title,`
<p class="note">Browser-only demo. Use fictional names and non-sensitive details; not suitable for real client or employee records.</p>
<form id="generic-form">
${fields.map((f,i)=>field(f,'f'+i)).join('')}
<button class="primary">Save Demo Entry</button>
</form>
<h3>Saved Entries</h3>
${list(k,x=>fields.map((f,i)=>`<p><strong>${escapeHTML(f)}:</strong> ${escapeHTML(x[i])}</p>`).join(''))}
`,()=>{
$('generic-form').onsubmit=e=>{
e.preventDefault();
const x=fields.map((_,i)=>$('f'+i).value.trim());
if(x.some(v=>!v)) return;
save(k,[...load(k),x]);
render();
};
deletions(k,render);
});
render();
}

function feed() {
const render=()=>openPanel('Prism Feed',`
<p class="note">Local demo feed. Posts stay in this browser; no public sharing or account system is connected.</p>
<form id="post-form">
<label class="field"><span>What's on your mind?</span><textarea id="post-text" required></textarea></label>
<button class="primary">Post</button>
</form>
<h3>Posts</h3>
${list('feed',x=>`<p>${escapeHTML(x.text)}</p><small>${escapeHTML(x.date)}</small>`)}
`,()=>{
$('post-form').onsubmit=e=>{
e.preventDefault();
let text=$('post-text').value.trim();
if(!text) return;
save('feed',[{text,date:new Date().toLocaleString()},...load('feed')]);
render();
};
deletions('feed',render);
});
render();
}

function reports() {
let bookings=load('booking'),inv=load('inventory'),shifts=load('schedule');
openPanel('Reports',`
<p class="note">Demo data from this browser only.</p>
<div class="item">Appointments: <strong>${bookings.length}</strong></div>
<div class="item">Inventory entries: <strong>${inv.length}</strong></div>
<div class="item">Scheduled shifts: <strong>${shifts.length}</strong></div>
<button class="secondary" id="export-report">Download CSV Summary</button>
`,()=>{
$('export-report').onclick=()=>{
let csv=`Metric,Count\nAppointments,${bookings.length}\nInventory,${inv.length}\nShifts,${shifts.length}\n`;
download('novahue-demo-report.csv',csv,'text/csv');
};
});
}

function download(name,data,type) {
const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type}));
a.href=url;
a.download=name;
a.click();
setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function taxes() {
const render=()=>openPanel('Tax Information — Expense Tracker',`
<p class="note">Demo bookkeeping only, not tax advice. Do not enter sensitive financial or taxpayer information.</p>
<form id="expense-form">
${field('Expense description','expense-name')}
${field('Amount ($)','expense-amount','number')}
<button class="primary">Add Expense</button>
</form>
<h3>Expenses</h3>
${list('expenses',x=>`<strong>${escapeHTML(x.name)}</strong>: $${Number(x.amount).toFixed(2)}`)}
<p><strong>Total: $${load('expenses').reduce((n,x)=>n+Number(x.amount||0),0).toFixed(2)}</strong></p>
`,()=>{
$('expense-amount').min='0.01';
$('expense-amount').step='0.01';
$('expense-form').onsubmit=e=>{
e.preventDefault();
let name=$('expense-name').value.trim(),amount=Number($('expense-amount').value);
if(!name||amount<=0) return;
save('expenses',[...load('expenses'),{name,amount}]);
render();
};
deletions('expenses',render);
});
render();
}

function education() {
openPanel('Stylist Education',`
<p>Explore professional learning topics:</p>
<div class="item"><strong>Color theory</strong><p>Levels, underlying pigment, tone, and formulation fundamentals.</p></div>
<div class="item"><strong>Consultations</strong><p>Goals, hair history, strand testing, and realistic maintenance plans.</p></div>
<div class="item"><strong>Salon operations</strong><p>Inventory, appointment scheduling, and client communication.</p></div>
<p class="note">Educational course videos and CE-credit verification require a future content platform.</p>
`);
}

function cash() {
openPanel('Cash Counter',`
<p class="note">Count cash denominations; nothing is sent to a bank or payment system.</p>
<form id="cash-form">
${[100,50,20,10,5,1].map(n=>field(`$${n} bills`,`bill-${n}`,'number',false)).join('')}
${[.25,.10,.05,.01].map((n,i)=>field(`${Math.round(n*100)}¢ coins`,`coin-${i}`,'number',false)).join('')}
<button class="primary">Calculate Total</button>
</form>
<p id="cash-total" role="status"></p>
`,()=>{
$('cash-form').onsubmit=e=>{
e.preventDefault();
let total=[100,50,20,10,5,1].reduce((a,n)=>a+n*Math.max(0,Number($(`bill-${n}`).value)||0),0)
+[.25,.10,.05,.01].reduce((a,n,i)=>a+n*Math.max(0,Number($(`coin-${i}`).value)||0),0);
$('cash-total').textContent = 'Total: $' + total.toFixed(2);
};
});
}

'use strict';

// Nova Hue Feature Navigation
const features = {
booking: booking,
client: client,
gallery: gallery,
calculator: calculator,
scanner: scanner,
records: () => genericRecords(
'records',
'Client Records',
['Client Name', 'Service', 'Notes']
),
inventory: () => genericRecords(
'inventory',
'Inventory Tracking',
['Product', 'Quantity']
),
education: education,
feed: feed,
cash: cash,
schedule: () => genericRecords(
'schedule',
'Employee Scheduling',
['Employee', 'Date', 'Shift']
),
employees: () => genericRecords(
'employees',
'Employee Information',
['Employee Name', 'Position']
),
taxes: taxes,
reports: reports
};

document.querySelectorAll('[data-feature]').forEach(button => {
button.addEventListener('click', () => {
const feature = features[button.dataset.feature];
if (feature) feature();
});
});

$('open-gallery').addEventListener('click', gallery);

$('get-started').addEventListener('click', () => {
openPanel('Get Started', `
<p>Choose how you want to use Nova Hue.</p>
<button class="primary" id="start-client">
Client
</button>
<button class="primary" id="start-stylist">
Stylist
</button>
<button class="primary" id="start-manager">
Manager
</button>
`, () => {
$('start-client').onclick = booking;
$('start-stylist').onclick = calculator;
$('start-manager').onclick = reports;
});
});

$('store-status-btn').addEventListener('click', () => {
const status = $('status-text');
const isOpen = status.textContent.trim() === 'OPEN';
$('store-status-btn').innerHTML = isOpen
? '🔴 <span id="status-text">CLOSED</span>'
: '🟢 <span id="status-text">OPEN</span>';
});
// Open features from Features page links
function openFeatureFromHash() {
const name = window.location.hash.slice(1);

if (Object.hasOwn(features, name)) {
features[name]();
}
}

window.addEventListener('hashchange', openFeatureFromHash);
openFeatureFromHash();
