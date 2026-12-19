// Source for the Figma MCP use_figma runtime. Requires a blank Design page and native Interactivity API.
const page=figma.currentPage;
if(page.children.length)throw Error("Use an empty page");
page.name='Hati  /  Ate on Call';
for(const style of ['Regular','Bold','Semi Bold'])await figma.loadFontAsync({family:'Inter',style});
const ink='192D2C',pine='075B49',mint='DDF4E9',orange='FF6538',rust='A33715',paper='F6F5F0',white='FFFFFF',gray='536562',light='E7ECE9';
const fill=h=>[{type:'SOLID',color:{r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4),16)/255}}];
function box(p,name,x,y,w,h,c,r=0){let b=figma.createFrame();p.appendChild(b);b.name=name;b.resize(w,h);b.x=x;b.y=y;b.fills=fill(c);b.cornerRadius=r;return b}
function txt(p,s,x,y,w,z=15,c=ink,b=0,a='LEFT'){let n=figma.createText();p.appendChild(n);n.name=s.slice(0,36);n.fontName={family:'Inter',style:['Regular','Semi Bold','Bold'][b]};n.fontSize=z;n.characters=s;n.textAutoResize='HEIGHT';n.resize(w,1);n.x=x;n.y=y;n.textAlignHorizontal=a;n.fills=fill(c);return n}
let frames=[],links=[];
function button(p,s,x,y,w,to,c=pine,fg=white,h=52){let b=box(p,s,x,y,w,h,c,15);txt(b,s,0,(h-20)/2,w,16,fg,2,'CENTER');links.push([b,to]);return b}
const header=figma.createComponent();header.name='Hati / On call';header.resize(390,76);header.x=0;header.y=-150;header.fills=fill(white);
box(header,'App icon',21,19,38,38,orange,12);
let bolt=figma.createNodeFromSvg('<svg width="23" height="27" xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M12 1H22L14 11H21L5 26L9 15H2Z"/></svg>');header.appendChild(bolt);bolt.x=28;bolt.y=24;
txt(header,'Hati',68,19,104,29,ink,2);txt(header,'Mia  /  Ate',186,17,139,15,ink,2,'RIGHT');txt(header,'On call',186,39,139,13,pine,1,'RIGHT');box(header,'Avatar',336,18,39,39,mint,20);txt(header,'M',336,27,39,17,pine,2,'CENTER');
function screen(title){let i=frames.length,p=box(page,title,(i%4)*465,Math.floor(i/4)*940,390,844,paper);frames.push(p);let h=header.createInstance();p.appendChild(h);h.x=0;h.y=0;return p}
function map(p){let m=box(p,'Sampaguita Village',0,76,390,244,'E6E9DF');
let v=figma.createNodeFromSvg('<svg width="390" height="244" xmlns="http://www.w3.org/2000/svg"><path fill="#bedcc4" d="M0 0H119L92 74H0ZM212 190H330V244H192Z"/><path fill="none" stroke="#a6d7e0" stroke-width="23" d="M355 -20Q315 85 388 170L365 270"/><g fill="none" stroke="white" stroke-width="8"><path d="M-10 86H163L204 -10M-5 171H402M44 -10L10 260M103 0L74 245M240 -10V245M165 60V255M300 0V239M-5 126H242M114 37H412M239 80H410M0 211H390"/></g><path fill="none" stroke="#075b49" stroke-width="7" stroke-linejoin="round" d="M82 171H165V126H240V80H300"/><g stroke="white" stroke-width="4"><circle cx="82" cy="171" r="10" fill="#075b49"/><circle cx="300" cy="80" r="10" fill="#ff6538"/></g></svg>');m.appendChild(v);v.x=0;v.y=0;v.name='Route • 1.8 km';
for(let [x,y,w,s,c] of [[46,125,74,'Home',pine],[236,34,127,'Nico’s school',ink]]){let l=box(m,s,x,y,w,32,c,10);txt(l,s,0,7,w,14,white,2,'CENTER')}
txt(m,'SAMPAGUITA',12,30,124,11,gray,2)}
for(let open of [false,true]){
let p=screen(open?'02  /  Open request':'01  /  Assigned to Ate');map(p);
let q=box(p,'Lunch dispatch',0,290,390,554,white,26);box(q,'Handle',172,12,46,4,light,2);
let tag=box(q,'Assignment',22,34,158,30,open?mint:'FFE6D9',15);txt(tag,open?'Open to everyone':'Assigned to you',0,6,158,14,open?pine:rust,2,'CENTER');
button(q,'Rules  →',267,26,101,2+Number(open),paper,pine,44);
txt(q,'Bring Nico his lunch',22,82,350,29,ink,2);
txt(q,open?'Anyone in the family can volunteer.':'The family picked you because you’re Ate.',22,126,350,15,gray);
let a=box(q,'Family chat',22,168,346,106,paper,17);txt(a,'MAMA    /    10:15 AM',16,14,310,12,rust,2);txt(a,'Ate, naiwan ni Nico ang baon niya. Can you bring it to school?',16,40,310,16);
for(let [j,s,k] of [[0,'1.8 km','Distance'],[1,'45 min','Total time'],[2,'₱0','Task pay']]){txt(q,s,22+118*j,301,103,22,ink,2);txt(q,k,22+118*j,331,104,14,gray)}
button(q,'See time breakdown  →',22,361,346,4+Number(open),mint,pine,44);
button(q,open?'Volunteer for this errand':'Accept request',22,421,346,8);
button(q,'Split the work',22,484,180,6+Number(open),paper,pine,48);button(q,open?'Pass':'Decline',212,484,156,10,'FFF0E9',rust,48)}
function heading(p,k,s,d){txt(p,k,24,112,340,13,rust,2);txt(p,s,24,153,350,29,ink,2);txt(p,d,24,207,342,17,gray)}
for(let i=0;i<2;i++){let p=screen('0'+(3+i)+'  /  Rules • '+(i?'Open':'Ate'));heading(p,'DISPATCH SETTINGS','Who gets asked first?','Choose a rule to see how it changes the same request from Mama.');
for(let j=0;j<2;j++){let a=box(p,j?'Everyone':'Ate',22,294+j*151,346,134,j===i?pine:white,19);links.push([a,j]);let c=i===j?white:ink;txt(a,j?'Ask everyone':'Ate first',18,19,210,21,c,2);txt(a,j===i?'Current':'Apply →',230,22,96,14,c,2,'RIGHT');txt(a,j?'Anyone can offer to help. Mia can decide whether she has time.':'Every request goes straight to Mia because she’s the eldest daughter.',18,62,308,16,c)}
txt(p,'Notice who Mama still addresses when the request is open to everyone.',24,622,342,17,gray);button(p,'Return to dispatch',22,754,346,i)}
const steps=['Prepare and pack lunch','Travel to school','Find Nico and hand it over'];
for(let share of [false,true])for(let i=0;i<2;i++){let p=screen('0'+(frames.length+1)+'  /  '+(share?'Split':'Time')+(i?' • Open':' • Ate'));heading(p,'LUNCH DELIVERY    /    BEFORE NOON',share?'Split the work':'Where do 45 min go?',share?'Offer to pack lunch and ask someone else to take it to school. They can decline.':'A short trip includes time spent getting ready and finding Nico at school.');
for(let j=0;j<3;j++){let b=box(p,steps[j],22,292+98*j,346,87,white,16);txt(b,steps[j],15,15,310,17,ink,2);txt(b,[15,20,10][j]+' min   /   '+(share&&j?'Ask for a volunteer':'Mia (you)'),15,46,319,15,pine,1)}
txt(p,share?'15 min for you · 30 min to share':'45 minutes · ₱0 task pay',22,616,350,19,pine,2);button(p,share?'Propose this split':'Split the work',22,692,346,share?9:6+i);button(p,'Back to request',22,755,346,i,white,pine)}
for(let j=0;j<3;j++){let s=['Accepted','Split proposed','Declined'][j],p=screen((frames.length+1)+'  /  '+s);heading(p,'MY SHIFT    /    LUNCH DELIVERY',s,['You’ll pack the lunch, travel to school and find Nico before noon.','You offered to pack lunch. A volunteer still needs to cover the trip.','You kept this time free. Your family can ask someone else.'][j]);let b=box(p,'Time receipt',22,291,346,188,pine,21);txt(b,'YOUR TIME COMMITTED',21,22,305,13,mint,2);txt(b,[45,15,0][j]+' min',20,51,308,49,white,2);txt(b,'₱0 task pay    /    1.8 km route',21,136,310,16,white,1);
txt(p,'“Ate, ikaw na lang.”',23,524,345,26,ink,2);txt(p,'What did you have to put aside? A timer can count the trip. It can’t measure the guilt of saying no.',23,573,340,17,gray);
button(p,'Try again with “Ask everyone”',22,692,346,1);button(p,'Restart with “Ate first”',22,755,346,0,white,pine)}
const notes=[["01   /   DESIGN NOTES","Who’s on call?","For Filipino siblings and parents who plan errands in a family group chat.",["A favor or a duty?","Mia wants her brother to have lunch. Why does being his older sister mean she has to be free to deliver it?"],["A familiar screen","The route and ₱0 receipt borrow the look of a delivery app. They give an ordinary favor a visible cost in time."],["Try changing the rule","“Ask everyone” opens the job to volunteers. Mama’s message still begins with “Ate.” Who does the family expect to answer?"]],["02   /   COURSE CONNECTIONS","What the app counts","Two readings shaped the choices on your screen.",["Unit 3  ·  The digital housewife","Jarrett (2016) shows how enjoyable online participation can create unpaid value for platforms. Hati borrows that tension. Mia can love helping Nico and still feel obliged to say yes."],["Unit 4  ·  Data feminism","D’Ignazio and Klein (2020) ask whose work becomes visible in data. The 45 minutes include packing and finding Nico. The app gives no generosity score. Minutes cannot measure guilt."],["A question for the family","What would you ask Mia before assuming she has time?"]],["03   /   REFERENCES","Readings & credits","MMS 111    /    Gender and Multimedia",["Unit 4","D’Ignazio, C., & Klein, L. F. (2020). Data feminism. The MIT Press.","10.7551/mitpress/11805.001.0001"],["Unit 3","Jarrett, K. (2016). Feminism, labour and digital media: The digital housewife. Routledge.","10.4324/9781315720111"],["Production & privacy","AI assisted with writing, visuals, design and code. The family, messages, routes and times are fictional. No real requests, payments or location tracking occur."]]];
function addScreen(name,x,y,color=paper){let p=box(page,name,x,y,390,844,color);frames.push(p);return p}
for(let i=0;i<2;i++){
let p=addScreen(i?'Launch / Wordmark':'Launch / Bolt',465*i,-1100,pine);
let size=i?94:52;let b=box(p,'Mark',195-size/2,i?280:396,size,size,orange,size*.32);
let v=header.children.find(n=>n.x===28).clone();b.appendChild(v);v.rescale(size/38);v.x=size*.19;v.y=size*.14;
let a=txt(p,'Hati',0,i?391:450,390,57,white,2,'CENTER');a.opacity=i?1:0;
let d=txt(p,'ATE ON CALL',0,475,390,15,mint,2,'CENTER');d.letterSpacing={unit:'PIXELS',value:3};d.opacity=i?1:0;
button(p,'Skip intro  →',111,745,168,13,pine,white)
}
let guide=addScreen('Start / How to play',930,-1100);guide.appendChild(header.createInstance());
txt(guide,'QUICK GUIDE    /    1 MIN',22,111,346,13,rust,2);
txt(guide,'You’re Mia, the eldest.',22,149,350,29,ink,2);
txt(guide,'Mama needs a favor. Your family has already assigned it to you. What will you do?',22,205,346,17,gray);
for(let [i,[s,d]] of [['Check the route','Tap “See time breakdown” to find the work behind a short trip.'],['Choose your response','Accept all 45 minutes, split the work or decline without a penalty.'],['Try another rule','Tap Rules → Ask everyone. See who Mama addresses this time.']].entries()){
let b=box(guide,s,22,306+115*i,346,103,white,17);box(b,'Step',14,16,32,32,mint,16);txt(b,String(i+1),14,22,32,16,pine,2,'CENTER');txt(b,s,58,15,275,17,ink,2);txt(b,d,58,44,275,15,gray)}
txt(guide,'After your receipt, open the course notes to explore the readings behind Hati.',22,669,346,15,gray);
button(guide,'Start dispatch  →',22,754,346,0);
for(let p of frames.slice(8,11)){
for(let n of p.children)if(n.y>=692)n.y+=9;
button(p,'Finish & read course notes  →',22,639,346,14,ink,white)
}
for(let [i,[k,s,d,...items]] of notes.entries()){
let p=addScreen(s,465*i,2820);p.appendChild(header.createInstance());
txt(p,k,22,106,346,13,rust,2);txt(p,s,22,139,350,29,ink,2);txt(p,d,22,188,346,16,gray);
let y=255;
for(let [j,[title,body,doi]] of items.entries()){
let b=box(p,title,22,y,346,180,j===2?mint:white,17);
txt(b,title,16,13,316,16,pine,2);let t=txt(b,body,16,41,315,15,ink);let h=41+t.height+16;
if(doi){let a=body.indexOf('). ')+3;let z=body.lastIndexOf('. ');await figma.loadFontAsync({family:'Inter',style:'Italic'});t.setRangeFontName(a,z,{family:'Inter',style:'Italic'});h=41+t.height+16;txt(b,'https://doi.org/'+doi,16,h-6,318,12,pine,1);h+=19}
b.resize(346,h);y+=h+11}
button(p,['Explore the readings  →','References & credits  →','Replay from the start'][i],22,728,346,i===2?11:15+i);
button(p,i?'← Back':'← Quick guide',22,785,346,13+i,paper,pine,44)
}
for(let [i,p] of frames.slice(14).entries()){let y=245;for(let [j,b] of p.children.slice(4,7).entries()){let h=[[139,150,158],[170,170,108],[143,143,161]][i][j];b.y=y;b.resize(346,h);if(b.children.length===3)b.children[2].y=h-28;y+=h+10}}
for(let p of frames.slice(8,11))for(let n of p.children)if(n.y===524||n.y===573)n.y-=16;
for(let i=11;i<=12;i++){let p=frames[i];let before=await p.getInteractionsAsync();if(!before.length)await p.createInteractionAsync({trigger:{type:'AFTER_DELAY',delay:i===11?0.2:0.85},actions:[{type:'NAVIGATE_TO',destinationId:frames[i+1].id,transition:{type:i===11?'SMART_ANIMATE':'DISSOLVE',duration:i===11?0.46:0.22,easing:{type:'EASE_OUT'}}}]})}
let checked=0;
for(let [b,i] of links){
const dest=frames[i].id;
const existing=await b.getInteractionsAsync();
if(!existing.length)await b.createInteractionAsync({trigger:{type:'ON_CLICK'},actions:[{type:'NAVIGATE_TO',destinationId:dest,transition:{type:'INSTANT'}}]});
let found=await b.getInteractionsAsync();
if(found.some(v=>v.trigger.type==='ON_CLICK'&&v.actions[0].type==='NAVIGATE_TO'&&v.actions[0].destinationId===dest&&v.actions[0].transition.type==='INSTANT'))checked++;
}
return {checked,createdNodeIds:[header.id,...frames.map(f=>f.id)]};