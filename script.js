/* QR Studio – vanilla JS. Libraries: QRCodeStyling + jsPDF (CDN, with fallback), Lucide icon shapes inlined. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
document.documentElement.classList.add('js');

/* ---------- Icons (Lucide, ISC) ---------- */
const ICONS = {
 'qr-code':'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
 type:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
 wifi:'<path d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.86a10 10 0 0 1 14 0M8.5 16.43a5 5 0 0 1 7 0"/>',
 mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
 sms:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
 download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
 'rotate-ccw':'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5"/>',
 'chevron-down':'<path d="m6 9 6 6 6-6"/>', check:'<path d="M20 6 9 17l-5-5"/>',
 alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
 palette:'<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>',
 droplet:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
 image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
 frame:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
 sparkles:'<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
 bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
 printer:'<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"/>',
 upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 'arrow-up-right':'<path d="M7 7h10v10M7 17 17 7"/>',
 history:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M12 7v5l4 2"/>',
 scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
 layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83zM22 17.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
 zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
 heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
 camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
 trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const hydrate = r => r.querySelectorAll('[data-icon]').forEach(e => { e.innerHTML = icon(e.dataset.icon); });

/* ---------- Validation + payload helpers ---------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const normUrl = s => {
  s = s.trim(); if (!s) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = 'https://' + s;
  try { const u = new URL(s);
    if (!/^https?:$/.test(u.protocol)) return null;
    if (!(u.hostname.includes('.') || u.hostname === 'localhost') || /\s/.test(u.hostname)) return null;
    return u.href === s + '/' && !/\/$/.test(s) ? s : u.href;
  } catch { return null; }
};
const normPhone = s => { const t = s.replace(/[\s().-]/g, ''); return /^\+?\d{6,15}$/.test(t) ? t : null; };
const wifiEsc = s => s.replace(/([\\;,:"])/g, '\\$1');
const vEsc = s => s.replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n');
const q = o => Object.entries(o).filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
const num = (s, lo, hi) => { const n = Number(s); return s.trim() !== '' && isFinite(n) && n >= lo && n <= hi; };
const F = (id, label, o = {}) => ({ id, label, kind: 'text', ...o });

/* Each type: fields (with optional check → error string) + build(values) → payload string */
const TYPES = {
 url:{ label:'URL / Website', icon:'globe', fields:[F('u','Website URL',{req:1,ph:'https://example.com',check:v=>normUrl(v)?'':'Enter a valid web address, e.g. https://example.com'})], build:v=>normUrl(v.u) },
 text:{ label:'Plain Text', icon:'type', fields:[F('t','Text content',{req:1,kind:'textarea',ph:'Type or paste any text',check:v=>v.length>2000?'Keep text under 2,000 characters':''})], build:v=>v.t },
 wifi:{ label:'Wi-Fi', icon:'wifi', fields:[
   F('ssid','Network name (SSID)',{req:1,ph:'MyNetwork',check:v=>v.length>32?'SSID is at most 32 characters':''}),
   F('sec','Security',{kind:'select',half:1,opts:[['WPA','WPA / WPA2 / WPA3'],['WEP','WEP'],['nopass','None']]}),
   F('pass','Password',{half:1,ph:'Network password',skip:v=>v.sec==='nopass',check:(x,v)=>v.sec==='nopass'?'':!x?'Password is required for secured networks':v.sec==='WPA'&&(x.length<8||x.length>63)?'WPA passwords are 8–63 characters':v.sec==='WEP'&&![5,10,13,26].includes(x.length)?'WEP keys are 5 or 13 characters (10 or 26 in hex)':''}),
   F('hid','Hidden network',{kind:'checkbox'})],
   build:v=>`WIFI:T:${v.sec};S:${wifiEsc(v.ssid)};${v.sec==='nopass'?'':`P:${wifiEsc(v.pass)};`}${v.hid?'H:true;':''};` },
 email:{ label:'Email', icon:'mail', fields:[F('to','Email address',{req:1,ph:'name@example.com',check:v=>EMAIL.test(v.trim())?'':'Enter a valid email address'}),F('sub','Subject',{ph:'Hello'}),F('body','Message',{kind:'textarea',ph:'Optional message'})],
   build:v=>{const s=q({subject:v.sub,body:v.body});return `mailto:${v.to.trim()}${s?'?'+s:''}`;} },
 phone:{ label:'Phone Number', icon:'phone', fields:[F('p','Phone number',{req:1,ph:'+1 555 123 4567',check:v=>normPhone(v)?'':'Use 6–15 digits, optionally starting with +'})], build:v=>'tel:'+normPhone(v.p) },
 sms:{ label:'SMS', icon:'sms', fields:[F('p','Phone number',{req:1,ph:'+1 555 123 4567',check:v=>normPhone(v)?'':'Use 6–15 digits, optionally starting with +'}),F('m','SMS message',{kind:'textarea',ph:'Optional pre-filled message'})],
   build:v=>`sms:${normPhone(v.p)}${v.m?'?body='+encodeURIComponent(v.m):''}` },
 vcard:{ label:'vCard / Contact', icon:'user', fields:[
   F('n','Full name',{req:1,ph:'Ada Lovelace'}),
   F('p','Phone number',{half:1,ph:'+44 20 7946 0958',check:v=>!v||normPhone(v)?'':'Use 6–15 digits, optionally starting with +'}),
   F('e','Email',{half:1,ph:'ada@example.com',check:v=>!v||EMAIL.test(v.trim())?'':'Enter a valid email address'}),
   F('o','Organization',{half:1,ph:'Analytical Engines Ltd'}),
   F('w','Website',{half:1,ph:'example.com',check:v=>!v||normUrl(v)?'':'Enter a valid web address'}),
   F('a','Address',{ph:'12 St James’s Square, London'})],
   build:v=>{const p=v.n.trim().split(/\s+/),fam=p.length>1?p.pop():'';
    return ['BEGIN:VCARD','VERSION:3.0',`N:${vEsc(fam)};${vEsc(p.join(' '))};;;`,`FN:${vEsc(v.n.trim())}`,
      v.o&&`ORG:${vEsc(v.o)}`,v.p&&`TEL;TYPE=CELL:${normPhone(v.p)}`,v.e&&`EMAIL:${v.e.trim()}`,v.w&&`URL:${normUrl(v.w)}`,v.a&&`ADR;TYPE=WORK:;;${vEsc(v.a)};;;;`,'END:VCARD'].filter(Boolean).join('\r\n');} },
 geo:{ label:'Location', icon:'pin', fields:[F('lat','Latitude',{req:1,half:1,ph:'37.7749',check:v=>num(v,-90,90)?'':'Between −90 and 90'}),F('lng','Longitude',{req:1,half:1,ph:'-122.4194',check:v=>num(v,-180,180)?'':'Between −180 and 180'})], build:v=>`geo:${+v.lat},${+v.lng}` },
 wa:{ label:'WhatsApp', icon:'chat', fields:[
   F('cc','Country code',{req:1,half:1,ph:'1',pre:'+',check:v=>/^\d{1,3}$/.test(v.replace(/^\+/,''))?'':'1–3 digits, e.g. 44'}),
   F('p','Phone number',{req:1,half:1,ph:'5551234567',check:(x,v)=>{const d=(v.cc.replace(/\D/g,'')+x.replace(/\D/g,''));return /^[\d\s().-]+$/.test(x)&&d.length>=7&&d.length<=15?'':'Total number must be 7–15 digits';}}),
   F('m','Pre-filled message',{kind:'textarea',ph:'Optional'})],
   build:v=>{const d=v.cc.replace(/\D/g,'')+v.p.replace(/\D/g,'').replace(/^0+/,'');return `https://wa.me/${d}${v.m?'?text='+encodeURIComponent(v.m):''}`;} }
};
const errorsFor = (type, vals) => {
  const out = {};
  TYPES[type].fields.forEach(f => {
    if (f.kind === 'checkbox' || (f.skip && f.skip(vals))) return;
    const x = (vals[f.id] || '').toString();
    if (f.req && !x.trim()) out[f.id] = 'This field is required';
    else if (f.check && x.trim() !== '' || (f.check && f.id === 'pass')) { const m = f.check(x, vals); if (m) out[f.id] = m; }
  });
  return out;
};
const payloadFor = (type, vals) => Object.keys(errorsFor(type, vals)).length ? null : TYPES[type].build(vals);

/* ---------- State ---------- */
const DEF = { fg:'#000000', bg:'#ffffff', transp:false, size:320, ec:'M' };
const DD = () => ({ dot:'square', ef:'square', eb:'square', eyeOn:false, efc:'#000000', ebc:'#000000', gm:'solid', c1:'#4F46E5', c2:'#EC4899', rot:45, margin:10,
  logo:null, logoSize:28, logoMargin:6, logoClear:true, fr:'none', frText:'Scan Me', frFs:22, frW:'700', frTc:'#FFFFFF', frBg:'#111827', frBc:'#111827', frR:18, frPad:16, tpl:'Classic Black' });
const S = { type:'url', vals:{}, touched:{}, ...DEF, d:DD(), fmt:'png', qual:'std', lib:'loading', payload:null, mm:50, mar:10, page:'fit' };
Object.keys(TYPES).forEach(k => S.vals[k] = {});
S.vals.url.u = 'https://example.com'; S.vals.wifi.sec = 'WPA';
const EC = [['L','Low','7%'],['M','Medium','15%'],['Q','Quartile','25%'],['H','High','30%']];
const DOTS = [['square','Square'],['dots','Dots'],['rounded','Rounded'],['extra-rounded','Extra Rounded'],['classy','Classy'],['classy-rounded','Classy Rounded']];
const EFS = [['square','Square'],['circle','Circle'],['rounded','Rounded']], EBS = [['square','Square'],['circle','Circle']];
const EFMAP = { square:'square', circle:'dot', rounded:'extra-rounded' }, EBMAP = { square:'square', circle:'dot' };
const FRAMES = ['Scan Me','Scan to Connect','Scan Here','Follow Us','Visit Our Website','Download Our App'];
/* name, foreground, background, design overrides. Every color pair keeps dark-on-light contrast except Dark Mode and Neon (inverted; the app warns). */
/* Built-in "QR" badge logo (circular gradient), used by the default Studio Gradient design */
const BADGE = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B5CF6"/><stop offset="1" stop-color="#2563EB"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="#fff"/><circle cx="32" cy="32" r="27" fill="url(#g)"/><text x="32" y="33" text-anchor="middle" dominant-baseline="central" font-family="Inter,Arial,Helvetica,sans-serif" font-weight="800" font-size="24" fill="#fff">QR</text></svg>');
const TPL = [
 ['Studio Gradient','#7C3AED','#ffffff',{dot:'rounded',gm:'linear',c1:'#7C3AED',c2:'#2563EB',rot:45,ef:'rounded',eb:'circle',logo:BADGE,logoSize:24,logoMargin:4,logoClear:true}],
 ['Classic Black','#000000','#ffffff',{}],
 ['Ocean Blue','#0369A1','#ffffff',{dot:'rounded',gm:'linear',c1:'#0284C7',c2:'#1D4ED8',rot:45,ef:'rounded',eb:'circle',eyeOn:true,efc:'#1E40AF',ebc:'#0284C7'}],
 ['Royal Purple','#5B21B6','#ffffff',{dot:'extra-rounded',gm:'linear',c1:'#7C3AED',c2:'#4F46E5',rot:135,ef:'rounded',eb:'circle',eyeOn:true,efc:'#5B21B6',ebc:'#7C3AED'}],
 ['Sunset Gradient','#C2410C','#ffffff',{dot:'dots',gm:'linear',c1:'#EA580C',c2:'#BE185D',rot:90,ef:'circle',eb:'circle',eyeOn:true,efc:'#C2410C',ebc:'#BE185D'}],
 ['Emerald Green','#047857','#ffffff',{dot:'classy-rounded',ef:'rounded',eb:'circle',eyeOn:true,efc:'#065F46',ebc:'#059669'}],
 ['Corporate Blue','#1E3A8A','#ffffff',{dot:'square',ef:'square',eb:'square',eyeOn:true,efc:'#1E3A8A',ebc:'#1D4ED8'}],
 ['Dark Mode','#E5E7EB','#0F172A',{dot:'rounded',ef:'rounded',eb:'circle',eyeOn:true,efc:'#FFFFFF',ebc:'#FFFFFF'}],
 ['Minimal White','#334155','#F8FAFC',{dot:'classy',ef:'rounded',eb:'square'}],
 ['Neon Style','#22D3EE','#0B1020',{dot:'dots',gm:'linear',c1:'#22D3EE',c2:'#A855F7',rot:45,ef:'circle',eb:'circle',eyeOn:true,efc:'#22D3EE',ebc:'#A855F7'}],
 ['Elegant Gold','#854D0E','#FFFBEB',{dot:'classy',gm:'linear',c1:'#713F12',c2:'#B7791F',rot:45,ef:'rounded',eb:'circle',eyeOn:true,efc:'#854D0E',ebc:'#A16207'}],
 ['Pastel','#6366F1','#FDF4FF',{dot:'rounded',gm:'linear',c1:'#6366F1',c2:'#DB2777',rot:60,ef:'rounded',eb:'circle'}],
 ['Creative Dots','#0F172A','#ffffff',{dot:'dots',ef:'circle',eb:'circle',eyeOn:true,efc:'#0F172A',ebc:'#4F46E5'}]
];
const PAL = [['#4F46E5','#7C3AED'],['#0369A1','#4F46E5'],['#047857','#0E7490'],['#BE185D','#7C3AED'],['#B45309','#BE185D'],['#111827','#4338CA']];

/* ---------- Toasts ---------- */
function toast(msg, kind = 'ok') {
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.setAttribute('role', kind === 'bad' ? 'alert' : 'status');
  t.innerHTML = icon(kind === 'ok' ? 'check' : 'alert') + '<span></span>'; t.lastChild.textContent = msg; $('#toasts').append(t); while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 3200);
}

/* ---------- Library loading (CDN with fallback) ---------- */
const loadScript = urls => new Promise((res, rej) => {
  const next = i => { if (i >= urls.length) return rej(new Error('load failed'));
    const s = document.createElement('script'); s.src = urls[i]; s.onload = res; s.onerror = () => { s.remove(); next(i + 1); }; document.head.append(s); };
  next(0);
});
const LIBS = {
  qr: ['https://cdn.jsdelivr.net/npm/qr-code-styling@1.5.0/lib/qr-code-styling.js','https://unpkg.com/qr-code-styling@1.5.0/lib/qr-code-styling.js'],
  jsqr: ['https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js','https://unpkg.com/jsqr@1.4.0/dist/jsQR.js'],
  pdf: ['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js']
};
async function ensureQR() {
  if (window.QRCodeStyling) { S.lib = 'ready'; return; }
  S.lib = 'loading'; refreshPreview();
  try { await loadScript(LIBS.qr); S.lib = window.QRCodeStyling ? 'ready' : 'error'; } catch { S.lib = 'error'; }
  refreshPreview();
}
const ensurePDF = async () => { if (!window.jspdf) await loadScript(LIBS.pdf); if (!window.jspdf) throw new Error('jsPDF unavailable'); };

/* ---------- QR rendering ---------- */
const PREVIEW_PX = 400; // fixed on-screen render size; export size comes from S.size
const paint = st => st.d.gm === 'solid' ? { color: st.fg } : { gradient: { type: st.d.gm, rotation: st.d.rot * Math.PI / 180, colorStops: [{ offset:0, color:st.d.c1 }, { offset:1, color:st.d.c2 }] } };
/* st = { fg, bg, ec, d }. A fresh QRCodeStyling is created per render because update() deep-merges and would keep stale gradient/image options. */
function buildOpts(st, size, transp, data) {
  const d = st.d, main = paint(st);
  const o = { width:size, height:size, type:'svg', data, margin:Math.round(size * d.margin / 100), qrOptions:{ errorCorrectionLevel:st.ec },
    dotsOptions:{ type:d.dot, ...main },
    cornersSquareOptions:{ type:EFMAP[d.ef], ...(d.eyeOn ? { color:d.efc } : main) },
    cornersDotOptions:{ type:EBMAP[d.eb], ...(d.eyeOn ? { color:d.ebc } : main) },
    backgroundOptions:{ color: transp ? 'rgba(0,0,0,0)' : st.bg } };
  if (d.logo) { o.image = d.logo; o.imageOptions = { hideBackgroundDots:d.logoClear, imageSize:d.logoSize / 100, margin:Math.round(size * d.logoMargin / 400), crossOrigin:'anonymous' }; }
  return o;
}
const qrOpts = (size, transp) => buildOpts(S, size, transp, S.payload);
const withVB = (t, w, h) => /<svg[^>]*viewBox/.test(t) ? t : t.replace('<svg', `<svg viewBox="0 0 ${w} ${h}"`); // library SVG has no viewBox
async function qrSvgText(size, transp) { const raw = await new QRCodeStyling(qrOpts(size, transp)).getRawData('svg'); return withVB(await raw.text(), size, size); }
const esc = s => s.replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

/* Frame geometry is proportional to QR size (design values are authored at 320 px), so preview and every export match. */
function frameGeo(size) {
  const d = S.d; if (d.fr === 'none') return { w:size, h:size, k:1, pad:0, band:0 };
  const k = size / 320, pad = d.frPad * k, band = d.frFs * k * 2.4;
  return { w:Math.round(size + 2 * pad), h:Math.round(size + 2 * pad + band), k, pad, band };
}
/* Returns the final artwork (QR plus optional frame) as one SVG string, used by preview, SVG, PNG, JPEG, PDF and print. */
async function compose(size, transp) {
  const txt = await qrSvgText(size, transp), d = S.d;
  if (d.fr === 'none') return { svg:txt, w:size, h:size };
  const g = frameGeo(size), bw = 3 * g.k, r = d.frR * g.k, xs = new XMLSerializer();
  const inner = [...new DOMParser().parseFromString(txt, 'image/svg+xml').documentElement.childNodes].map(n => xs.serializeToString(n)).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${g.w}" height="${g.h}" viewBox="0 0 ${g.w} ${g.h}"><defs><clipPath id="qcl"><rect width="${size}" height="${size}" rx="${r * .5}"/></clipPath></defs>`
    + `<rect x="${bw / 2}" y="${bw / 2}" width="${g.w - bw}" height="${g.h - bw}" rx="${r}" fill="${d.frBg}" stroke="${d.frBc}" stroke-width="${bw}"/>`
    + `<g transform="translate(${g.pad} ${g.pad})" clip-path="url(#qcl)">${transp ? `<rect width="${size}" height="${size}" fill="#fff"/>` : ''}${inner}</g>`
    + `<text x="${g.w / 2}" y="${size + 2 * g.pad + g.band / 2}" text-anchor="middle" dominant-baseline="central" font-family="Inter,Arial,Helvetica,sans-serif" font-size="${d.frFs * g.k}" font-weight="${d.frW}" fill="${d.frTc}">${esc(d.frText)}</text></svg>`;
  return { svg, w:g.w, h:g.h };
}

let rid = 0, tickT, glowT;
function setStatus(txt, cls) { const e = $('#status'); e.textContent = txt; e.className = 'status ' + (cls || ''); }
function showEmpty(msg, retry) { $('#stage').classList.remove('has'); $('#emptyMsg').textContent = msg; $('#retry').hidden = !retry; }
/* Each QR is shown as an <img> of its SVG. An <img> is its own document, so the library's fixed ids (clip-path-dot-color, dot-color…) can never clash between the preview and thumbnails, and the preview looks exactly like the downloaded file. */
function svgImg(svg, alt) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(new Blob([svg], { type:'image/svg+xml' })), im = new Image(); im.alt = alt || '';
    im.onload = () => { URL.revokeObjectURL(url); res(im); }; im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('QR image failed to render')); }; im.src = url;
  });
}
async function draw() {
  const id = ++rid, box = $('#qrBox');
  try {
    const { svg } = await compose(PREVIEW_PX, S.transp), im = await svgImg(svg, 'Your QR code'); if (id !== rid) return;
    box.style.opacity = '.3'; box.replaceChildren(im);
    requestAnimationFrame(() => requestAnimationFrame(() => { box.style.opacity = ''; }));
  } catch (e) {
    if (id !== rid) return; console.error(e); S.payload = null; $('#dl').disabled = $('#copy').disabled = $('#printBtn').disabled = true;
    setStatus('Too much data', 'bad'); showEmpty('This content could not be drawn. Shorten it, lower the error correction or try another logo.');
  }
}
function refreshPreview() {
  const stage = $('#stage'), errs = errorsFor(S.type, S.vals[S.type]);
  S.payload = Object.keys(errs).length ? null : TYPES[S.type].build(S.vals[S.type]);
  stage.classList.toggle('checker', S.transp && S.d.fr === 'none');
  $('#dl').disabled = $('#copy').disabled = $('#printBtn').disabled = !S.payload;
  if (S.lib === 'error') { setStatus('Offline', 'bad'); showEmpty('The QR engine could not load. Check your connection and try again.', true); }
  else if (S.lib === 'loading') { setStatus('Loading'); showEmpty('Loading QR engine…'); }
  else if (!S.payload) { setStatus('Needs input'); showEmpty(Object.keys(errs).length && Object.values(S.touched).some(Boolean) ? 'Fix the highlighted fields to generate your QR code.' : 'Fill in the details to generate your QR code.'); }
  else {
    stage.classList.add('has'); setStatus('Ready', 'ok'); draw();
    stage.classList.add('tick', 'glow'); clearTimeout(tickT); clearTimeout(glowT);
    tickT = setTimeout(() => stage.classList.remove('tick'), 180); glowT = setTimeout(() => stage.classList.remove('glow'), 950);
  }
  $('#clabel').textContent = S.payload ? `${TYPES[S.type].label}: ${S.payload.replace(/\s+/g, ' ').slice(0, 70)}` : TYPES[S.type].label;
  const g = frameGeo(S.size);
  $('#dims').textContent = `${g.w} × ${g.h} px · ${EC.find(e => e[0] === S.ec)[1]} correction`;
  $('#dname').textContent = S.d.tpl; warnContrast(); summary();
}

function lum(h) { const c = [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126*c[0] + .7152*c[1] + .0722*c[2]; }
function warnContrast() {
  const d = S.d, cols = [d.gm === 'solid' ? S.fg : null, d.gm !== 'solid' ? d.c1 : null, d.gm !== 'solid' ? d.c2 : null, d.eyeOn ? d.efc : null, d.eyeOn ? d.ebc : null].filter(Boolean);
  const b = lum(S.transp ? '#ffffff' : S.bg), ls = cols.map(lum), ratios = ls.map(a => (Math.max(a, b) + .05) / (Math.min(a, b) + .05)), worst = Math.min(...ratios);
  const msgs = [];
  if (S.transp) msgs.push('With a transparent background, the code only scans on a light, plain surface (for dark colors).');
  else if (worst < 3) msgs.push(`Contrast is low (${worst.toFixed(1)}:1). Many scanners need at least 3:1, so use darker colors or a lighter background.`);
  else if (ls.every(a => a > b)) msgs.push('The colors are lighter than the background (an inverted code). Some scanners can’t read these.');
  if (d.margin < 6) msgs.push('The quiet zone is very small; some scanners need more blank border.');
  if (d.logo && d.logoSize > 32 && S.ec !== 'H') msgs.push('A large logo needs High error correction.');
  const w = $('#warn'); w.hidden = !msgs.length; w.textContent = msgs.join(' ');
  $('#accSum').textContent = `${d.gm === 'solid' ? S.fg.toUpperCase() : d.gm + ' gradient'} on ${S.transp ? 'transparent' : S.bg.toUpperCase()}${d.eyeOn ? ' · custom eyes' : ''}`;
}

/* ---------- Export ---------- */
const hiRes = () => Math.min(4096, Math.max(2048, S.size * 4));
const exportPx = () => S.qual === 'hi' ? hiRes() : S.size;
const PAGES = { a4:[210,297], letter:[215.9,279.4] };
const printCheck = () => {
  const mm = +S.mm, mar = +S.mar;
  if (!(mm >= 10 && mm <= 200)) return 'Width must be 10–200 mm';
  if (!(mar >= 0 && mar <= 50)) return 'Margin must be 0–50 mm';
  if (S.page !== 'fit') { const [w, h] = PAGES[S.page]; if (mm + 2 * mar > Math.min(w, h)) return 'Width plus margins is larger than the page'; }
  return '';
};
function summary() {
  const f = S.fmt, t = S.transp && f !== 'jpeg', g = frameGeo(exportPx());
  let s;
  if (f === 'svg') s = 'SVG · vector, sharp at any size';
  else if (f === 'pdf') s = printCheck() || `PDF · ${S.mm} mm wide · 300 dpi · ${S.page === 'fit' ? 'page fits the artwork' : S.page === 'a4' ? 'A4' : 'US Letter'}`;
  else s = `${f.toUpperCase()} · ${g.w} × ${g.h} px${t ? ' · transparent' : ''}${S.d.fr !== 'none' ? ' · includes frame' : ''}`;
  if (f === 'jpeg' && S.transp) s += ' · JPEG has no transparency, so it uses a solid background';
  $('#summary').textContent = s;
  $('#qualWrap').hidden = f === 'svg' || f === 'pdf'; $('#print').hidden = f !== 'pdf';
  $('#tWrap').hidden = f === 'jpeg' || f === 'pdf';
}
async function svgBlob(size, transp) { const { svg } = await compose(size, transp); return new Blob([svg], { type:'image/svg+xml' }); }
async function raster(size, mime, transp) {
  const { svg, w, h } = await compose(size, transp && mime === 'image/png');
  const url = URL.createObjectURL(new Blob([svg], { type:'image/svg+xml' }));
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('render failed')); i.src = url; });
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    if (mime === 'image/jpeg') { x.fillStyle = S.transp || S.d.fr !== 'none' ? '#ffffff' : S.bg; x.fillRect(0, 0, w, h); }
    x.drawImage(img, 0, 0, w, h);
    const blob = await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('encode failed')), mime, .95)); blob.dims = [w, h]; return blob;
  } finally { URL.revokeObjectURL(url); }
}
const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
const fileBase = () => ($('#fname').value || '').trim().replace(/[^\w\- ]+/g, '').replace(/\s+/g, '-') || `qr-studio-${S.type}`;
const busy = (btn, on) => { btn.classList.toggle('busy', on); btn.disabled = on || !S.payload; };

async function download() {
  TYPES[S.type].fields.forEach(f => S.touched[f.id] = true); renderErrors();
  if (!S.payload) return toast('Complete the required fields first', 'bad');
  if (S.fmt === 'pdf' && printCheck()) return toast(printCheck(), 'bad');
  const btn = $('#dl'); busy(btn, true); const base = fileBase();
  try {
    if (S.fmt === 'svg') save(await svgBlob(S.size, S.transp), `${base}.svg`);
    else if (S.fmt === 'png') save(await raster(exportPx(), 'image/png', S.transp), `${base}.png`);
    else if (S.fmt === 'jpeg') save(await raster(exportPx(), 'image/jpeg', false), `${base}.jpg`);
    else {
      await ensurePDF();
      const mm = +S.mm, mar = +S.mar, px = Math.min(4096, Math.round(mm / 25.4 * 300));
      const png = await raster(px, 'image/png', S.transp), [iw, ih] = png.dims, hmm = mm * ih / iw;
      const [w, h] = S.page === 'fit' ? [mm + 2 * mar, hmm + 2 * mar] : PAGES[S.page];
      const data = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(png); });
      const pdf = new window.jspdf.jsPDF({ unit:'mm', format:[w, h], orientation: w > h ? 'l' : 'p' });
      pdf.addImage(data, 'PNG', (w - mm) / 2, S.page === 'fit' ? mar : (h - hmm) / 2, mm, hmm);
      pdf.save(`${base}.pdf`);
    }
    toast('Downloaded'); recordHistory();
  } catch (e) { toast(S.fmt === 'pdf' && !window.jspdf ? 'PDF library could not load. Check your connection.' : 'Download failed. Please try again.', 'bad'); console.error(e); }
  finally { busy(btn, false); }
}
async function printQR() {
  if (!S.payload) return toast('Complete the required fields first', 'bad');
  const btn = $('#printBtn'); busy(btn, true);
  try {
    const blob = await raster(Math.min(2048, Math.max(S.size, 1024)), 'image/png', false), url = URL.createObjectURL(blob);
    const f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.append(f);
    const doc = f.contentDocument; doc.open();
    doc.write(`<!doctype html><title>QR Studio</title><style>@page{margin:12mm}html,body{margin:0}body{display:grid;place-items:center;min-height:90vh}img{width:90mm;max-width:100%;height:auto}</style><img src="${url}" alt="QR code">`); doc.close();
    const img = doc.querySelector('img'); await new Promise(r => { img.complete ? r() : (img.onload = r); });
    f.contentWindow.focus(); f.contentWindow.print(); recordHistory();
    setTimeout(() => { f.remove(); URL.revokeObjectURL(url); }, 60000);
  } catch (e) { toast('Could not open the print dialog', 'bad'); console.error(e); }
  finally { busy(btn, false); }
}
async function copyContent() {
  try { await navigator.clipboard.writeText(S.payload); }
  catch { const t = document.createElement('textarea'); t.value = S.payload; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); if (!ok) return toast('Copy failed', 'bad'); }
  const b = $('#copy'); b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1500); toast('Content copied'); recordHistory();
}

/* ---------- UI building ---------- */
function renderTypes() {
  $('#typeGrid').innerHTML = Object.entries(TYPES).map(([k, t]) => `<button class="type" role="tab" data-t="${k}" aria-selected="${k === S.type}">${icon(t.icon)}<span>${t.label}</span></button>`).join('');
}
function renderForm() {
  const t = TYPES[S.type], v = S.vals[S.type];
  const el = $('#form'); el.innerHTML = t.fields.map(f => {
    const id = `f-${f.id}`, val = (v[f.id] ?? '').toString().replace(/"/g, '&quot;');
    const hide = f.skip && f.skip(v) ? ' hidden' : '';
    if (f.kind === 'checkbox') return `<div class="fld"><label class="chk"><input type="checkbox" id="${id}" data-f="${f.id}"${v[f.id] ? ' checked' : ''}>${f.label}</label></div>`;
    const lbl = `<label class="lbl" for="${id}"><span>${f.label}</span>${f.req || f.kind === 'select' ? '' : '<em>Optional</em>'}</label>`;
    let inp;
    if (f.kind === 'select') inp = `<select id="${id}" data-f="${f.id}">${f.opts.map(([a, b]) => `<option value="${a}"${v[f.id] === a ? ' selected' : ''}>${b}</option>`).join('')}</select>`;
    else if (f.kind === 'textarea') inp = `<textarea id="${id}" data-f="${f.id}" placeholder="${f.ph || ''}">${(v[f.id] || '').replace(/</g, '&lt;')}</textarea>`;
    else inp = `<input type="text" id="${id}" data-f="${f.id}" value="${val}" placeholder="${f.ph || ''}" autocomplete="off" spellcheck="false"${f.pre ? ' inputmode="numeric"' : ''}>`;
    return `<div class="fld${f.half ? ' half' : ''}" data-w="${f.id}"${hide}>${lbl}${inp}<p class="err" id="e-${f.id}" role="alert"></p></div>`;
  }).join('');
  renderErrors();
}
function renderErrors() {
  const errs = errorsFor(S.type, S.vals[S.type]);
  TYPES[S.type].fields.forEach(f => { const w = $(`[data-w="${f.id}"]`); if (!w) return; const m = S.touched[f.id] && errs[f.id] || '';
    w.classList.toggle('bad', !!m); $(`#e-${f.id}`).textContent = m; const i = w.querySelector('[data-f]'); i && i.setAttribute('aria-invalid', !!m); });
}
function seg(id, items, get, set) {
  const el = $(id); el.innerHTML = items.map(([v, l, d]) => `<button type="button" role="radio" data-v="${v}" aria-checked="${get() === v}"${d ? ' title="' + d + '"' : ''}>${l}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; set(b.dataset.v); [...el.children].forEach(c => c.setAttribute('aria-checked', c === b)); };
}
function syncStyleInputs() {
  $('#fg').value = S.fg; $('#fgHex').value = S.fg; $('#bg').value = S.bg; $('#bgHex').value = S.bg;
  $('#transp').checked = $('#transp2').checked = S.transp; $('#size').value = S.size; $('#sizeOut').textContent = S.size + ' px';
  $('#bg').disabled = $('#bgHex').disabled = S.transp;
  [...$('#ecSeg').children].forEach(b => b.setAttribute('aria-checked', b.dataset.v === S.ec));
}

/* ----- design controls (everything with data-d reads/writes S.d) ----- */
function syncD() {
  const d = S.d;
  document.querySelectorAll('[data-d]').forEach(el => {
    const k = el.dataset.d;
    if (el.dataset.v !== undefined) el.setAttribute('aria-checked', String(d[k] === el.dataset.v));
    else if (el === document.activeElement) return;
    else if (el.type === 'checkbox') el.checked = !!d[k]; else el.value = d[k];
  });
  document.querySelectorAll('[data-o]').forEach(o => { o.textContent = d[o.dataset.o] + (o.dataset.u || ''); });
  $('#tplRow').querySelectorAll('.tpl').forEach(b => b.setAttribute('aria-pressed', String(TPL[b.dataset.i][0] === d.tpl)));
  $('#efcRow').hidden = !d.eyeOn; $('#fgRow').hidden = d.gm !== 'solid'; $('#gradRow').hidden = d.gm === 'solid'; $('#rotRow').hidden = d.gm !== 'linear';
  $('#logoCtl').hidden = !d.logo; $('#logoPrev').hidden = !d.logo; if (d.logo) $('#logoImg').src = d.logo;
  $('#frCtl').classList.toggle('off', d.fr === 'none');
  $('#frChips').querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.fr === 'none' ? d.fr === 'none' : d.fr === 'on' && d.frText === b.dataset.fr)));
}
function afterD() { syncD(); syncStyleInputs(); refreshPreview(); }
function setD(k, v) { S.d[k] = v; S.d.tpl = 'Custom'; afterD(); }
function onD(e) {
  const t = e.target, k = t.dataset && t.dataset.d; if (!k || t.dataset.v !== undefined || t.type === 'file') return;
  const v = t.type === 'checkbox' ? t.checked : (t.type === 'range' || t.type === 'number') ? +t.value : t.value;
  if (S.d[k] !== v) setD(k, v);
}

/* ----- thumbnails: real QR renders made with the same library ----- */
const thumbState = (o, fg = '#111827', bg = '#ffffff') => ({ fg, bg, ec:'M', d:{ ...DD(), margin:6, ...o } });
async function thumb(el, st, data) {
  if (!el) return;
  try { const raw = await new QRCodeStyling(buildOpts(st, 84, false, data || 'QR Studio')).getRawData('svg'); el.replaceChildren(await svgImg(withVB(await raw.text(), 84, 84))); el.classList.remove('sk'); } catch (e) { console.error(e); }
}
function renderThumbs() {
  if (S.lib !== 'ready') return;
  DOTS.forEach(([v]) => thumb($(`[data-cards=dot] [data-v="${v}"] .th`), thumbState({ dot:v })));
  EFS.forEach(([v]) => thumb($(`[data-cards=ef] [data-v="${v}"] .th`), thumbState({ ef:v })));
  EBS.forEach(([v]) => thumb($(`[data-cards=eb] [data-v="${v}"] .th`), thumbState({ eb:v })));
  TPL.forEach(([, fg, bg, d], i) => thumb($(`#tplRow [data-i="${i}"] .th`), thumbState(d, fg, bg)));
}
function renderCards() {
  const mk = (k, items) => { $(`[data-cards=${k}]`).innerHTML = items.map(([v, l]) => `<button type="button" class="opt" role="radio" data-d="${k}" data-v="${v}" aria-checked="false"><span class="th sk"></span><span class="ol">${l}</span><i class="ck">${icon('check')}</i></button>`).join(''); };
  mk('dot', DOTS); mk('ef', EFS); mk('eb', EBS);
  $('#tplRow').innerHTML = TPL.map(([n], i) => `<button type="button" class="tpl" data-i="${i}" aria-pressed="false" title="${n}"><span class="th sk"></span><span class="ol">${n}</span><i class="ck">${icon('check')}</i></button>`).join('');
  $('#frChips').innerHTML = [['none', 'No frame'], ...FRAMES.map(f => [f, f])].map(([v, l]) => `<button type="button" role="radio" data-fr="${v}" aria-checked="false">${l}</button>`).join('');
  $('#logoGal').innerHTML = LOGO_ICONS.map(([n, l]) => `<button type="button" class="gi" data-ico="${n}" title="${l}" aria-label="Use ${l} icon"><img src="${logoIcon(n)}" alt=""><span>${l}</span></button>`).join('');
}
function applyTpl(i) {
  const [n, fg, bg, d] = TPL[i];
  const hadBadge = S.d.logo === BADGE;
  Object.assign(S, { fg, bg, transp:false });
  Object.assign(S.d, { dot:'square', ef:'square', eb:'square', eyeOn:false, gm:'solid' }, d, { tpl:n });
  if (!d.logo && hadBadge) S.d.logo = null; // drop the built-in badge, but keep a logo the user uploaded
  if (d.logo) S.ec = 'H';
  if (!d.eyeOn) { S.d.efc = S.d.ebc = fg; }
  afterD();
}

/* ----- logo ----- */
const LOGO_ICONS = [['globe','Website'],['mail','Email'],['phone','Phone'],['chat','Chat'],['pin','Location']];
const logoIcon = n => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#4F46E5"/><g transform="translate(16 16) scale(1.33)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</g></svg>`);
function setLogo(url) {
  S.d.logo = url; S.d.tpl = 'Custom';
  if (S.ec !== 'H') { S.ec = 'H'; toast('High error correction turned on so your logo scans reliably'); } else toast('Logo added');
  afterD();
}
function onLogoFile(e) {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  if (!/^image\/(png|jpe?g|svg\+xml)$/.test(f.type)) return toast('Use a PNG, JPG or SVG logo', 'bad');
  if (f.size > 2 * 1024 * 1024) return toast('Logo must be under 2 MB', 'bad');
  const r = new FileReader(); r.onload = () => setLogo(r.result); r.onerror = () => toast('Could not read that file', 'bad'); r.readAsDataURL(f);
}

/* ----- presets (localStorage) ----- */
const PKEY = 'qrs.presets';
const loadP = () => { try { return JSON.parse(localStorage.getItem(PKEY)) || []; } catch { return []; } };
const storeP = a => { try { localStorage.setItem(PKEY, JSON.stringify(a)); return true; } catch { toast('Could not save: browser storage is unavailable', 'bad'); return false; } };
function renderPresets() {
  const a = loadP();
  $('#presets').innerHTML = a.length ? a.map((p, i) => `<span class="chip"><button type="button" data-ap="${i}">${esc(p.name)}</button><button type="button" data-dp="${i}" aria-label="Delete ${esc(p.name)}">${icon('x')}</button></span>`).join('') : '<p class="hint">Saved presets appear here.</p>';
}
function savePreset() {
  const a = loadP(); if (a.length >= 12) return toast('Preset limit reached (12). Delete one first.', 'bad');
  const { logo, ...d } = S.d; const name = `Preset ${a.length + 1}`;
  a.push({ name, fg:S.fg, bg:S.bg, transp:S.transp, ec:S.ec, d });
  if (!storeP(a)) return; renderPresets(); toast(`Saved as “${name}”`);
  const b = $('#savePreset'); b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 700);
}
function applyPreset(i) {
  const p = loadP()[i]; if (!p) return;
  Object.assign(S, { fg:p.fg, bg:p.bg, transp:p.transp, ec:p.ec }); S.d = { ...DD(), ...p.d, logo:S.d.logo, tpl:p.name }; afterD(); toast(`Applied “${p.name}”`);
}
function deletePreset(i) { const a = loadP(); a.splice(i, 1); if (storeP(a)) { renderPresets(); toast('Preset deleted'); } }

const pick = a => a[Math.floor(Math.random() * a.length)];
function surprise() {
  const [a, b] = pick(PAL), grad = Math.random() < .5, eyes = Math.random() < .5;
  Object.assign(S, { fg:a, bg:'#ffffff', transp:false });
  Object.assign(S.d, { dot:pick(DOTS)[0], ef:pick(EFS)[0], eb:pick(EBS)[0], gm:grad ? 'linear' : 'solid', c1:a, c2:b, rot:pick([0, 45, 90, 135]), eyeOn:eyes, efc:a, ebc:b, tpl:'Surprise' });
  const bt = $('#surprise'); bt.classList.add('spark'); setTimeout(() => bt.classList.remove('spark'), 700); afterD();
}
function resetDesign() { Object.assign(S, DEF); S.d = DD(); applyTpl(0); toast('Design reset to defaults'); }

function init() {
  hydrate(document); $('#yr').textContent = new Date().getFullYear();
  renderTypes(); renderForm(); renderCards(); renderPresets();
  seg('#ecSeg', EC.map(([v, l, p]) => [v, `${l} ${p}`.replace(/ (\d)/, '<br>$1')]), () => S.ec, v => { S.ec = v; refreshPreview(); });
  seg('#fmtSeg', [['png','PNG'],['svg','SVG'],['jpeg','JPEG'],['pdf','PDF']], () => S.fmt, v => { S.fmt = v; summary(); });
  seg('#qualSeg', [['std','Standard'],['hi','High-resolution']], () => S.qual, v => { S.qual = v; summary(); });
  applyTpl(0);

  $('#typeGrid').addEventListener('click', e => { const b = e.target.closest('.type'); if (!b || b.dataset.t === S.type) return;
    S.type = b.dataset.t; renderTypes(); renderForm(); refreshPreview(); });
  const upd = e => { const t = e.target, id = t.dataset.f; if (!id) return;
    S.vals[S.type][id] = t.type === 'checkbox' ? t.checked : t.value;
    if (t.tagName === 'SELECT' || id === 'sec') { S.touched = {}; renderForm(); } else renderErrors(); refreshPreview(); };
  $('#form').addEventListener('input', upd); $('#form').addEventListener('change', upd);
  $('#form').addEventListener('focusout', e => { const id = e.target.dataset.f; if (id) { S.touched[id] = true; renderErrors(); refreshPreview(); } });

  document.querySelectorAll('.acc').forEach(a => { const b = a.querySelector('.acc-btn'); b.onclick = () => { const o = a.classList.toggle('open'); b.setAttribute('aria-expanded', o); }; });
  document.addEventListener('input', onD); document.addEventListener('change', onD);
  document.addEventListener('click', e => {
    const o = e.target.closest('button[data-d][data-v]'); if (o) return setD(o.dataset.d, o.dataset.v);
    const t = e.target.closest('.tpl'); if (t) return applyTpl(+t.dataset.i);
    const fr = e.target.closest('[data-fr]'); if (fr) { if (fr.dataset.fr === 'none') S.d.fr = 'none'; else { S.d.fr = 'on'; S.d.frText = fr.dataset.fr; } S.d.tpl = 'Custom'; return afterD(); }
    const g = e.target.closest('[data-ico]'); if (g) return setLogo(logoIcon(g.dataset.ico));
    const ap = e.target.closest('[data-ap]'); if (ap) return applyPreset(+ap.dataset.ap);
    const dp = e.target.closest('[data-dp]'); if (dp) return deletePreset(+dp.dataset.dp);
  });
  $('#tplAll').onclick = () => { const all = $('#tplRow').classList.toggle('all'); $('#tplAll').setAttribute('aria-expanded', all); $('#tplAll').firstChild.textContent = all ? 'Show less ' : 'View all '; };

  const hex = (c, h, k) => {
    c.oninput = () => { S[k] = c.value; h.value = c.value; S.d.tpl = 'Custom'; syncD(); refreshPreview(); };
    h.oninput = () => { let v = h.value.trim(); if (v[0] !== '#') v = '#' + v; if (/^#[0-9a-f]{6}$/i.test(v)) { S[k] = v.toLowerCase(); c.value = S[k]; S.d.tpl = 'Custom'; syncD(); refreshPreview(); } };
    h.onblur = () => { h.value = S[k]; }; };
  hex($('#fg'), $('#fgHex'), 'fg'); hex($('#bg'), $('#bgHex'), 'bg');
  const tr = e => { S.transp = e.target.checked; syncStyleInputs(); refreshPreview(); }; $('#transp').onchange = $('#transp2').onchange = tr;
  $('#size').oninput = e => { S.size = +e.target.value; $('#sizeOut').textContent = S.size + ' px'; refreshPreview(); };
  $('#logoFile').onchange = onLogoFile; $('#logoDel').onclick = () => { S.d.logo = null; afterD(); toast('Logo removed'); };
  $('#surprise').onclick = surprise; $('#resetAll').onclick = resetDesign; $('#savePreset').onclick = savePreset;
  $('#page').onchange = e => { S.page = e.target.value; summary(); };
  $('#mm').oninput = e => { S.mm = e.target.value; summary(); }; $('#mar').oninput = e => { S.mar = e.target.value; summary(); };
  $('#dl').onclick = download; $('#printBtn').onclick = printQR; $('#copy').onclick = copyContent;
  $('#retry').onclick = async () => { await ensureQR(); renderThumbs(); };
  $('#reset').onclick = () => { S.vals[S.type] = TYPES[S.type].fields.some(f => f.id === 'sec') ? { sec:'WPA' } : {}; S.touched = {}; renderForm(); refreshPreview(); toast('Content cleared'); };

  /* scroll reveal (IntersectionObserver); falls back to showing everything */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold:.06 }) : null;
  document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = Math.min([...el.parentNode.children].indexOf(el), 6) * 70 + 'ms'; io ? io.observe(el) : el.classList.add('in'); });

  initFeatures();
  refreshPreview(); ensureQR().then(() => { renderThumbs(); renderHistory(); });
}
/* ---------- ZIP writer (stored, no compression; PNGs are already compressed) ---------- */
const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = u => { let c = -1; for (let i = 0; i < u.length; i++) c = CRC_T[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
async function makeZip(files) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0, d = new Date();
  const dt = ((d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate()) & 0xFFFF, tm = (d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1) & 0xFFFF;
  for (const f of files) {
    const data = new Uint8Array(await f.blob.arrayBuffer()), name = enc.encode(f.name), crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(10, tm, true); h.setUint16(12, dt, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    parts.push(h.buffer, name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(12, tm, true); c.setUint16(14, dt, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    cen.push(c.buffer, name); off += 30 + name.length + data.length;
  }
  const size = cen.reduce((a, b) => a + b.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, e.buffer], { type:'application/zip' });
}

/* ---------- Bulk generator ---------- */
let bulkCancel = false, bulkRunning = false;
function parseBulk() {
  const url = $('#bulkMode').value === 'url', lines = $('#bulkText').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean), items = [], bad = [];
  lines.forEach((l, i) => { const p = url ? normUrl(l) : (l.length <= 2000 ? l : null); p ? items.push({ label:l, payload:p }) : bad.push(i + 1); });
  return { items, bad };
}
function bulkInfo() {
  const { items, bad } = parseBulk(), px = exportPx(), over = items.length > 100;
  $('#bulkInfo').textContent = !items.length && !bad.length ? 'Add one item per line (up to 100).' : `${items.length} valid${bad.length ? ` · ${bad.length} skipped (line ${bad.slice(0, 5).join(', ')}${bad.length > 5 ? '…' : ''})` : ''}${over ? ' · maximum is 100' : ''} · PNG ${frameGeo(px).w} px each, using your current design`;
  $('#bulkGo').disabled = bulkRunning || !items.length || over;
}
async function runBulk() {
  const { items } = parseBulk(); if (!items.length || items.length > 100) return;
  if (S.lib !== 'ready') return toast('The QR engine is still loading', 'bad');
  bulkCancel = false; bulkRunning = true; const bar = $('#bulkBar'), saved = S.payload, px = exportPx(), files = [];
  bar.max = items.length; bar.value = 0; $('#bulkProg').hidden = false; $('#bulkGo').disabled = true; $('#bulkGo').classList.add('busy'); $('#bulkText').disabled = $('#bulkMode').disabled = true;
  try {
    for (let i = 0; i < items.length && !bulkCancel; i++) {
      S.payload = items[i].payload;
      const slug = items[i].label.replace(/^https?:\/\//i, '').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'qr';
      files.push({ name:`${String(i + 1).padStart(3, '0')}-${slug}.png`, blob: await raster(px, 'image/png', S.transp) });
      bar.value = i + 1; $('#bulkPct').textContent = `${i + 1} / ${items.length}`; await new Promise(r => setTimeout(r));
    }
    if (bulkCancel) return toast('Bulk generation cancelled');
    save(await makeZip(files), `${fileBase()}-bulk.zip`); toast(`Downloaded ZIP with ${files.length} QR codes`);
  } catch (e) { console.error(e); toast('Bulk generation failed. Please try again.', 'bad'); }
  finally { S.payload = saved; bulkRunning = false; $('#bulkText').disabled = $('#bulkMode').disabled = false; $('#bulkGo').classList.remove('busy'); $('#bulkProg').hidden = true; bulkInfo(); }
}

/* ---------- Scanner (BarcodeDetector when available, otherwise jsQR loaded on demand) ---------- */
let scanStream = null, scanTimer = 0, scanBusy = false;
async function decodeImage(src, w, h) {
  if ('BarcodeDetector' in window) {
    try { const f = await BarcodeDetector.getSupportedFormats(); if (f.includes('qr_code')) { const r = await new BarcodeDetector({ formats:['qr_code'] }).detect(src); return r[0] ? r[0].rawValue : null; } } catch (e) { /* fall through to jsQR */ }
  }
  if (!window.jsQR) await loadScript(LIBS.jsqr);
  const k = Math.min(1, 1600 / Math.max(w, h)), cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(h * k));
  const c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d', { willReadFrequently:true }); x.drawImage(src, 0, 0, cw, ch);
  const id = x.getImageData(0, 0, cw, ch), r = window.jsQR(id.data, cw, ch, { inversionAttempts:'attemptBoth' }); return r ? r.data : null;
}
function showScan(text) {
  $('#scanRes').hidden = false; $('#scanText').textContent = text;
  $('#scanOpen').hidden = !/^https?:\/\//i.test(text); if (/^https?:\/\//i.test(text)) $('#scanOpen').href = text;
  $('#scanMsg').textContent = 'QR code found.'; stopCamera();
}
function stopCamera() { clearInterval(scanTimer); if (scanStream) scanStream.getTracks().forEach(t => t.stop()); scanStream = null; $('#scanVideo').srcObject = null; $('#scanVideoWrap').hidden = true; $('#camGo').textContent = 'Start camera'; }
async function scanFile(file) {
  $('#scanRes').hidden = true; if (!file) return;
  if (!/^image\//.test(file.type)) return ($('#scanMsg').textContent = 'Please choose an image file.');
  $('#scanMsg').textContent = 'Reading image…'; const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('bad image')); i.src = url; });
    const t = await decodeImage(img, img.naturalWidth, img.naturalHeight);
    t ? showScan(t) : ($('#scanMsg').textContent = 'No QR code found in that image. Try a sharper, closer picture.');
  } catch (e) { console.error(e); $('#scanMsg').textContent = window.jsQR || 'BarcodeDetector' in window ? 'Could not read that image.' : 'The scanner library could not load. Check your connection.'; }
  finally { URL.revokeObjectURL(url); }
}
async function toggleCamera() {
  if (scanStream) return stopCamera();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return ($('#scanMsg').textContent = 'Camera is not available in this browser or on this page (it needs HTTPS or localhost).');
  try {
    $('#scanRes').hidden = true; $('#scanMsg').textContent = 'Starting camera…';
    scanStream = await navigator.mediaDevices.getUserMedia({ video:{ facingMode:'environment' }, audio:false });
    const v = $('#scanVideo'); v.srcObject = scanStream; await v.play(); $('#scanVideoWrap').hidden = false; $('#camGo').textContent = 'Stop camera'; $('#scanMsg').textContent = 'Point the camera at a QR code.';
    scanTimer = setInterval(async () => {
      if (scanBusy || !v.videoWidth) return; scanBusy = true;
      try { const t = await decodeImage(v, v.videoWidth, v.videoHeight); if (t && scanStream) showScan(t); } catch (e) { console.error(e); } finally { scanBusy = false; }
    }, 300);
  } catch (e) { stopCamera(); $('#scanMsg').textContent = e && e.name === 'NotAllowedError' ? 'Camera permission was denied.' : 'Could not start the camera.'; }
}
function useScanned() {
  const t = $('#scanText').textContent, isUrl = /^https?:\/\//i.test(t);
  S.type = isUrl ? 'url' : 'text'; S.vals[S.type] = isUrl ? { u:t } : { t }; S.touched = {};
  $('#scanDlg').close(); renderTypes(); renderForm(); refreshPreview(); $('#builder').scrollIntoView({ behavior:'smooth' }); toast('Scanned content added to the generator');
}

/* ---------- History (localStorage) ---------- */
const HKEY = 'qrs.history';
const loadH = () => { try { return JSON.parse(localStorage.getItem(HKEY)) || []; } catch { return []; } };
const storeH = a => { try { localStorage.setItem(HKEY, JSON.stringify(a)); } catch (e) { console.error(e); } };
function recordHistory() {
  if (!S.payload) return;
  const { logo, ...d } = S.d, same = x => x.payload === S.payload && x.fg === S.fg && x.bg === S.bg && x.transp === S.transp && x.ec === S.ec && JSON.stringify(x.d) === JSON.stringify({ ...d, badge:logo === BADGE });
  const e = { id:Date.now(), type:S.type, vals:{ ...S.vals[S.type] }, payload:S.payload, fg:S.fg, bg:S.bg, transp:S.transp, ec:S.ec, d:{ ...d, badge:logo === BADGE } };
  storeH([e, ...loadH().filter(x => !same(x))].slice(0, 20)); renderHistory();
}
const histState = e => { const { badge, ...d } = e.d; return { fg:e.fg, bg:e.bg, ec:e.ec, d:{ ...DD(), ...d, logo: badge ? BADGE : null, fr:'none' } }; };
function renderHistory() {
  const a = loadH(), box = $('#hist'); $('#histClear').hidden = !a.length;
  box.innerHTML = a.length ? a.map(e => `<div class="hcard" data-hid="${e.id}"><span class="th sk"></span><div class="hm"><b>${esc(TYPES[e.type] ? TYPES[e.type].label : e.type)}</b><small>${esc(e.payload.replace(/\s+/g, ' ').slice(0, 48))}</small><small>${new Date(e.id).toLocaleString([], { dateStyle:'medium', timeStyle:'short' })}</small></div><div class="ha"><button type="button" class="btn ghost sm" data-hr="${e.id}">Restore</button><button type="button" class="ib" data-hd="${e.id}" aria-label="Delete this item">${icon('trash')}</button></div></div>`).join('')
    : '<p class="hint">QR codes you download, print or copy will appear here. They are stored only in this browser.</p>';
  if (S.lib === 'ready') a.forEach(e => thumb($(`[data-hid="${e.id}"] .th`), histState(e), e.payload));
}
function restoreHistory(id) {
  const e = loadH().find(x => String(x.id) === String(id)); if (!e || !TYPES[e.type]) return;
  const { badge, ...d } = e.d; Object.assign(S, { type:e.type, fg:e.fg, bg:e.bg, transp:e.transp, ec:e.ec, touched:{} }); S.vals[e.type] = { ...e.vals }; S.d = { ...DD(), ...d, logo: badge ? BADGE : null, tpl:'Custom' };
  renderTypes(); renderForm(); afterD(); $('#builder').scrollIntoView({ behavior:'smooth' }); toast('Restored from history');
}

function initFeatures() {
  const open = id => { const d = $(id); d.showModal(); return d; };
  $('#bulkBtn').onclick = () => { open('#bulkDlg'); bulkInfo(); };
  $('#scanBtn').onclick = $('#tryScan').onclick = () => { $('#scanRes').hidden = true; $('#scanMsg').textContent = 'Choose an image or start your camera.'; open('#scanDlg'); };
  document.querySelectorAll('dialog').forEach(d => { d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.querySelectorAll('[data-close]').forEach(b => b.onclick = () => d.close()); });
  $('#scanDlg').addEventListener('close', stopCamera);
  $('#bulkDlg').addEventListener('close', () => { bulkCancel = true; });
  $('#bulkText').oninput = $('#bulkMode').onchange = bulkInfo; $('#bulkGo').onclick = runBulk; $('#bulkCancel').onclick = () => { bulkCancel = true; };
  $('#scanFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; scanFile(f); };
  $('#camGo').onclick = toggleCamera; $('#scanUse').onclick = useScanned;
  $('#scanCopy').onclick = async () => { try { await navigator.clipboard.writeText($('#scanText').textContent); toast('Copied'); } catch { toast('Copy failed', 'bad'); } };
  $('#histClear').onclick = () => { storeH([]); renderHistory(); toast('History cleared'); };
  $('#hist').addEventListener('click', e => { const r = e.target.closest('[data-hr]'), d = e.target.closest('[data-hd]');
    if (r) restoreHistory(r.dataset.hr); if (d) { storeH(loadH().filter(x => String(x.id) !== d.dataset.hd)); renderHistory(); } });
  renderHistory();
}

window.QRStudio = { TYPES, errorsFor, payloadFor, S, TPL, makeZip, crc32 };
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
