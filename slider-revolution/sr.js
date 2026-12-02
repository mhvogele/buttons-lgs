{
const PAL=[['Violett','#5e1f5a'],['Beige','#fbf0dc'],['Orange','#f0901f'],['Helltürkis','#a3d1ae'],['Dunkeltürkis','#33b294'],['Magenta','#ae2f89'],['Rosé','#e6185e'],['Weiß','#ffffff']];
const DEF={h:50,cut:4,rBig:22,rSmall:5,rArrow:35,iconW:50,padX:28,
  font:'Nave',fs:18,ls:1,lower:true,fontUrl:'/wp-content/uploads/fonts/nave-black.woff2',
  wGap:-3,wH:7,wSw:2,wDur:45,arrowShift:4,arrowSize:17,
  fsM:14,hM:40,padXM:14,bpMin:360,bpMax:1200,newTab:true,tabHint:true,
  v3grounds:true,
  vars:[
    {name:'Violett',cls:'g29-btn--violett',ground:'hell',bg:'#5e1f5a',bgH:'#ae2f89',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'mehr erfahren',aria:'mehr erfahren',href:'#'},
    {name:'Magenta',cls:'g29-btn--magenta',ground:'hell',bg:'#ae2f89',bgH:'#5e1f5a',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'mehr erfahren',aria:'mehr erfahren',href:'#'},
    {name:'Rosé',cls:'g29-btn--rose',ground:'hell',bg:'#e6185e',bgH:'#5e1f5a',fg:'#ffffff',fgH:'#fbf0dc',wave:'#a3d1ae',text:'tickets sichern',aria:'mehr erfahren',href:'#'},
    {name:'Orange',cls:'g29-btn--orange',ground:'hell',bg:'#f0901f',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#f0901f',text:'zum programm',aria:'mehr erfahren',href:'#'},
    {name:'Dunkeltürkis',cls:'g29-btn--dunkeltuerkis',ground:'hell',bg:'#33b294',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#33b294',text:'anfahrt planen',aria:'mehr erfahren',href:'#'},
    {name:'Helltürkis',cls:'g29-btn--helltuerkis',ground:'hell',bg:'#a3d1ae',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#a3d1ae',text:'unser garten',aria:'mehr erfahren',href:'#'},
    {name:'Weiß',cls:'g29-btn--weiss',ground:'hell',bg:'#ffffff',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#a3d1ae',text:'kontakt',aria:'mehr erfahren',href:'#'},
    {name:'Beige auf Violett',cls:'g29-btn--beige-dunkel',ground:'dunkel',bg:'#fbf0dc',bgH:'#a3d1ae',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#5e1f5a',text:'programm ansehen',aria:'mehr erfahren',href:'#'},
    {name:'Helltürkis auf Violett',cls:'g29-btn--helltuerkis-dunkel',ground:'dunkel',bg:'#a3d1ae',bgH:'#fbf0dc',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#ae2f89',text:'unser garten',aria:'mehr erfahren',href:'#'},
    {name:'Orange auf Violett',cls:'g29-btn--orange-dunkel',ground:'dunkel',bg:'#f0901f',bgH:'#fbf0dc',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#e6185e',text:'zum programm',aria:'mehr erfahren',href:'#'},
    {name:'Rosé auf Violett',cls:'g29-btn--rose-dunkel',ground:'dunkel',bg:'#e6185e',bgH:'#fbf0dc',fg:'#ffffff',fgH:'#5e1f5a',wave:'#e6185e',text:'tickets sichern',aria:'mehr erfahren',href:'#'},
    {name:'Dunkeltürkis auf Violett',cls:'g29-btn--dunkeltuerkis-dunkel',ground:'dunkel',bg:'#33b294',bgH:'#fbf0dc',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#33b294',text:'anfahrt planen',aria:'mehr erfahren',href:'#'},
    {name:'Weiß auf Violett',cls:'g29-btn--weiss-dunkel',ground:'dunkel',bg:'#ffffff',bgH:'#f0901f',fg:'#5e1f5a',fgH:'#5e1f5a',wave:'#5e1f5a',text:'kontakt',aria:'mehr erfahren',href:'#'},
    {name:'Violett auf Orange',cls:'g29-btn--violett-orange',ground:'orange',bg:'#5e1f5a',bgH:'#ae2f89',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#f0901f',text:'mehr erfahren',aria:'mehr erfahren',href:'#'},
    {name:'Weiß auf Orange',cls:'g29-btn--weiss-orange',ground:'orange',bg:'#ffffff',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#f0901f',text:'kontakt',aria:'mehr erfahren',href:'#'},
    {name:'Beige auf Orange',cls:'g29-btn--beige-orange',ground:'orange',bg:'#fbf0dc',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#f0901f',text:'zum programm',aria:'mehr erfahren',href:'#'},
    {name:'Violett auf Helltürkis',cls:'g29-btn--violett-helltuerkis',ground:'helltuerkis',bg:'#5e1f5a',bgH:'#ae2f89',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'mehr erfahren',aria:'mehr erfahren',href:'#'},
    {name:'Magenta auf Helltürkis',cls:'g29-btn--magenta-helltuerkis',ground:'helltuerkis',bg:'#ae2f89',bgH:'#5e1f5a',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'unser garten',aria:'mehr erfahren',href:'#'},
    {name:'Rosé auf Helltürkis',cls:'g29-btn--rose-helltuerkis',ground:'helltuerkis',bg:'#e6185e',bgH:'#5e1f5a',fg:'#ffffff',fgH:'#fbf0dc',wave:'#a3d1ae',text:'tickets sichern',aria:'mehr erfahren',href:'#'},
    {name:'Violett auf Dunkeltürkis',cls:'g29-btn--violett-dunkeltuerkis',ground:'dunkeltuerkis',bg:'#5e1f5a',bgH:'#ae2f89',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#33b294',text:'mehr erfahren',aria:'mehr erfahren',href:'#'},
    {name:'Weiß auf Dunkeltürkis',cls:'g29-btn--weiss-dunkeltuerkis',ground:'dunkeltuerkis',bg:'#ffffff',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#33b294',text:'kontakt',aria:'mehr erfahren',href:'#'},
    {name:'Beige auf Dunkeltürkis',cls:'g29-btn--beige-dunkeltuerkis',ground:'dunkeltuerkis',bg:'#fbf0dc',bgH:'#5e1f5a',fg:'#5e1f5a',fgH:'#fbf0dc',wave:'#33b294',text:'anfahrt planen',aria:'mehr erfahren',href:'#'}
  ]};
const KEY='g29-srhtml-editor-v1';
let S=JSON.parse(JSON.stringify(DEF)),cur=0,light='#fbf0dc',codeMode='one';
try{
  const s=JSON.parse(localStorage.getItem(KEY)||'null');
  if(s&&s.vars)S=Object.assign(S,s);
  for(const k of ['fsM','hM','padXM','bpMin','bpMax'])if(S[k]==null)S[k]=DEF[k];
  for(const k of ['newTab','tabHint'])if(S[k]==null)S[k]=DEF[k];
  for(const v of S.vars){if(v.aria==null)v.aria='mehr erfahren';if(v.href==null)v.href='#'}
  {const OLD={h:64,rBig:28,rSmall:6,rArrow:45,iconW:64,padX:40,fs:22,wGap:-4,wH:8,arrowSize:20};
   if(S.h===64&&S.iconW===64)for(const k in OLD)if(S[k]===OLD[k])S[k]=DEF[k];}
  if(s&&s.vars&&!s.v3grounds){for(const d of DEF.vars)if(['orange','helltuerkis','dunkeltuerkis'].includes(d.ground)&&!S.vars.some(v=>v.cls===d.cls))S.vars.push(JSON.parse(JSON.stringify(d)));S.v3grounds=true}
  if(S.fsM===16&&S.hM===50&&S.padXM===22){S.fsM=DEF.fsM;S.hM=DEF.hM;S.padXM=DEF.padXM}
}catch(e){}

const FONTS={'Nave':"'Nave', 'Marko One', Georgia, serif",'Marko One':"'Marko One', Georgia, serif",'Aptos':"Aptos, system-ui, -apple-system, 'Segoe UI', sans-serif"};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const sliders={
  form:[['h','Höhe',36,100,1,'px'],['cut','Schablonen-Schnitt',0,14,1,'px'],['rBig','Radius oben links',0,64,1,'px'],['rSmall','Radius kleine Ecken',0,24,1,'px'],['rArrow','Bogen unten rechts',0,100,1,'px'],['iconW','Breite Pfeilfeld',36,120,1,'px'],['padX','Innenabstand Text',8,80,1,'px']],
  type:[['fs','Schriftgröße',12,40,1,'px'],['ls','Laufweite',-4,16,1,'/100 em']],
  mob:[['fsM','Schriftgröße am Handy',11,32,1,'px'],['hM','Höhe am Handy',32,100,1,'px'],['padXM','Innenabstand am Handy',6,80,1,'px'],['bpMin','Klein ab Bildschirmbreite ≤',300,600,10,'px'],['bpMax','Voll ab Bildschirmbreite ≥',700,1600,10,'px']],
  wave:[['wGap','Abstand Welle ↔ Text',-14,12,1,'px'],['wH','Wellenhöhe',3,16,1,'px'],['wSw','Linienstärke',1,4,.5,'px'],['wDur','Einlaufzeit',0,120,5,'/100 s'],['arrowShift','Pfeil bei Hover',0,12,1,'px'],['arrowSize','Pfeilgröße',12,32,1,'px']]
};
function slider([k,l,mi,ma,st,u]){return `<div class="row"><label for="s-${k}">${l}</label><output id="o-${k}">${S[k]} ${u}</output><input type="range" id="s-${k}" data-k="${k}" data-u="${u}" min="${mi}" max="${ma}" step="${st}" value="${S[k]}"></div>`}
function build(){
  document.getElementById('form').innerHTML=sliders.form.map(slider).join('');
  document.getElementById('type').innerHTML=`<label class="f"><span>Schrift</span><select id="font">${Object.keys(FONTS).map(f=>`<option ${f===S.font?'selected':''}>${f}</option>`).join('')}</select></label>`+sliders.type.map(slider).join('')+
   `<label class="chk"><input type="checkbox" id="lower" ${S.lower?'checked':''}> Kleinbuchstaben erzwingen</label><label class="f"><span>Pfad zur Nave-Datei in WordPress</span><input type="text" id="fontUrl" value="${esc(S.fontUrl)}"></label>`;
  document.getElementById('wave').innerHTML=sliders.wave.map(slider).join('');
  document.getElementById('mob').innerHTML=`<p class="note">Zwischen den beiden Bildschirmbreiten wird alles fließend kleiner: Schrift, Höhe, Abstände, Radien, Pfeil und Welle. Werte oben gelten für Desktop.</p>`+sliders.mob.map(slider).join('');
  document.getElementById('newTab').checked=S.newTab;document.getElementById('tabHint').checked=S.tabHint;
  buildSel();buildVar();
}
const GROUNDS=[['hell','hell (Beige/Weiß)','auf hellem Grund','lt'],['dunkel','dunkel (Violett)','auf Violett','dk'],['orange','Orange','auf Orange','or'],['helltuerkis','Helltürkis','auf Helltürkis','ht'],['dunkeltuerkis','Dunkeltürkis','auf Dunkeltürkis','dt']];
const gOf=v=>GROUNDS.find(g=>g[0]===v.ground)||GROUNDS[0];
function buildSel(){document.getElementById('vsel').innerHTML=S.vars.map((v,i)=>`<option value="${i}" ${i===cur?'selected':''}>${esc(v.name)} · ${gOf(v)[2]}</option>`).join('');const c=document.getElementById('cname');if(c)c.textContent=S.vars[cur].name}
const COLS=[['bg','Fläche'],['bgH','Fläche bei Hover'],['fg','Schrift & Pfeil'],['fgH','Schrift bei Hover'],['wave','Welle']];
function buildVar(){
  const v=S.vars[cur];
  document.getElementById('vars').innerHTML=`<label class="f"><span>Name</span><input type="text" id="vname" value="${esc(v.name)}"></label>
  <label class="f"><span>CSS-Klasse</span><input type="text" id="vcls" value="${esc(v.cls)}" spellcheck="false"></label>
  <label class="f"><span>Für Untergrund</span><select id="vground">${GROUNDS.map(g=>`<option value="${g[0]}" ${gOf(v)[0]===g[0]?'selected':''}>${g[1]}</option>`).join('')}</select></label>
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

const WAVE='M1 9 Q9 1 17 9 Q25 1 33 9 Q41 1 49 9 Q57 1 65 9 Q73 1 81 9 Q89 1 95 7';
function fl(min,max,u){min=Math.round(min*10)/10;max=Math.round(max*10)/10;if(min===max)return max+'px';const a=Math.min(min,max),b=Math.max(min,max),lo=S.bpMin,hi=Math.max(S.bpMax,S.bpMin+10);return `clamp(${a}px, calc(${min}px + ${(max-min).toFixed(1)} * (100${u} - ${lo}px) / ${hi-lo}), ${b}px)`}
function css(fontUrl,force,u='vw'){
  const k=S.hM/S.h,F=(v)=>fl(v*k,v,u);
  const v0=S.vars[0],hov=s=>force?`.g29-force ${s}`:'';
  const H=(a)=>[`.g29-btn:hover ${a}`,`.g29-btn:focus-visible ${a}`].concat(force?[`.g29-force .g29-btn ${a}`]:[]).join(',\n  ');
  return `  @font-face {
    font-family: 'Nave';
    src: url('${fontUrl}') format('woff2');
    font-weight: 900;
    font-display: swap;
  }

  .g29-btn {
    --g29-bg: ${v0.bg};
    --g29-bg-hover: ${v0.bgH};
    --g29-fg: ${v0.fg};
    --g29-fg-hover: ${v0.fgH};
    --g29-wave: ${v0.wave};
    display: inline-flex;
    align-items: stretch;
    gap: ${S.cut}px;
    height: ${fl(S.hM,S.h,u)};
    max-width: 100%;
    text-decoration: none !important;
    cursor: pointer;
    line-height: 1 !important;
    white-space: nowrap !important;
    vertical-align: top;
    box-sizing: border-box;
  }
  .g29-btn * { box-sizing: border-box; }
  .g29-btn__label,
  .g29-btn__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--g29-bg);
    color: var(--g29-fg);
    transition: background-color .2s ease, color .2s ease;
  }
  .g29-btn__label {
    padding: 0 ${fl(S.padXM,S.padX,u)};
    border-radius: ${F(S.rBig)} 0 0 ${F(S.rSmall)};
    font-family: ${FONTS[S.font]};
    font-size: ${fl(S.fsM,S.fs,u)};
    font-weight: ${S.font==='Marko One'?400:S.font==='Aptos'?700:900};
    line-height: 1;
    letter-spacing: ${(S.ls/100).toFixed(2)}em;${S.lower?'\n    text-transform: lowercase;':''}
    white-space: nowrap;
  }
  .g29-btn__icon {
    width: ${F(S.iconW)};
    flex: none;
    border-radius: 0 ${F(S.rSmall)} ${F(S.rArrow)} 0;
  }
  .g29-btn__icon svg {
    width: ${F(S.arrowSize)};
    height: ${F(S.arrowSize)};
    transition: transform .2s ease;
  }
  .g29-btn__text {
    position: relative;
    display: inline-block;
    padding-top: 4px;
  }
  .g29-btn__wave {
    position: absolute;
    left: 0;
    top: calc(100% ${S.wGap<0?'-':'+'} ${Math.abs(S.wGap)}px);
    width: 100%;
    height: ${F(S.wH)};
    overflow: visible;
    pointer-events: none;
    clip-path: inset(-4px 100% -4px 0);
    transition: clip-path ${(S.wDur/100).toFixed(2)}s ease;
  }
  .g29-btn__wave path {
    fill: none;
    stroke: var(--g29-wave);
    stroke-width: ${S.wSw};
    stroke-linecap: round;
  }
  ${H('.g29-btn__label')},
  ${H('.g29-btn__icon')} {
    background: var(--g29-bg-hover);
    color: var(--g29-fg-hover);
  }
  ${H('.g29-btn__wave')} {
    clip-path: inset(-4px 0 -4px 0);
  }
  ${H('.g29-btn__icon svg')} {
    transform: translateX(${S.arrowShift}px);
  }
  .g29-btn:focus { outline: none; }
  .g29-btn:focus-visible {
    outline: 3px solid var(--g29-focus, #5e1f5a);
    outline-offset: 4px;
    border-radius: 8px;
  }
${S.vars.map(v=>`  .g29-btn.${clsOf(v)} {${v.ground==='dunkel'?'\n    --g29-focus: #a3d1ae;':''}
    --g29-bg: ${v.bg};
    --g29-bg-hover: ${v.bgH};
    --g29-fg: ${v.fg};
    --g29-fg-hover: ${v.fgH};
    --g29-wave: ${v.wave};
  }`).join('\n')}
  @media (prefers-reduced-motion: reduce) {
    .g29-btn__wave, .g29-btn__icon svg, .g29-btn__label, .g29-btn__icon { transition: none; }
  }`;
}
function clsOf(v){return (v.cls||'g29-btn--variante').trim().replace(/[^A-Za-z0-9_-]/g,'-')}
function ariaOf(v){const a=(v.aria||'').trim();if(!a)return '';return a+(S.newTab&&S.tabHint?' (öffnet in neuem Tab)':'')}
function markup(v){const a=ariaOf(v);return `<a class="g29-btn ${clsOf(v)}" href="${esc(v.href||'#')}"${S.newTab?' target="_blank" rel="noopener noreferrer"':''}${a?` aria-label="${esc(a)}"`:''}>
  <span class="g29-btn__label">
    <span class="g29-btn__text">${esc(v.text)}
      <svg class="g29-btn__wave" viewBox="0 0 96 10" preserveAspectRatio="none" aria-hidden="true">
        <path vector-effect="non-scaling-stroke" d="${WAVE}"/>
      </svg>
    </span>
  </span>
  <span class="g29-btn__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
  </span>
</a>`}
function cssCode(){return `/* G29 Schablonen-Buttons für Slider Revolution 7
   Einmal pro Modul: Moduleinstellungen → CSS/jQuery → Custom CSS */
${css(S.fontUrl,false).replace(/^  /gm,'')}
`}
function oneLine(v){return markup(v).replace(/\n\s*/g,'')}
function fullCode(){
  if(codeMode==='css')return cssCode();
  const v=S.vars[cur];
  return `So setzt du die Variante „${v.name}“ in Slider Revolution 7 ein:

1. Ebene hinzufügen → Text
2. In das Inhaltsfeld der Ebene genau diese eine Zeile einfügen:

${oneLine(v)}

3. Ebene einstellen
   Breite und Höhe: auto
   Zeilenumbruch (Line Wrap): aus
   „Resize Between Devices“ für Text und Padding: aus
   (der Button skaliert über das CSS selbst mit der Bildschirmbreite)
   Padding, Hintergrund, Rahmen: 0 bzw. keiner
   Keine Klick-Aktion auf die Ebene legen – der Link steckt im HTML.

4. Positionieren wie gewohnt in SR (Ausrichtung, X/Y).

5. Einmal pro Modul: Reiter „Custom CSS“ unter
   Moduleinstellungen → CSS/jQuery → Custom CSS einfügen.`}
const HOW={one:'Nur die eine HTML-Zeile aus Schritt 2 in die Text-Ebene kopieren – „Code kopieren“ kopiert genau diese Zeile. Variante wechseln: Namen in der Vorschau anklicken.',css:'Einmal pro Modul in Moduleinstellungen → CSS/jQuery → Custom CSS. Enthält alle Varianten. Liegt Nave schon unter Slider Revolution → Settings → Fonts → Custom Fonts, den @font-face-Block löschen.'};
function render(){
  document.getElementById('live').textContent=css('nave-black.woff2',true,'cqi').replace(/^  /gm,'');
  const item=(v)=>{const i=S.vars.indexOf(v),f=r=>r.toFixed(1).replace('.',',');return `<div class="item">${markup(v)}<button class="nm" type="button" data-e="${i}" aria-current="${i===cur}">${esc(v.name)}</button><small>${f(ratio(v.fg,v.bg))} · ${f(ratio(v.fgH,v.bgH))}${Math.min(ratio(v.fg,v.bg),ratio(v.fgH,v.bgH))<4.5?' · nur große Schrift':''}</small></div>`};
  for(const g of GROUNDS){const el=document.getElementById(g[3]);if(!el)continue;const list=S.vars.filter(v=>gOf(v)[0]===g[0]);el.innerHTML=list.map(item).join('');el.hidden=!list.length}
  document.getElementById('code').textContent=fullCode();
  const hw=document.getElementById('howto');if(hw)hw.textContent=HOW[codeMode];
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
  else if(t.dataset.w!==undefined){const st=document.getElementById('stage'),w=+t.dataset.w;st.style.width=w?w+'px':'';st.classList.toggle('narrow',w>0&&w<600);document.querySelectorAll('#vw .tab').forEach(b=>b.setAttribute('aria-selected',b===t))}
  else if(t.dataset.m){codeMode=t.dataset.m;document.querySelectorAll('#cmodes .tab').forEach(b=>b.setAttribute('aria-selected',b===t));render()}
  else if(t.id==='vdup'||t.id==='vnew'){const base=t.id==='vdup'?S.vars[cur]:{name:'Neue Variante',cls:'g29-btn--neu',ground:'hell',bg:'#5e1f5a',bgH:'#ae2f89',fg:'#fbf0dc',fgH:'#fbf0dc',wave:'#a3d1ae',text:'mehr erfahren',aria:'mehr erfahren',href:'#'};const n=JSON.parse(JSON.stringify(base));if(t.id==='vdup'){n.name+=' (Kopie)';n.cls+='-2'}S.vars.splice(cur+1,0,n);cur++;buildSel();buildVar();render()}
  else if(t.id==='vdel'){const m=document.getElementById('vmsg');if(S.vars.length<2){m.textContent='Mindestens eine Variante muss bleiben.';m.hidden=false;return}if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Wirklich löschen?';setTimeout(()=>{t.dataset.sure='';t.textContent='Löschen'},3000);return}t.dataset.sure='';t.textContent='Löschen';S.vars.splice(cur,1);cur=Math.max(0,cur-1);buildSel();buildVar();render()}
  else if(t.id==='reset'){if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Wirklich zurücksetzen?';setTimeout(()=>{t.dataset.sure='';t.textContent='Zurücksetzen'},3000);return}t.dataset.sure='';t.textContent='Zurücksetzen';S=JSON.parse(JSON.stringify(DEF));cur=0;build();render()}
  else if(t.id==='copy'||t.id==='copyTop')copy();
});
document.addEventListener('click',e=>{if(e.target.closest('.stage a'))e.preventDefault()});
async function copy(){
  const ok=document.getElementById('ok');
  try{await navigator.clipboard.writeText(codeMode==='one'?oneLine(S.vars[cur]):fullCode());ok.textContent='Kopiert'}
  catch(e){const r=document.createRange();r.selectNodeContents(document.getElementById('code'));const s=getSelection();s.removeAllRanges();s.addRange(r);ok.textContent='Markiert – mit Strg/Cmd+C kopieren'}
  ok.hidden=false;setTimeout(()=>ok.hidden=true,2500);
}
build();render();
}
