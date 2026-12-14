'use strict';
const chapters=["Inheritance","Crossing the border","Among scholars","The invention","Under another name","Public recognition","Two losses","The archive"];
const roman=['I','II','III','IV','V','VI','VII','VIII'];
const tabs=[...document.querySelectorAll('[role=tab]')];
const book=document.querySelector('#book');
let active=0;
function showChapter(i,scroll=false){
 active=Math.max(0,Math.min(chapters.length-1,i));
 document.querySelector('#chapter-title').textContent=chapters[active];
 document.querySelector('#chapter-number').textContent='Chapter '+roman[active];
 document.querySelector('#chapter-art span').textContent='Original pixel scene · '+String(active+1).padStart(2,'0');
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
showChapter(0);
