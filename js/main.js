'use strict';
const referencePreview=new URLSearchParams(location.search).get('preview')==='1';
const story=referencePreview?window.PREVIEW_STORY:window.CHRONICLE;
const chapters=story.map(scene=>scene.title);
const roman=['I','II','III','IV','V','VI','VII','VIII'];
const tabs=[...document.querySelectorAll('[role=tab]')];
const book=document.querySelector('#book');
let active=0;
function showChapter(i,scroll=false){
 active=Math.max(0,Math.min(chapters.length-1,i));
 const scene=story[active];
 document.querySelector('#chapter-title').textContent=scene.title;
 document.querySelector('#folio-chapter').textContent='Chapter '+roman[active];
 document.querySelector('#chapter-text').textContent=scene.narration;
 document.querySelector('#chapter-dialogue').textContent=scene.dialogue;
 document.querySelector('#scene-caption').textContent=scene.caption;
 document.querySelector('#chapter-document summary').textContent=scene.documentTitle;
 document.querySelector('#document-text').textContent=scene.document;
 document.querySelector('#folio-left').textContent=String(active*2+1).padStart(2,'0');
 document.querySelector('#folio-right').textContent=String(active*2+2).padStart(2,'0');
 book.classList.remove('is-turning');void book.offsetWidth;book.classList.add('is-turning');
 document.querySelector('#chapter-number').textContent='Chapter '+roman[active];
 const slot=document.querySelector('#chapter-art');
 slot.querySelector('span').textContent='Original pixel scene · '+String(active+1).padStart(2,'0');
 if(referencePreview) applyCrop(slot,'storyboard.png',storyCrops[active]);
 else setOriginal(slot,scene.image,scene.alt);
 document.querySelector('#reading-progress').textContent='Scene '+(active+1)+' of '+chapters.length;
 document.querySelector('#chapter-document').open=false;
 document.querySelector('#decision').hidden=active!==4;
 document.querySelector('#choice-result').textContent='';
 document.querySelectorAll('#choice-buttons button').forEach(b=>b.setAttribute('aria-pressed','false'));
 document.querySelector('#prev').disabled=active===0;
 document.querySelector('#next').textContent=active===chapters.length-1?'Explore archive':'Continue reading';
 const selected=active<1?0:active<3?1:active<5?2:3;
 tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===selected));t.tabIndex=j===selected?0:-1;});
 book.setAttribute('aria-labelledby',tabs[selected].id);
 if(scroll){document.querySelector('#chronicle').scrollIntoView({block:'start'});}
}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>showChapter(Number(t.dataset.chapter)));t.addEventListener('keydown',e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();tabs[j].focus();showChapter(Number(tabs[j].dataset.chapter));});});
document.querySelector('#prev').addEventListener('click',()=>showChapter(active-1));
document.querySelector('#next').addEventListener('click',()=>{if(active===chapters.length-1){document.querySelector('#archive').scrollIntoView({block:'start'});document.querySelector('#archive summary').focus({preventScroll:true});}else showChapter(active+1);});
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{showChapter(Number(b.dataset.go),true);tabs.find(t=>t.getAttribute('aria-selected')==='true').focus({preventScroll:true});}));
const cards=[...document.querySelectorAll('.evidence details')],examined=new Set(),progress=document.querySelector('#progress'),compare=document.querySelector('#compare'),comparison=document.querySelector('#comparison');
function update(){progress.textContent='Evidence opened: '+examined.size+' of '+cards.length;}
cards.forEach((c,i)=>c.addEventListener('toggle',()=>{if(c.open)examined.add(i);update();}));
compare.addEventListener('click',()=>{comparison.hidden=!comparison.hidden;compare.setAttribute('aria-expanded',String(!comparison.hidden));});
document.querySelector('#reset').addEventListener('click',()=>{cards.forEach(c=>c.open=false);examined.clear();comparison.hidden=true;compare.setAttribute('aria-expanded','false');update();});
// The AI sheets are only displayed in an explicitly requested planning preview.
const storyCrops=[[73,222,290,221],[396,222,288,221],[720,222,288,221],[1043,222,288,221],[73,555,290,219],[396,555,288,219],[720,555,288,219],[1043,555,288,219]];
const backgroundCrops=[[30,193,328,279],[1050,549,328,287]];
const portraitCrops=[[12,98,164,364],[359,100,153,363],[710,96,144,367],[1038,98,156,368]];
function applyCrop(el,file,[x,y,w,h]){el.classList.add('reference-art');el.style.backgroundImage='url("'+file+'")';el.style.setProperty('--sheet-size',(1408/w*100)+'% '+(1056/h*100)+'%');el.style.setProperty('--sheet-position',(x/(1408-w)*100)+'% '+(y/(1056-h)*100)+'%');el.style.setProperty('--crop-ratio',w+' / '+h);el.setAttribute('role','img');el.setAttribute('aria-label','AI-generated visual planning reference');}
const imageVersions=new WeakMap();
function setOriginal(el,path,alt){const token=(imageVersions.get(el)||0)+1;imageVersions.set(el,token);el.querySelectorAll('img').forEach(img=>img.remove());const label=el.querySelector('span');if(label)label.hidden=false;const img=new Image();img.alt=alt;img.onload=()=>{if(imageVersions.get(el)!==token)return;if(label)label.hidden=true;else el.textContent='';el.appendChild(img);};img.src=path;}
if(referencePreview){document.body.classList.add('reference-preview');document.querySelector('#preview-notice').hidden=false;document.querySelectorAll('.landscape').forEach((el,i)=>applyCrop(el,'backgrounds.png',backgroundCrops[i]));document.querySelectorAll('.portrait').forEach((el,i)=>applyCrop(el,'characters.png',portraitCrops[i]));document.querySelectorAll('.thumbnail').forEach((el,i)=>applyCrop(el,'storyboard.png',storyCrops[i]));}else{document.querySelectorAll('.landscape').forEach((el,i)=>setOriginal(el,'assets/images/'+['valemont','aurelia'][i]+'.png',['Kingdom of Valemont','Republic of Aurelia'][i]));document.querySelectorAll('.portrait').forEach((el,i)=>setOriginal(el,'assets/images/'+['eleanor','celeste','adrian','laurent'][i]+'.png',['Eleanor','Celeste','Adrian','Professor Laurent'][i]));document.querySelectorAll('.thumbnail').forEach((el,i)=>setOriginal(el,story[i].image,'Scene '+(i+1)+': '+story[i].title));}
// The storybook landing page uses the same artwork policy as the rest of the site.
const heroArt=document.querySelector('#hero-art');
const journeyArt=[...document.querySelectorAll('.journey-art')];
if(referencePreview){
 applyCrop(heroArt,'backgrounds.png',backgroundCrops[0]);
 applyCrop(journeyArt[0],'storyboard.png',storyCrops[0]);
 applyCrop(journeyArt[1],'characters.png',portraitCrops[1]);
 applyCrop(journeyArt[2],'storyboard.png',storyCrops[7]);
}else{
 setOriginal(heroArt,'assets/images/valemont.png','');
 setOriginal(journeyArt[0],story[0].image,'');
 setOriginal(journeyArt[1],'assets/images/celeste.png','');
 setOriginal(journeyArt[2],story[7].image,'');
}
const decisionOptions=referencePreview?window.PREVIEW_CHOICES:window.CHRONICLE_CHOICES;
const choiceBox=document.querySelector('#choice-buttons');
decisionOptions.forEach((option,i)=>{const b=document.createElement('button');b.type='button';b.textContent=option.label;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{choiceBox.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('#choice-result').textContent=option.result;});choiceBox.appendChild(b);});
document.querySelector('#clear-choice').addEventListener('click',()=>{choiceBox.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));document.querySelector('#choice-result').textContent='';});
function updateDigital(mode){const context=mode==='context';document.querySelector('#digital-input').textContent=context?'Official record plus manuscript, correspondence and documented contributions.':'Official attribution alone; other contributions not recorded.';document.querySelector('#digital-output').textContent=context?'A contextual account can identify the omitted contribution and distinguish attribution from evidence.':'A system using only this record may reproduce the incomplete attribution.';document.querySelector('#digital-reflection').textContent=context?'More context can support a correction, but human review, consent and accountable procedures still matter.':'An omission may be repeated as if it were neutral historical knowledge. This is a possible feedback mechanism, not a measured AI outcome.';}
document.querySelectorAll('input[name="archive-mode"]').forEach(input=>input.addEventListener('change',()=>updateDigital(input.value)));updateDigital('official');
const archiveContent=referencePreview?window.PREVIEW_EVIDENCE:window.CHRONICLE_EVIDENCE;
document.querySelectorAll('.evidence details p').forEach((p,i)=>p.textContent=archiveContent[i][1]);
if(referencePreview){
 document.querySelector('#premise').textContent='Two generations. Two kinds of exclusion. One incomplete history.';
 document.querySelectorAll('#world article > p:last-child').forEach((p,i)=>p.textContent=['A monarchy in which noble succession is restricted by law; women may manage estates but cannot inherit designated titles.','A republic with formal equality, open education and unequal informal access to academic authority.'][i]);
 document.querySelectorAll('#characters article > p:last-child').forEach((p,i)=>p.textContent=['A former noblewoman whose estate management is ignored by the succession law.','A scholar who turns practical knowledge into an invention and seeks recognition for her work.','A colleague who exploits his access to academic networks and accepts another person’s credit.','A respected professor who believes in formal equality but reinforces established hierarchies.'][i]);
 document.querySelectorAll('.evidence details p').forEach((p,i)=>p.textContent=window.PREVIEW_EVIDENCE[i][1]);
 document.querySelector('#archive article > p').textContent='Examine fictional records and the conditions under which each was created.';
 document.querySelectorAll('#comparison .record p').forEach((p,i)=>p.textContent=['The gazette lists Adrian as inventor and no other contributor.','The dated notebook, witness notes and presentation agreement support Celeste’s contribution.'][i]);
 document.querySelector('#comparison > p').textContent='The evidence supports a request for correction, but does not guarantee an institutional remedy.';
 document.querySelector('#about-analysis').textContent='This fictional draft compares legal exclusion, informal gatekeeping and the role of media in creating institutional memory. The digital archive simulation links these mechanisms to the course readings.';
 const list=document.createElement('ul');window.PREVIEW_REFERENCES.forEach(r=>{const li=document.createElement('li');li.textContent=r;list.appendChild(li)});document.querySelector('#source-list').replaceWith(list);
}
showChapter(0);
