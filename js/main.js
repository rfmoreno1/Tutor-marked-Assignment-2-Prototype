'use strict';
const story=window.CHRONICLE;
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
const referencePreview=new URLSearchParams(location.search).get('preview')==='1';
const storyCrops=[[73,209,290,233],[396,209,288,233],[720,209,288,233],[1043,209,288,233],[73,541,290,233],[396,541,288,233],[720,541,288,233],[1043,541,288,233]];
const backgroundCrops=[[30,193,328,279],[1050,549,328,277]];
const portraitCrops=[[12,99,164,362],[362,103,151,359],[717,99,149,363],[1039,99,147,364]];
function applyCrop(el,file,[x,y,w,h]){el.classList.add('reference-art');el.style.backgroundImage='url("'+file+'")';el.style.setProperty('--sheet-size',(1408/w*100)+'% '+(1056/h*100)+'%');el.style.setProperty('--sheet-position',(x/(1408-w)*100)+'% '+(y/(1056-h)*100)+'%');el.style.setProperty('--crop-ratio',w+' / '+h);el.setAttribute('role','img');el.setAttribute('aria-label','AI-generated visual planning reference');}
const imageVersions=new WeakMap();
function setOriginal(el,path,alt){const token=(imageVersions.get(el)||0)+1;imageVersions.set(el,token);el.querySelectorAll('img').forEach(img=>img.remove());const label=el.querySelector('span');if(label)label.hidden=false;const img=new Image();img.alt=alt;img.onload=()=>{if(imageVersions.get(el)!==token)return;if(label)label.hidden=true;else el.textContent='';el.appendChild(img);};img.src=path;}
if(referencePreview){document.body.classList.add('reference-preview');document.querySelector('#preview-notice').hidden=false;document.querySelectorAll('.landscape').forEach((el,i)=>applyCrop(el,'backgrounds.png',backgroundCrops[i]));document.querySelectorAll('.portrait').forEach((el,i)=>applyCrop(el,'characters.png',portraitCrops[i]));document.querySelectorAll('.thumbnail').forEach((el,i)=>applyCrop(el,'storyboard.png',storyCrops[i]));}else{document.querySelectorAll('.landscape').forEach((el,i)=>setOriginal(el,'assets/images/'+['valemont','aurelia'][i]+'.png',['Kingdom of Valemont','Republic of Aurelia'][i]));document.querySelectorAll('.portrait').forEach((el,i)=>setOriginal(el,'assets/images/'+['eleanor','celeste','adrian','laurent'][i]+'.png',['Eleanor','Celeste','Adrian','Professor Laurent'][i]));document.querySelectorAll('.thumbnail').forEach((el,i)=>setOriginal(el,story[i].image,'Scene '+(i+1)+': '+story[i].title));}
showChapter(0);
