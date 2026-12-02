{
const PAL=[['Violett','#5e1f5a'],['Beige','#fbf0dc'],['Orange','#f0901f'],['Helltürkis','#a3d1ae'],['Dunkeltürkis','#33b294'],['Magenta','#ae2f89'],['Rosé','#e6185e'],['Weiß','#ffffff']];
const DEF={h:50,cut:4,rBig:22,rSmall:5,rArrow:35,iconW:50,padX:28,
  font:'Nave',fs:18,ls:1,lower:true,fontUrl:'/wp-content/uploads/fonts/nave-black.woff2',
  wGap:-3,wH:7,wSw:2,wDur:45,arrowShift:4,arrowSize:17,
  fsM:14,hM:40,padXM:14,fsN:17,fsT:16,bpMin:360,bpMax:1200,newTab:true,tabHint:true,
  vars:[
    {name:'Violett',cls:'g29-sr--violett',ground:'hell',bg:'#5e1f5a',bgH:'#ae2f89',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'mehr erfahren',aria:'mehr erfahren',href:'#'},
    {name:'Magenta',cls:'g29-sr--magenta',ground:'hell',bg:'#ae2f89',bgH:'#5e1f5a',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'mehr erfahren',aria:'mehr erfahren',href:'#'},
    {name:'Rosé',cls:'g29-sr--rose',ground:'hell',bg:'#e6185e',bgH:'#5e1f5a',fg:'#ffffff',fgH:'#fbf0dc',wave:'#a3d1ae',text:'tickets sichern',aria:'mehr erfahren',href:'#'},
    {name:'Orange',cls:'g29-sr--orange',ground:'hell',bg:'#f0901f',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#f0901f',text:'zum programm',aria:'mehr erfahren',href:'#'},
    {name:'Dunkeltürkis',cls:'g29-sr--dunkeltuerkis',ground:'hell',bg:'#33b294',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#33b294',text:'anfahrt planen',aria:'mehr erfahren',href:'#'},
    {name:'Helltürkis',cls:'g29-sr--helltuerkis',ground:'hell',bg:'#a3d1ae',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#a3d1ae',text:'unser garten',aria:'mehr erfahren',href:'#'},
    {name:'Weiß',cls:'g29-sr--weiss',ground:'hell',bg:'#ffffff',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#a3d1ae',text:'kontakt',aria:'mehr erfahren',href:'#'},
    {name:'Beige auf Violett',cls:'g29-sr--beige-dunkel',ground:'dunkel',bg:'#fbf0dc',bgH:'#a3d1ae',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#5e1f5a',text:'programm ansehen',aria:'mehr erfahren',href:'#'},
    {name:'Helltürkis auf Violett',cls:'g29-sr--helltuerkis-dunkel',ground:'dunkel',bg:'#a3d1ae',bgH:'#fbf0dc',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#ae2f89',text:'unser garten',aria:'mehr erfahren',href:'#'},
    {name:'Orange auf Violett',cls:'g29-sr--orange-dunkel',ground:'dunkel',bg:'#f0901f',bgH:'#fbf0dc',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#e6185e',text:'zum programm',aria:'mehr erfahren',href:'#'},
    {name:'Rosé auf Violett',cls:'g29-sr--rose-dunkel',ground:'dunkel',bg:'#e6185e',bgH:'#fbf0dc',fg:'#ffffff',fgH:'#5e1f5a',wave:'#e6185e',text:'tickets sichern',aria:'mehr erfahren',href:'#'},
    {name:'Dunkeltürkis auf Violett',cls:'g29-sr--dunkeltuerkis-dunkel',ground:'dunkel',bg:'#33b294',bgH:'#fbf0dc',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#33b294',text:'anfahrt planen',aria:'mehr erfahren',href:'#'},
    {name:'Weiß auf Violett',cls:'g29-sr--weiss-dunkel',ground:'dunkel',bg:'#ffffff',bgH:'#f0901f',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#5e1f5a',text:'kontakt',aria:'mehr erfahren',href:'#'}
  ]};
const KEY='g29-sr-editor-v1';
let S=JSON.parse(JSON.stringify(DEF)),cur=0,light='#fbf0dc',codeMode='layer';
try{
  const s=JSON.parse(localStorage.getItem(KEY)||'null');
  if(s&&s.vars)S=Object.assign(S,s);
  for(const k of ['fsM','hM','padXM','bpMin','bpMax','fsN','fsT'])if(S[k]==null)S[k]=DEF[k];
  for(const k of ['newTab','tabHint'])if(S[k]==null)S[k]=DEF[k];
  for(const v of S.vars){if(v.aria==null)v.aria='mehr erfahren';if(v.href==null)v.href='#'}
  {const OLD={h:64,rBig:28,rSmall:6,rArrow:45,iconW:64,padX:40,fs:22,wGap:-4,wH:8,arrowSize:20};
   if(S.h===64&&S.iconW===64)for(const k in OLD)if(S[k]===OLD[k])S[k]=DEF[k];}
  if(S.fsM===16&&S.hM===50&&S.padXM===22){S.fsM=DEF.fsM;S.hM=DEF.hM;S.padXM=DEF.padXM}
}catch(e){}

const FONTS={'Nave':"'Nave', 'Marko One', Georgia, serif",'Marko One':"'Marko One', Georgia, serif",'Aptos':"Aptos, system-ui, -apple-system, 'Segoe UI', sans-serif"};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const sliders={
  form:[['h','Höhe',36,100,1,'px'],['cut','Schablonen-Schnitt',0,14,1,'px'],['rBig','Radius oben links',0,64,1,'px'],['rSmall','Radius kleine Ecken',0,24,1,'px'],['rArrow','Bogen unten rechts',0,100,1,'px'],['iconW','Breite Pfeilfeld',36,120,1,'px'],['padX','Innenabstand Text',8,80,1,'px']],
  type:[['fs','Schriftgröße',12,40,1,'px'],['ls','Laufweite',-4,16,1,'/100 em']],
  mob:[['fsN','Schrift Notebook',11,40,1,'px'],['fsT','Schrift Tablet',11,40,1,'px'],['fsM','Schrift Mobile',11,40,1,'px'],['hM','Höhe Mobile',28,100,1,'px'],['padXM','Innenabstand Mobile',6,80,1,'px']],
  wave:[['wGap','Abstand Welle ↔ Text',-14,12,1,'px'],['wH','Wellenhöhe',3,16,1,'px'],['wSw','Linienstärke',1,4,.5,'px'],['wDur','Einlaufzeit',0,120,5,'/100 s'],['arrowShift','Pfeil bei Hover',0,12,1,'px'],['arrowSize','Pfeilgröße',12,32,1,'px']]
};
function slider([k,l,mi,ma,st,u]){return `<div class="row"><label for="s-${k}">${l}</label><output id="o-${k}">${S[k]} ${u}</output><input type="range" id="s-${k}" data-k="${k}" data-u="${u}" min="${mi}" max="${ma}" step="${st}" value="${S[k]}"></div>`}
function build(){
  document.getElementById('form').innerHTML=sliders.form.map(slider).join('');
  document.getElementById('type').innerHTML=`<label class="f"><span>Schrift</span><select id="font">${Object.keys(FONTS).map(f=>`<option ${f===S.font?'selected':''}>${f}</option>`).join('')}</select></label>`+sliders.type.map(slider).join('')+
   `<label class="chk"><input type="checkbox" id="lower" ${S.lower?'checked':''}> Kleinbuchstaben erzwingen</label><label class="f"><span>Pfad zur Nave-Datei in WordPress</span><input type="text" id="fontUrl" value="${esc(S.fontUrl)}"></label>`;
  document.getElementById('wave').innerHTML=sliders.wave.map(slider).join('');
  document.getElementById('mob').innerHTML=`<p class="note">Die vier Geräte-Stufen von Slider Revolution. Desktop-Werte stehen oben bei Form und Schrift. Höhe und Innenabstand von Notebook und Tablet liegen anteilig zwischen Mobile und Desktop. Ecken, Pfeil und Welle skalieren mit der Schriftgröße.</p>`+sliders.mob.map(slider).join('');
  document.getElementById('newTab').checked=S.newTab;document.getElementById('tabHint').checked=S.tabHint;
  buildSel();buildVar();
}
function buildSel(){document.getElementById('vsel').innerHTML=S.vars.map((v,i)=>`<option value="${i}" ${i===cur?'selected':''}>${esc(v.name)} · ${v.ground==='dunkel'?'auf Violett':'auf hellem Grund'}</option>`).join('');const c=document.getElementById('cname');if(c)c.textContent=S.vars[cur].name}
const COLS=[['bg','Fläche'],['bgH','Fläche bei Hover'],['fg','Schrift & Pfeil'],['fgH','Schrift bei Hover'],['wave','Welle']];
function buildVar(){
  const v=S.vars[cur];
  document.getElementById('vars').innerHTML=`<label class="f"><span>Name</span><input type="text" id="vname" value="${esc(v.name)}"></label>
  <label class="f"><span>CSS-Klasse</span><input type="text" id="vcls" value="${esc(v.cls)}" spellcheck="false"></label>
  <label class="f"><span>Für Untergrund</span><select id="vground"><option value="hell" ${v.ground!=='dunkel'?'selected':''}>hell (Beige/Weiß)</option><option value="dunkel" ${v.ground==='dunkel'?'selected':''}>dunkel (Violett)</option></select></label>
  <label class="f"><span>Beschriftung</span><input type="text" id="vtext" value="${esc(v.text)}"></label>
  <label class="f"><span>aria-label (für Screenreader)</span><input type="text" id="varia" value="${esc(v.aria)}"></label>
  <p class="note" id="ariaWarn" hidden>Tipp: Der sichtbare Text sollte im aria-label vorkommen, sonst findet Sprachsteuerung den Button nicht (z. B. „${esc(v.text)} – mehr erfahren“).</p>
  <label class="f"><span>Link (href)</span><input type="url" id="vhref" value="${esc(v.href)}" spellcheck="false"></label>`+
  COLS.map(([k,l])=>`<div class="col"><span>${l}</span><input type="color" data-c="${k}" value="${v[k]}" aria-label="${l} frei wählen"><div class="sw">${PAL.map(([n,h])=>`<button type="button" title="${n}" aria-label="${l}: ${n}" aria-pressed="${v[k].toLowerCase()===h}" data-c="${k}" data-h="${h}" style="background:${h}"></button>`).join('')}</div></div>`).join('<hr>')+
  `<p class="note">Kontrast Schrift/Fläche: <b id="cr"></b></p>`;
  contrast();
}
function lum(h){const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function ariaCheck(){const v=S.vars[cur],w=document.getElementById('ariaWarn');if(w)w.hidden=!v.aria||v.aria.toLowerCase().includes(v.text.toLowerCase().trim())}
function contrast(){ariaCheck();const v=S.vars[cur],a=ratio(v.fg,v.bg),b=ratio(v.fgH,v.bgH);const f=r=>r.toFixed(1).replace('.',',')+':1'+(r<4.5?' ⚠':'');document.getElementById('cr').textContent=`normal ${f(a)} · Hover ${f(b)}`}

function fl(min,max,u){min=Math.round(min*10)/10;max=Math.round(max*10)/10;if(min===max)return max+'px';const a=Math.min(min,max),b=Math.max(min,max),lo=S.bpMin,hi=Math.max(S.bpMax,S.bpMin+10);return `clamp(${a}px, calc(${min}px + ${(max-min).toFixed(1)} * (100${u} - ${lo}px) / ${hi-lo}), ${b}px)`}
const ARROW="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E";
function waveTile(){const sw=(S.wSw*10/S.wH).toFixed(2);return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10' preserveAspectRatio='none'%3E%3Cpath d='M0 8.6 Q8 -0.6 16 8.6' fill='none' stroke='%23000' stroke-width='${sw}' stroke-linecap='round'/%3E%3C/svg%3E`}
const LEVELS=[['Desktop','fs'],['Notebook','fsN'],['Tablet','fsT'],['Mobile','fsM']];
let level=0;
function lv(key){const f=S[key],span=S.fs-S.fsM,t=span?(f-S.fsM)/span:1,r=x=>Math.round(x*10)/10;
  const R=Math.round,h=R(S.hM+t*(S.h-S.hM)),pad=R(S.padXM+t*(S.padX-S.padXM)),icon=S.iconW*f/S.fs;
  return {fs:f,h,pad,ext:R(S.cut+icon),ls:r(S.ls/100*f)}}
const em=x=>(Math.round(x/S.fs*1000)/1000)+'em';
function waveImg(col){const sw=(S.wSw*10/S.wH).toFixed(2);return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10' preserveAspectRatio='none'%3E%3Cpath d='M0 8.6 Q8 -0.6 16 8.6' fill='none' stroke='%23${col.slice(1)}' stroke-width='${sw}' stroke-linecap='round'/%3E%3C/svg%3E")`}
function css(fontUrl,force){
  const v0=S.vars[0],I='!important';
  const H=(a)=>[`.g29-sr:hover${a}`,`.g29-sr:focus-visible${a}`].concat(force?[`.g29-force .g29-sr${a}`]:[]).join(',\n');
  return `/* G29 Schablonen-Buttons für Slider Revolution 7
   Ebene: Button, Klassen „g29-sr g29-sr--variante“.
   Die Ebene ist nur das Textfeld (Größe/Padding aus SR). Das Pfeilfeld hängt
   das CSS rechts außen an, mit Schablonen-Schnitt dazwischen. */
@font-face {
  font-family: 'Nave';
  src: url('${fontUrl}') format('woff2');
  font-weight: 900;
  font-display: swap;
}

.g29-sr {
  --g29-bg: ${v0.bg};
  --g29-bg-hover: ${v0.bgH};
  --g29-fg: ${v0.fg};
  --g29-fg-hover: ${v0.fgH};
  --g29-wave-img: ${waveImg(v0.wave)};
  --g29-focus: #5e1f5a;
  --g29-cur: var(--g29-bg);
  --g29-icon: ${em(S.iconW)};
  --g29-cut: ${S.cut}px;
  --g29-arrow: ${em(S.arrowSize)};
  --g29-wave-h: ${em(S.wH)};
  border-radius: ${em(S.rBig)} 0 0 ${em(S.rSmall)} ${I};
  font-family: ${FONTS[S.font]} ${I};
  font-weight: ${S.font==='Marko One'?400:S.font==='Aptos'?700:900} ${I};${S.lower?'\n  text-transform: lowercase ${I};':''}
  overflow: visible ${I};
  color: var(--g29-fg) ${I};
  background-color: transparent ${I};
  background-image:
    linear-gradient(var(--g29-cur), var(--g29-cur)),
    var(--g29-wave-img),
    linear-gradient(var(--g29-cur), var(--g29-cur)) ${I};
  background-repeat: no-repeat, repeat-x, no-repeat ${I};
  background-origin: content-box, content-box, border-box ${I};
  background-clip: content-box, content-box, border-box ${I};
  background-size: calc(100% + 4px) 100%, calc(var(--g29-wave-h) * 1.6) var(--g29-wave-h), 100% 100% ${I};
  background-position: right -2px top, left 0 top calc(50% + .5em + ${2+S.wGap}px + var(--g29-wave-h) / 2), 0 0 ${I};
  border-color: transparent ${I};
  box-shadow: none ${I};
  text-decoration: none ${I};
  cursor: pointer;
  transition: color .2s ease, background-size ${(S.wDur/100).toFixed(2)}s ease ${I};
}
.g29-sr * { color: inherit ${I}; }
/* Pfeilfeld rechts außen, getrennt durch den Schablonen-Schnitt */
.g29-sr::before {
  content: '' ${I};
  position: absolute ${I};
  top: 0;
  bottom: 0;
  left: calc(100% + var(--g29-cut));
  width: var(--g29-icon);
  border-radius: 0 ${em(S.rSmall)} ${em(S.rArrow)} 0;
  background: var(--g29-cur);
}
/* Pfeil */
.g29-sr::after {
  content: '' ${I};
  position: absolute ${I};
  top: 50%;
  left: calc(100% + var(--g29-cut) + (var(--g29-icon) - var(--g29-arrow)) / 2);
  width: var(--g29-arrow);
  height: var(--g29-arrow);
  margin-top: calc(var(--g29-arrow) / -2);
  background: currentColor;
  -webkit-mask: url("${ARROW}") center / contain no-repeat;
  mask: url("${ARROW}") center / contain no-repeat;
  transition: transform .2s ease;
  pointer-events: none;
}
${H('')} {
  --g29-cur: var(--g29-bg-hover);
  color: var(--g29-fg-hover) ${I};
  background-size: 0% 100%, calc(var(--g29-wave-h) * 1.6) var(--g29-wave-h), 100% 100% ${I};
}
${H('::after')} {
  transform: translateX(${S.arrowShift}px);
}
.g29-sr:focus { outline: none; }
.g29-sr:focus-visible {
  outline: 3px solid var(--g29-focus) ${I};
  outline-offset: 4px ${I};
}
${S.vars.map(v=>`.g29-sr.${clsOf(v)} {${v.ground==='dunkel'?'\n  --g29-focus: #a3d1ae;':''}
  --g29-bg: ${v.bg};
  --g29-bg-hover: ${v.bgH};
  --g29-fg: ${v.fg};
  --g29-fg-hover: ${v.fgH};
  --g29-wave-img: ${waveImg(v.wave)};
}`).join('\n')}
@media (prefers-reduced-motion: reduce) {
  .g29-sr, .g29-sr::after { transition: none ${I}; }
}`;
}
function levelStyle(L){return `font-family:${FONTS[S.font]};font-weight:${S.font==='Marko One'?400:S.font==='Aptos'?700:900};font-size:${L.fs}px;line-height:${L.h}px;height:${L.h}px;padding:0 ${L.pad}px;margin-right:${L.ext}px;letter-spacing:${L.ls}px;${S.lower?'text-transform:lowercase;':''}white-space:nowrap`}
function clsOf(v){return (v.cls||'g29-sr--variante').trim().replace(/[^A-Za-z0-9_-]/g,'-')}
function ariaOf(v){const a=(v.aria||'').trim();return a||v.text}
function markup(v){return `<a class="g29-sr ${clsOf(v)}" href="${esc(v.href||'#')}" aria-label="${esc(ariaOf(v))}" style="${levelStyle(lv(LEVELS[level][1]))}">${esc(v.text)}</a>`}
function jsCode(){return `/* G29 Buttons · Barrierefreiheit
   Macht jede Ebene mit Klasse „g29-sr“ per Tastatur erreichbar und setzt das
   aria-label (aus dem Title-Attribut der Ebene, sonst aus dem sichtbaren Text). */
(function () {
  var HINT = ${S.newTab&&S.tabHint?"' (öffnet in neuem Tab)'":"''"};
  function fix(el) {
    if (el.getAttribute('data-g29')) return;
    el.setAttribute('data-g29', '1');
    var label = (el.getAttribute('title') || el.textContent || '').trim();
    var link = el.tagName === 'A' ? el : (el.closest('a') || el.querySelector('a'));
    var target = link || el;
    if (label) target.setAttribute('aria-label', label + HINT);
    el.removeAttribute('title');
    if (!link) {
      el.setAttribute('role', 'link');
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); el.click(); }
      });
    }
  }
  function scan() {
    var list = document.querySelectorAll('.g29-sr');
    for (var i = 0; i < list.length; i++) fix(list[i]);
  }
  scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();`}
function layerText(v){const a=(v.aria||'').trim();return `So richtest du die Variante „${v.name}“ in Slider Revolution 7 ein:

1. Ebene hinzufügen → Button
   Text: ${v.text}
   Kein Icon wählen – Pfeil und Pfeilfeld setzt das CSS rechts an.

2. Attribute (Layer Attributes)
   Classes: g29-sr ${clsOf(v)}
   Title:   ${a||v.text}
            (wird per Custom JS zum aria-label${S.newTab&&S.tabHint?', mit Zusatz „(öffnet in neuem Tab)“':''})

3. Aktion (Actions) → Klick → Link öffnen / Open URL
   URL:  ${v.href||'#'}
   Ziel: ${S.newTab?'neues Fenster / _blank':'gleiches Fenster / _self'}

4. Größe & Schrift (Style) – je Gerät eintragen
   Schrift: ${S.font}${S.font==='Nave'?' (Black, 900)':''}${S.lower?' · Text Transform: lowercase':''}
   Breite und Höhe: auto · Zeilenumbruch (Line Wrap): aus · Text Align: links
${'   '+['Gerät','Schrift','Zeilenhöhe','Padding L+R','Laufweite','Pfeilfeld'].map((x,i)=>x.padEnd(i?13:10)).join('')}
${LEVELS.map(([n,k])=>{const L=lv(k);return '   '+[n,L.fs+'px',L.h+'px',L.pad+'px',L.ls+'px','+'+L.ext+'px'].map((x,i)=>String(x).padEnd(i?13:10)).join('')}).join('\n')}
   Padding oben/unten: 0 · Rahmen: keiner
   Hintergrund, Ecken und Hover-Farben in SR: egal – das CSS übernimmt sie.
   Positionieren wie gewohnt in SR. Die Ebene ist nur das Textfeld; das
   Pfeilfeld ragt rechts um den Wert „Pfeilfeld“ heraus. Bei Ausrichtung
   rechts: X-Versatz um diesen Wert vergrößern. Bei Ausrichtung mittig:
   X um die Hälfte nach links.

5. Einmal pro Modul
   Moduleinstellungen → CSS/jQuery → Custom CSS: Reiter „2 · Custom CSS“
   Moduleinstellungen → CSS/jQuery → Custom JS:  Reiter „3 · Custom JS“`}
function fullCode(){return codeMode==='css'?css(S.fontUrl,false)+'\n':codeMode==='js'?jsCode()+'\n':layerText(S.vars[cur])+'\n'}
const HOW={layer:'Schritt für Schritt für die gewählte Variante. Variante wechseln: Namen in der Vorschau anklicken.',css:'Einmal pro Modul in Moduleinstellungen → CSS/jQuery → Custom CSS. Enthält alle Varianten. Liegt Nave schon unter Slider Revolution → Settings → Fonts → Custom Fonts, den @font-face-Block löschen.',js:'Einmal pro Modul in Moduleinstellungen → CSS/jQuery → Custom JS. Setzt aria-label und macht den Button per Tastatur bedienbar.'};
function render(){
  document.getElementById('live').textContent=css('nave-black.woff2',true,'cqi')+'\n.stage .g29-sr{position:relative;display:inline-block}';
  const hw=document.getElementById('howto');if(hw)hw.textContent=HOW[codeMode];
  const item=(v)=>{const i=S.vars.indexOf(v),f=r=>r.toFixed(1).replace('.',',');return `<div class="item">${markup(v)}<button class="nm" type="button" data-e="${i}" aria-current="${i===cur}">${esc(v.name)}</button><small>${f(ratio(v.fg,v.bg))} · ${f(ratio(v.fgH,v.bgH))}${Math.min(ratio(v.fg,v.bg),ratio(v.fgH,v.bgH))<4.5?' · nur große Schrift':''}</small></div>`};
  document.getElementById('lt').innerHTML=S.vars.filter(v=>v.ground!=='dunkel').map(item).join('');
  document.getElementById('dk').innerHTML=S.vars.filter(v=>v.ground==='dunkel').map(item).join('');
  document.getElementById('code').textContent=fullCode();
  const c=document.getElementById('cname');if(c)c.textContent=S.vars[cur].name;
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
}
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.k){S[t.dataset.k]=+t.value;document.getElementById('o-'+t.dataset.k).textContent=t.value+' '+t.dataset.u}
  else if(t.dataset.c){S.vars[cur][t.dataset.c]=t.value;buildVar()}
  else if(t.id==='vtext'){S.vars[cur].text=t.value;ariaCheck()}
  else if(t.id==='varia'){S.vars[cur].aria=t.value;ariaCheck()}
  else if(t.id==='vhref')S.vars[cur].href=t.value;
  else if(t.id==='newTab')S.newTab=t.checked;
  else if(t.id==='tabHint')S.tabHint=t.checked;
  else if(t.id==='vname'){S.vars[cur].name=t.value;buildSel()}
  else if(t.id==='vcls')S.vars[cur].cls=t.value;
  else if(t.id==='vground'){S.vars[cur].ground=t.value;buildSel()}
  else if(t.id==='vsel'){cur=+t.value;buildSel();buildVar()}
  else if(t.id==='white'){document.getElementById('stage').style.setProperty('--lt',t.checked?'#ffffff':'#fbf0dc');return}
  else if(t.id==='fontUrl')S.fontUrl=t.value;
  else if(t.id==='font')S.font=t.value;
  else if(t.id==='lower')S.lower=t.checked;
  else if(t.id==='force'){document.getElementById('stage').classList.toggle('g29-force',t.checked);return}
  else return;
  render();
});
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.dataset.h){S.vars[cur][t.dataset.c]=t.dataset.h;buildVar();render()}
  else if(t.dataset.e!==undefined){cur=+t.dataset.e;buildSel();buildVar();render();document.getElementById('vpanel').scrollIntoView({behavior:'smooth',block:'start'})}
  else if(t.dataset.lv!==undefined){level=+t.dataset.lv;document.querySelectorAll('#vw .tab').forEach(b=>b.setAttribute('aria-selected',b===t));render()}
  else if(t.dataset.m){codeMode=t.dataset.m;document.querySelectorAll('#cmodes .tab').forEach(b=>b.setAttribute('aria-selected',b===t));render()}
  else if(t.id==='vdup'||t.id==='vnew'){const base=t.id==='vdup'?S.vars[cur]:{name:'Neue Variante',cls:'g29-sr--neu',ground:'hell',bg:'#5e1f5a',bgH:'#ae2f89',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'mehr erfahren',aria:'mehr erfahren',href:'#'};const n=JSON.parse(JSON.stringify(base));if(t.id==='vdup'){n.name+=' (Kopie)';n.cls+='-2'}S.vars.splice(cur+1,0,n);cur++;buildSel();buildVar();render()}
  else if(t.id==='vdel'){const m=document.getElementById('vmsg');if(S.vars.length<2){m.textContent='Mindestens eine Variante muss bleiben.';m.hidden=false;return}if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Wirklich löschen?';setTimeout(()=>{t.dataset.sure='';t.textContent='Löschen'},3000);return}t.dataset.sure='';t.textContent='Löschen';S.vars.splice(cur,1);cur=Math.max(0,cur-1);buildSel();buildVar();render()}
  else if(t.id==='reset'){if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Wirklich zurücksetzen?';setTimeout(()=>{t.dataset.sure='';t.textContent='Zurücksetzen'},3000);return}t.dataset.sure='';t.textContent='Zurücksetzen';S=JSON.parse(JSON.stringify(DEF));cur=0;build();render()}
  else if(t.id==='copy'||t.id==='copyTop')copy();
});
document.addEventListener('click',e=>{if(e.target.closest('.stage a'))e.preventDefault()});
async function copy(){
  const ok=document.getElementById('ok');
  try{await navigator.clipboard.writeText(fullCode());ok.textContent='Kopiert'}
  catch(e){const r=document.createRange();r.selectNodeContents(document.getElementById('code'));const s=getSelection();s.removeAllRanges();s.addRange(r);ok.textContent='Markiert – mit Strg/Cmd+C kopieren'}
  ok.hidden=false;setTimeout(()=>ok.hidden=true,2500);
}
build();render();
}
