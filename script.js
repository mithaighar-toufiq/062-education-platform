
(function(){
"use strict";
var $=function(id){return document.getElementById(id);};
var LS="tousi062.progress";
var COURSES=[
{id:"js",title:"JavaScript Foundations",level:"Beginner",cat:"Programming",
 desc:"Variables, functions, arrays and the DOM — the core language of the web, in four short lessons.",
 lessons:[
  {t:"Variables and types",p:"JavaScript has three ways to declare variables: const for values that never rebind, let for values that change, and the older var which you should avoid in new code. Types include number, string, boolean, null, undefined, object and symbol. Use typeof to inspect a value, and remember that == converts types while === compares strictly — always prefer ===.",code:"const name = 'Toufiq';\nlet score = 0;\nscore += 10;\nconsole.log(typeof score); // 'number'"},
  {t:"Functions and arrow syntax",p:"Functions package reusable logic. Arrow functions are shorter and keep the surrounding this, which makes them ideal for callbacks. A function that returns nothing returns undefined. Keep functions small and give them names that say what they do.",code:"const add = (a, b) => a + b;\nconsole.log(add(2, 3)); // 5"},
  {t:"Arrays and loops",p:"Arrays hold ordered lists. map transforms each item, filter keeps items that pass a test, and reduce folds a list into one value. These three methods replace most manual loops and make intent clearer.",code:"const nums = [1,2,3,4];\nconst evens = nums.filter(n => n % 2 === 0);\nconst sum = nums.reduce((a,b) => a+b, 0);"},
  {t:"The DOM and events",p:"The Document Object Model is the browser's live tree of your page. querySelector finds elements, textContent changes text safely, and addEventListener reacts to clicks and input. Changing the DOM is how every interactive page — including this one — works.",code:"document.querySelector('#btn')\n  .addEventListener('click', () => {\n    document.querySelector('#out').textContent = 'Clicked!';\n  });"}],
 quiz:[
  {q:"Which declaration should you use for a value that never rebinds?",opts:["var","let","const","static"],ans:2},
  {q:"What does [1,2,3].filter(n => n > 1) return?",opts:["[1]","[2,3]","3","true"],ans:1},
  {q:"Which comparison avoids type conversion?",opts:["==","===","=","!="],ans:1}]},
{id:"py",title:"Python Essentials",level:"Beginner",cat:"Programming",
 desc:"Readable, powerful Python: syntax, data structures, functions and files.",
 lessons:[
  {t:"Syntax and variables",p:"Python uses indentation instead of braces, which forces readable structure. Variables need no declaration, strings can be formatted with f-strings, and print() is your first debugging tool. The Zen of Python says explicit is better than implicit.",code:"name = 'Boss'\nprint(f'Hello, {name}!')"},
  {t:"Lists, dicts and sets",p:"Lists are ordered and mutable, dicts map keys to values, and sets hold unique items with fast membership tests. Choosing the right structure often matters more than clever code: checking 'x in set' is far faster than scanning a long list.",code:"prices = {'apple': 30, 'mango': 60}\nprint(prices['mango'])"},
  {t:"Functions and modules",p:"Define functions with def, return values explicitly, and split growing programs into modules you import. The standard library is huge — math, json, datetime and pathlib cover most everyday needs without installing anything.",code:"import math\ndef area(r):\n    return math.pi * r * r"},
  {t:"Files and errors",p:"Open files with a with block so they always close, even when errors occur. Catch specific exceptions with try/except instead of bare except, so real bugs stay visible instead of being silently swallowed.",code:"with open('notes.txt') as f:\n    text = f.read()"}],
 quiz:[
  {q:"What defines a block of code in Python?",opts:["Braces {}","Indentation","Semicolons","Parentheses"],ans:1},
  {q:"Which structure maps keys to values?",opts:["list","set","dict","tuple"],ans:2},
  {q:"Why use a with block for files?",opts:["It is faster","The file always closes","It compresses data","It skips errors"],ans:1}]},
{id:"maths",title:"Everyday Maths for Coders",level:"Intermediate",cat:"Maths",
 desc:"Percentages, ratios, binary, and the algebra behind everyday programming.",
 lessons:[
  {t:"Percentages and discounts",p:"A percentage is a fraction of 100. To find 15% of 2,000, multiply 2,000 × 0.15 = 300. A price after a 15% discount is 2,000 × 0.85 = 1,700. Percentage change is (new − old) ÷ old × 100 — note the divisor is the original value.",code:"price = 2000\nafter = price * 0.85  # 1700"},
  {t:"Ratios and scaling",p:"Ratios compare quantities. If a recipe for 4 people uses 300 g of flour, each person needs 75 g, so 6 people need 450 g. The same unit-rate idea scales images, maps and server capacity.",code:"per_person = 300 / 4\nfor_six = per_person * 6  # 450"},
  {t:"Binary and bits",p:"Computers count in base 2. Each bit doubles: 1, 2, 4, 8, 16… The number 13 is 1101 in binary (8+4+0+1). Eight bits make a byte, which holds 256 values — the reason colours run 0–255.",code:"13 in binary = 1101\n8 + 4 + 0 + 1 = 13"},
  {t:"Averages and spread",p:"The mean is the total divided by the count; the median is the middle value and resists outliers. If salaries are 20k, 22k, 25k and 500k, the mean misleads while the median tells the typical story.",code:"mean of 20,22,25,500 = 141.75\nmedian = 23.5  (more typical)"}],
 quiz:[
  {q:"What is 15% of 2,000?",opts:["150","300","450","15"],ans:1},
  {q:"13 in binary is…",opts:["1011","1101","1110","1001"],ans:1},
  {q:"Which average resists outliers best?",opts:["Mean","Mode","Median","Range"],ans:2}]},
{id:"web",title:"How the Web Works",level:"Intermediate",cat:"Technology",
 desc:"Browsers, HTTP, DNS and APIs — what really happens when you open a page.",
 lessons:[
  {t:"Clients, servers and DNS",p:"Your browser is a client; it asks servers for pages. DNS translates names like example.com into IP addresses, like a phone book for the internet. The first visit is slower partly because this lookup must happen before anything downloads.",code:"example.com -> DNS -> 93.184.216.34\nbrowser -> server: GET /"},
  {t:"HTTP requests and responses",p:"HTTP is a request–response protocol. Methods include GET (read), POST (create), PUT/PATCH (update) and DELETE. Status codes summarise the result: 200 OK, 404 not found, 500 server error. Headers carry metadata such as content type and caching rules.",code:"GET /v1/current?city=Delhi\n-> 200 OK, application/json"},
  {t:"HTML, CSS and JavaScript",p:"HTML gives structure and meaning, CSS gives presentation, and JavaScript gives behaviour. Keeping these layers separate makes pages easier to maintain, faster to load, and accessible to screen readers and search engines.",code:"<h1>Structure</h1>\n<link rel=\"stylesheet\" href=\"style.css\">\n<script>/* behaviour */<\/script>"},
  {t:"APIs and JSON",p:"An API is a contract for programs to talk to each other. Web APIs usually exchange JSON — lightweight text with objects, arrays, strings and numbers. Good APIs validate input, return clear error codes, and version their URLs so old clients keep working.",code:'{"city":"Tadipatri","temp_c":31}'}],
 quiz:[
  {q:"What does DNS do?",opts:["Encrypts traffic","Translates names to IP addresses","Stores web pages","Blocks ads"],ans:1},
  {q:"Which status code means 'not found'?",opts:["200","301","404","500"],ans:2},
  {q:"JSON is primarily used for…",opts:["Styling pages","Exchanging structured data","Compiling code","Drawing graphics"],ans:1}]}
];
var progress;
try{progress=JSON.parse(localStorage.getItem(LS)||"null")||{done:{},quiz:{},name:""};}catch(e){progress={done:{},quiz:{},name:""};}
function save(){try{localStorage.setItem(LS,JSON.stringify(progress));}catch(e){}}
function msg(t,k){var m=$("msg");m.textContent=t;m.className=k||"";}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function coursePct(c){
 var done=c.lessons.filter(function(_,i){return progress.done[c.id+":"+i];}).length;
 return Math.round(done/c.lessons.length*100);
}
function earned(c){return coursePct(c)===100&&(progress.quiz[c.id]||0)>=2;}
function renderStats(){
 var totalLessons=COURSES.reduce(function(s,c){return s+c.lessons.length;},0);
 var doneLessons=Object.keys(progress.done).filter(function(k){return progress.done[k];}).length;
 $("stCourses").textContent=COURSES.length;
 $("stLessons").textContent=doneLessons+" / "+totalLessons;
 $("stOverall").textContent=Math.round(doneLessons/totalLessons*100)+"%";
 $("stCerts").textContent=COURSES.filter(earned).length;
}
function renderCatalogue(){
 var q=$("search").value.trim().toLowerCase(),lvl=$("levelFilter").value;
 var list=COURSES.filter(function(c){
  return(!lvl||c.level===lvl)&&(!q||(c.title+" "+c.cat+" "+c.desc).toLowerCase().indexOf(q)>=0);});
 $("empty").hidden=list.length>0;
 $("courseGrid").innerHTML=list.map(function(c){
  var pct=coursePct(c),score=progress.quiz[c.id];
  return '<article class="course"><span class="tag">'+esc(c.cat)+" · "+esc(c.level)+"</span>"+
   "<h2>"+esc(c.title)+"</h2><p>"+esc(c.desc)+"</p>"+
   "<p>"+c.lessons.length+" lessons · quiz of "+c.quiz.length+" questions"+
   (score!==undefined?" · best quiz score "+score+"/"+c.quiz.length:"")+"</p>"+
   '<div class="bar"><i style="width:'+pct+'%"></i></div><small>'+pct+"% complete"+
   (earned(c)?' · <span class="done">Certificate earned</span>':"")+"</small><br>"+
   '<button data-open="'+c.id+'">'+(pct>0?"Continue course":"Start course")+"</button></article>";}).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-open]"),function(b){
  b.addEventListener("click",function(){openCourse(b.getAttribute("data-open"));});});
 renderStats();
}
function openCourse(id){
 var c=COURSES.find(function(x){return x.id===id;});if(!c)return;
 $("catalogue").hidden=true;$("courseView").hidden=false;
 var pct=coursePct(c);
 var html='<div class="panel"><button class="ghost" id="backBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M20 12H5M11 5l-7 7 7 7"/></svg> All courses</button>'+
  '<h2 style="margin:12px 0 4px">'+esc(c.title)+'</h2><p style="color:#41665f">'+esc(c.desc)+"</p>"+
  '<div class="bar"><i style="width:'+pct+'%"></i></div><small>'+pct+"% complete</small></div>";
 c.lessons.forEach(function(l,i){
  var done=!!progress.done[c.id+":"+i];
  html+='<div class="lesson"><h3>Lesson '+(i+1)+": "+esc(l.t)+(done?' <span class="done"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><path d="M4 12.5l5 5L20 6.5"/></svg> Done</span>':"")+"</h3>"+
   "<p>"+esc(l.p)+"</p><pre>"+esc(l.code)+"</pre>"+
   '<button class="'+(done?"ghost":"")+'" data-lesson="'+i+'">'+(done?"Mark as not done":"Mark lesson complete")+"</button></div>";
 });
 html+='<div class="panel"><h2 style="margin-top:0">Course quiz</h2>'+
  "<p>Answer all "+c.quiz.length+" questions. Score at least 2 to pass."+
  (progress.quiz[c.id]!==undefined?" Best score so far: "+progress.quiz[c.id]+"/"+c.quiz.length+".":"")+"</p>";
 c.quiz.forEach(function(q,qi){
  html+='<div class="q"><p>'+(qi+1)+". "+esc(q.q)+"</p>"+
   q.opts.map(function(o,oi){
     return '<label data-qlabel="'+qi+"-"+oi+'"><input type="radio" name="q'+qi+'" value="'+oi+'"> '+esc(o)+"</label>";}).join("")+"</div>";
 });
 html+='<button id="quizSubmit">Submit quiz</button><p id="quizResult" aria-live="polite"></p></div>';
 $("courseView").innerHTML=html;
 $("backBtn").addEventListener("click",function(){
   $("courseView").hidden=true;$("catalogue").hidden=false;renderCatalogue();});
 Array.prototype.forEach.call(document.querySelectorAll("[data-lesson]"),function(b){
  b.addEventListener("click",function(){
   var key=c.id+":"+b.getAttribute("data-lesson");
   progress.done[key]=!progress.done[key];save();openCourse(id);
   msg(progress.done[key]?"Lesson marked complete.":"Lesson marked as not done.","ok");});});
 $("quizSubmit").addEventListener("click",function(){submitQuiz(c);});
 window.scrollTo(0,0);
}
function submitQuiz(c){
 var score=0,unanswered=0;
 c.quiz.forEach(function(q,qi){
  var sel=document.querySelector('input[name="q'+qi+'"]:checked');
  if(!sel){unanswered++;return;}
  var chosen=parseInt(sel.value,10);
  q.opts.forEach(function(_,oi){
    var lab=document.querySelector('[data-qlabel="'+qi+"-"+oi+'"]');
    if(lab){lab.classList.toggle("correct",oi===q.ans);
            lab.classList.toggle("wrong",oi===chosen&&chosen!==q.ans);}});
  if(chosen===q.ans)score++;
 });
 if(unanswered){msg("Answer all questions first — "+unanswered+" still blank.","err");
   $("quizResult").textContent="";return;}
 var best=Math.max(progress.quiz[c.id]||0,score);
 progress.quiz[c.id]=best;save();renderStats();
 var pass=score>=2;
 $("quizResult").innerHTML="<strong>You scored "+score+"/"+c.quiz.length+" — "+(pass?"passed!":"not yet. Re-read the lessons and try again.")+"</strong>"+
   (earned(c)?' Certificate earned — see "My certificates".':pass?" Finish all lessons to earn the certificate.":"");
 msg(pass?"Quiz passed with "+score+"/"+c.quiz.length+".":"Quiz score "+score+"/"+c.quiz.length+" — need 2 to pass.",pass?"ok":"err");
}
function renderCerts(){
 var list=COURSES.filter(earned);
 if(!list.length){
  $("certList").innerHTML='<div class="empty"><h2>No certificates yet</h2><p>Complete all lessons in a course and pass its quiz (2 of 3) to earn your first certificate.</p></div>';
  return;}
 var name=progress.name||"Your Name";
 $("certList").innerHTML=list.map(function(c){
  return '<div class="cert"><div style="letter-spacing:3px;font-size:12px">TOUSI EDUCATION PLATFORM</div>'+
   "<h2>Certificate of Completion</h2><p>This is to certify that</p>"+
   '<div class="name">'+esc(name)+"</div>"+
   "<p>has completed all lessons and passed the quiz in</p><h3>"+esc(c.title)+"</h3>"+
   "<p>Quiz score: "+progress.quiz[c.id]+"/"+c.quiz.length+" · Earned "+new Date().toLocaleDateString()+"</p>"+
   '<p style="color:#5b7a74;font-size:12.5px">Personal learning certificate from an offline demo platform — not an accredited qualification.</p>'+
   "<p>Built by MITHAIGHAR TOUFIQ</p>"+
   '<button class="noprint" onclick="window.print()">Print / save as PDF</button></div>';}).join("");
}
Array.prototype.forEach.call(document.querySelectorAll("nav button"),function(b){
 b.addEventListener("click",function(){
  Array.prototype.forEach.call(document.querySelectorAll("nav button"),function(x){x.classList.toggle("active",x===b);});
  var tab=b.getAttribute("data-tab");
  $("tab-courses").hidden=tab!=="courses";$("tab-certs").hidden=tab!=="certs";
  if(tab==="certs")renderCerts();});});
$("search").addEventListener("input",renderCatalogue);
$("levelFilter").addEventListener("change",renderCatalogue);
$("saveName").addEventListener("click",function(){
 var n=$("learnerName").value.trim();
 if(n.length<2){msg("Enter your full name (at least 2 characters) for certificates.","err");return;}
 progress.name=n;save();renderCerts();msg("Certificate name saved: "+n,"ok");});
$("resetBtn").addEventListener("click",function(){
 progress={done:{},quiz:{},name:progress.name};save();
 $("courseView").hidden=true;$("catalogue").hidden=false;
 renderCatalogue();renderCerts();msg("All lesson and quiz progress reset.","ok");});
if(progress.name)$("learnerName").value=progress.name;
renderCatalogue();renderCerts();
window.__tousi062={courses:COURSES,getProgress:function(){return progress;},openCourse:openCourse,earned:earned};
})();
