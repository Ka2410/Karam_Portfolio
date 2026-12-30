(function(){
/* ───────────── DATA ───────────── */
var P=[
{n:'IQ Academy',ty:'E-learning platform',ch:'Education',c:'#30318F',b:'#17172F',s:'iq',imgD:'img/work/iq-d.png',u:'https://iq.edu.sa/',
 d:'A Saudi e-learning platform helping university students access clear course explanations, study bundles and a digital library of translated slides, final reviews and mind maps.',
 k:[['Audience','Saudi university students'],['Content','Courses · study bundles'],['Checkout','Mada · Apple Pay · Tabby · IQ Pay']],
 f:['Browse academic courses and study bundles','Digital library for translated slides, final reviews and mind maps','Instructor profiles and student reviews','FAQ, enrolment and payment journeys']},
{n:'YAGI Logistics',ty:'Corporate website',ch:'Logistics',c:'#8FB59F',b:'#14231D',s:'yaji',imgD:'img/work/yaji-d.png',u:'https://yaji.sa/',
 d:'A Saudi logistics company presenting integrated warehousing, transportation, inventory management and e-commerce fulfilment services through a clear B2B customer journey.',
 k:[['Market','Saudi Arabia'],['Services','Storage · transport · delivery'],['Operations','Fleet · warehouse · orders']],
 f:['Service overview for delivery, fleet and tailored logistics solutions','Four-stage shipment journey from intake to final delivery','Operational capabilities across fleet, warehouse, drivers and orders','Service enquiry and B2B contact paths']},
{n:'EGO',ty:'Fashion storefront',ch:'Commerce',c:'#C6FF00',b:'#080808',s:'ego',u:'https://ka2410.github.io/EGO/',
 d:'A streetwear store that plays like a game. A chrome character models each look, you drag to switch, and the interface stays quiet so the clothes make the noise.',
 k:[['Pieces','15'],['Looks','8 character-select'],['Made in','Egypt']],
 f:['Character-select hero with drag to explore','Shop filters, bag and wishlist','Lookbook and size guide','Single-page app with hash routing']},
{n:'Off Plan',ty:'Property portal',ch:'Real estate',c:'#A3B36A',b:'#1C2314',s:'off',u:'https://off-plan.sa/',
 d:'A guide to off-plan property in Saudi Arabia. Search projects, see deals and resale listings, and send an enquiry. Mobile apps are announced next.',
 k:[['Market','Saudi Arabia'],['Language','AR / EN'],['Next','iOS + Android']],
 f:['Search by price, area and sale or rent','Map view and project cards','Deals and Resale sections','Off Plan+ request form and floating call / WhatsApp']},
{n:'Alzamiliah',ty:'Corporate website',ch:'Real estate',c:'#D79A68',b:'#2A1A14',s:'alz',u:'https://alzamiliah.com/ar',
 d:'The site of a Saudi real-estate development and investment company. It opens on a rendered aerial of its own project, then shows live availability.',
 k:[['Hero','Cinematic video'],['Projects','6 listed'],['Language','AR / EN']],
 f:['Full-screen video hero with project aerial','Status per project: available or coming soon','Map pin and detail page per project','Company profile download and contact form']},
{n:'Tower Top',ty:'Corporate website',ch:'Real estate',c:'#C8324B',b:'#17100F',s:'tt',u:'https://towertop-eg.com',
 d:'A website for a construction and finishing company. It sells craft first: a full-bleed luxury interior, then the company profile, strengths and services.',
 k:[['Sector','Construction & finishing'],['Language','EN / AR'],['Goal','Request a quote']],
 f:['Full-bleed hero: “We build the details”','Menus: profile, advantages, core strengths, services','Request-a-quote and Consult-our-experts calls to action','Floating WhatsApp, Facebook, TikTok, Instagram and email on mobile']},
{n:'Derma Zone',ty:'Healthcare website',ch:'Healthcare',c:'#A7D8CF',b:'#10201E',s:'dz',u:'https://dermazone.clinic/',
 d:'A bilingual digital presence for a dermatology, beauty and laser clinic. The experience brings its medical team, treatments, patient results and appointment paths into one clear destination.',
 k:[['Sector','Dermatology & aesthetics'],['Language','AR / EN'],['Conversion','Booking + WhatsApp']],
 f:['Clinic introduction and medical team profiles','Structured catalogue of dermatology, beauty and laser services','Patient results gallery, reviews and FAQs','Appointment requests with direct WhatsApp contact']},
{n:'KOVA Café',ty:'Brand experience',ch:'Hospitality',c:'#D9AE62',b:'#2A080C',s:'kova',zf:'66% 56%',u:'https://ka2410.github.io/KOVA-CAFE/',
 d:'A luxury café in Cairo told as an atmosphere: video, ambient sound and a bilingual story, ending in a table reservation confirmed on WhatsApp.',
 k:[['Mood','Video + ambient audio'],['Language','AR / EN'],['Flow','Table reservation']],
 f:['Video hero with sound toggle','K·O·V·A brand story','Menu: coffee, non-coffee, desserts','Reservation by date, time and guests']},
{n:'Be Nobel',ty:'Personal brand · Coaching website',ch:'Personal Brand',c:'#C8AD78',b:'#29251E',s:'bn',u:'https://benobel.net/',
 d:'A bilingual personal-brand website for an emotional-awareness coach. It introduces the coach, explains her one-to-one sessions and programs, and guides visitors toward the right next step.',
 k:[['Language','AR / EN'],['Service','Online sessions'],['Focus','Session enquiries']],
 f:['Brand-led homepage introducing the coach and her approach','Dedicated pages for sessions, programs and reflections','Arabic-first experience with an English language option','Clear session discovery and direct WhatsApp contact']},
{n:'Megawrat',ty:'Web app · PWA',ch:'Apps',c:'#A8FF1F',b:'#14130F',s:'mega',u:'https://megawrat.online',
 d:'A local super-app for 10th of Ramadan City: sell and buy by district, hire rated tradesmen, report lost and found. Installs from the browser, no store.',
 k:[['Coverage','44 districts · 90 blocks'],['Install','PWA, no APK'],['Language','Arabic-first']],
 f:['Classifieds by district across 7 categories','Rated services directory with direct contact','Push notifications on Android and iOS','Browse freely, sign in only to post or contact']},
{n:'Human Machines',ty:'Member platform',ch:'Apps',c:'#FF1D37',b:'#0D0D0F',s:'hm',zf:'84% 50%',u:'https://team-hm.com/login',
 d:'A coaching platform that keeps a client’s diet, training and progress in one place. The system lives behind a secure login, so this is its front door.',
 k:[['Access','Phone sign-in'],['Language','AR / EN'],['Theme','Dark / Light']],
 f:['Phone-number login with remember-me','Password recovery flow','One dashboard for diet, training and progress','Language and theme switch on the login screen']}

];
/* projects that have a phone screenshot */
P.forEach(function(p){p.hasM=({mega:1,hm:1,iq:1,yaji:1,alz:1,ego:1,tt:1,off:1,kova:1,dz:1,bn:1})[p.s]||0;});

var root=document.getElementById('work'),page=document.getElementById('portfolio');if(!root)return;
var wk=root.querySelector('.wk'),rail=root.querySelector('.wk-rail ul'),main=root.querySelector('.wk-main');
var N=P.length,pad=function(i){return (i<9?'0':'')+(i+1);};
var caseSlug={iq:'iq-academy',yaji:'yagi-logistics',ego:'ego',off:'off-plan',alz:'alzamiliah',tt:'tower-top',dz:'derma-zone',kova:'kova-cafe',bn:'be-nobel',mega:'megawrat',hm:'human-machines'};

/* user-journey steps shown in place, inside the portfolio */
var STEPS={"iq":[["Discover","Students browse academic courses and study bundles by subject."],["Learn","Translated slides, final reviews and mind maps live in one digital library."],["Enrol","Enrolment and payment journeys support Mada, Apple Pay, Tabby and IQ Pay."]],"yaji":[["Explore","Businesses review storage, transport and delivery services in one place."],["Understand","A four-stage shipment journey explains intake through final delivery."],["Enquire","Clear B2B contact paths turn interest into a service enquiry."]],"ego":[["Play","A character-select hero invites visitors to drag between looks."],["Shop","Filters, bag and wishlist keep the storefront familiar and fast to use."],["Choose","Lookbook and size guide help visitors pick the right piece."]],"off":[["Search","Visitors filter projects by price, area and sale or rent."],["Compare","Map view, project cards, deals and resale listings sit side by side."],["Enquire","Off Plan+ requests and floating call or WhatsApp actions close the loop."]],"alz":[["Arrive","A full-screen aerial video introduces the developer and its project."],["Check","Each project shows availability status, a map pin and a detail page."],["Contact","Company profile download and contact form support serious enquiries."]],"tt":[["See the craft","A full-bleed luxury interior leads with “We build the details”."],["Trust","Profile, advantages, core strengths and services build the case."],["Ask","Request-a-quote and expert consultation actions are always within reach."]],"dz":[["Meet","Clinic introduction and medical team profiles establish trust first."],["Explore","Treatments, patient results, reviews and FAQs answer the next questions."],["Book","Appointment requests flow into direct WhatsApp contact."]],"kova":[["Feel","Video, ambient sound and the K·O·V·A story set the mood."],["Browse","Coffee, non-coffee and dessert menus keep the visit practical."],["Reserve","Date, time and guests lead to a WhatsApp-confirmed table."]],"bn":[["Connect","The homepage introduces the coach and her approach in her own voice."],["Understand","Sessions, programs and reflections each get a dedicated page."],["Start","Clear session discovery ends in direct WhatsApp contact."]],"mega":[["Browse","Classifieds are organised by district across seven categories."],["Hire","A rated services directory connects residents with tradespeople directly."],["Stay updated","Push notifications and installable PWA access keep it on the home screen."]],"hm":[["Sign in","Phone-number login with remember-me protects the member area."],["Track","Diet, training and progress live in one dashboard."],["Personalise","Language and dark or light theme switch from the login screen."]]};
var flow=function(p){return '<ol class="wk-flow" id="__ID__">'+STEPS[p.s].map(function(s){return '<li><b>'+s[0]+'</b>'+s[1]+'</li>';}).join('')+'</ol>';};
var more=function(p,id){return '<a class="wk-case-study" href="projects/'+caseSlug[p.s]+'/" aria-expanded="false" aria-controls="'+id+'">Read project case study ↓</a>';};
var host=function(u){return u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');};
var st=function(p){return '--p:'+p.c+';--b:'+p.b;};
var img=function(p,k,alt){var src=(k==='d'&&p.imgD)?p.imgD:'img/work/'+p.s+'-'+k+'.webp';return '<img src="'+src+'" alt="'+p.n+' '+alt+'" loading="lazy" decoding="async">';};

/* ───────────── RAIL (grouped by category) ───────────── */
var prev=null,railH='';
P.forEach(function(p,i){
  if(p.ch!==prev){railH+='<li class="wk-rcat">'+p.ch+'</li>';prev=p.ch;}
  railH+='<li data-i="'+i+'" style="--c:'+p.c+'"><b>'+pad(i)+'</b><span>'+p.n+'</span></li>';
});
rail.innerHTML=railH;

/* ───────────── DESKTOP SECTIONS ───────────── */
main.innerHTML=P.map(function(p,i){
  var ty=p.ty.split(' · ');
  return '<section class="wk-sc'+(p.hasM?'':' wk-solo')+'" id="sc'+i+'" style="'+st(p)+'">'+
   '<div class="wk-block"></div><div class="wk-glow"></div>'+
   '<div class="wk-vis"><div class="wk-frame">'+
     '<div class="wk-ghost">'+p.n.split(' ').join('<br>')+'</div>'+
     '<div class="wk-stage"><div class="wk-win"><div class="wk-bar"><s></s><s></s><s></s><em>'+host(p.u)+'</em></div>'+img(p,'d','desktop')+'</div></div>'+
     (p.hasM?'<div class="wk-phw">'+img(p,'m','mobile')+'</div>':'<div class="wk-zoom" role="img" aria-label="'+p.n+' detail" style="background-image:url('+(p.imgD||'img/work/'+p.s+'-d.webp')+');background-position:'+(p.zf||'60% 50%')+'"></div>')+
   '</div></div>'+
   '<div class="wk-info">'+
     '<div class="wk-eyebrow">'+p.ch+'<u></u><i>'+p.ty+'</i></div>'+
     '<h3 class="wk-name">'+p.n+'</h3>'+
     '<p class="wk-desc">'+p.d+'</p>'+
     '<div class="wk-facts">'+p.k.map(function(k){return '<div><em>'+k[0]+'</em>'+k[1]+'</div>';}).join('')+'</div>'+
     '<div class="wk-swap"><ul class="wk-ft">'+p.f.map(function(f){return '<li>'+f+'</li>';}).join('')+'</ul>'+flow(p).replace('__ID__','flow-d'+i)+'</div>'+
     '<div class="wk-act">'+(p.s==='iq'||p.s==='dz'||p.s==='bn'?'<a class="wk-btn" href="'+p.u+'" target="_blank" rel="noopener"><span>View live website</span><span class="wk-btn-i fa fa-arrow-right"></span></a><a class="wk-live" role="button" tabindex="0" data-go="'+i+'">Open preview here ↗</a>':'<a class="wk-btn" role="button" tabindex="0" data-go="'+i+'"><span>Enter the project</span><span class="wk-btn-i fa fa-arrow-right"></span></a><a class="wk-live" href="'+p.u+'" target="_blank" rel="noopener">Open live ↗</a>')+''+more(p,'flow-d'+i)+'</div>'+
     '<div class="wk-count"><b>'+pad(i)+'</b> / '+pad(N-1)+'</div>'+
   '</div></section>';
}).join('');

/* ───────────── MOBILE FEED ───────────── */
var feed=document.createElement('div');feed.className='wk-feed';
prev=null;
feed.innerHTML='<div class="wk-head"><small>Selected work</small><h2>Portfolio</h2><p>'+N+' projects built end-to-end, from the first screen to the live product.</p></div>'+
P.map(function(p,i){
  var cat='';if(p.ch!==prev){cat='<div class="wk-mcat">'+p.ch+'</div>';prev=p.ch;}
  var win='<div class="wk-mwin'+(p.hasM?'':' solo')+'"><div class="wk-bar"><s></s><s></s><s></s></div>'+img(p,'d','desktop')+'</div>';
  var ph=p.hasM?'<img class="wk-mph" src="img/work/'+p.s+'-m.webp" alt="'+p.n+' mobile" loading="lazy" decoding="async">':'';
  return cat+'<article class="wk-card" style="'+st(p)+'">'+
    '<div class="wk-atm"><div class="wk-chips"><span class="n">'+pad(i)+' / '+pad(N-1)+'</span><span class="c">'+p.ch+'</span></div>'+
    '<div class="wk-ghost">'+p.n.split(' ')[0]+'</div>'+win+ph+'</div>'+
    '<div class="wk-line"></div>'+
    '<div class="wk-body">'+
      '<div class="wk-tags">'+p.ty.split(' · ').map(function(t){return '<i>'+t+'</i>';}).join('')+'</div>'+
      '<h3>'+p.n+'</h3><p>'+p.d+'</p>'+
      '<div class="wk-mstats">'+p.k.map(function(k){return '<div><em>'+k[0]+'</em>'+k[1]+'</div>';}).join('')+'</div>'+
      flow(p).replace('__ID__','flow-m'+i)+
      '<div class="wk-mbtns">'+(p.s==='iq'||p.s==='dz'||p.s==='bn'?'<a class="wk-btn" href="'+p.u+'" target="_blank" rel="noopener"><span>View live website</span><span class="wk-btn-i fa fa-arrow-right"></span></a><a class="wk-live" role="button" tabindex="0" data-go="'+i+'">Preview here ↗</a>':'<a class="wk-btn" role="button" tabindex="0" data-go="'+i+'"><span>Enter project</span><span class="wk-btn-i fa fa-arrow-right"></span></a><a class="wk-live" href="'+p.u+'" target="_blank" rel="noopener">Live ↗</a>')+''+more(p,'flow-m'+i)+'</div>'+
    '</div></article>';
}).join('');
wk.appendChild(feed);

/* ───────────── CASE STUDY (in place) ───────────── */
wk.addEventListener('click',function(e){
  var a=e.target.closest('.wk-case-study');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return; /* new tab still opens the standalone page */
  e.preventDefault();
  var open=a.closest('.wk-info,.wk-body').classList.toggle('cs');
  a.setAttribute('aria-expanded',open);
  a.textContent=open?'Back to features ↑':'Read project case study ↓';
});

/* links to projects/<slug>/ land here, on that project with its case study open */
var want=(location.search.match(/[?&]case=([a-z-]+)/)||[])[1];
if(want)window.addEventListener('load',function(){
  var i=P.map(function(p){return caseSlug[p.s];}).indexOf(want);if(i<0)return;
  var el=window.matchMedia('(max-width: 991.98px)').matches?feed.querySelectorAll('.wk-card')[i]:document.getElementById('sc'+i);
  el.classList.add('in');el.querySelector('.wk-case-study').click();
  setTimeout(function(){el.scrollIntoView({block:'start'});},300);
  window.history.replaceState(window.history.state,'',location.pathname+'#portfolio');
});

/* ───────────── LIVE OVERLAY ───────────── */
var live=document.createElement('div');live.className='wk-live-ov';
live.innerHTML='<header><span></span><a target="_blank" rel="noopener">Open in new tab ↗</a><button type="button">Close ✕</button></header><iframe title="Live preview"></iframe>';
document.body.appendChild(live);
var fr=live.querySelector('iframe');
function openLive(i){var p=P[i];live.style.setProperty('--c',p.c);live.querySelector('span').textContent=p.n+' · LIVE';live.querySelector('a').href=p.u;fr.src=p.u;live.classList.add('on');}
function closeLive(){live.classList.remove('on');fr.src='about:blank';}
live.querySelector('button').addEventListener('click',closeLive);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLive();});
wk.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b){e.preventDefault();openLive(+b.dataset.go);}});
wk.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var b=e.target.closest('[data-go]');if(b){e.preventDefault();openLive(+b.dataset.go);}}});

/* ───────────── RAIL: click + scroll-spy ───────────── */
var items=[].slice.call(rail.querySelectorAll('li[data-i]'));
rail.addEventListener('click',function(e){var li=e.target.closest('li[data-i]');if(li)document.getElementById('sc'+li.dataset.i).scrollIntoView({behavior:'smooth'});});
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.intersectionRatio>.35){e.target.classList.add('in');
    items.forEach(function(l,j){l.classList.toggle('on','sc'+j===e.target.id);});}
});},{root:page,threshold:[.35,.6]});
[].forEach.call(main.querySelectorAll('.wk-sc'),function(s){io.observe(s);});

/* mobile cards: reveal on scroll */
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target);}});},{root:page,threshold:.12});
[].forEach.call(feed.querySelectorAll('.wk-card'),function(c){io2.observe(c);});

/* subtle pointer parallax on the desktop frame (mouse only) */
if(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  [].forEach.call(main.querySelectorAll('.wk-sc'),function(s){
    var f=s.querySelector('.wk-frame');
    s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();
      f.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));
      f.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));});
    s.addEventListener('mouseleave',function(){f.style.setProperty('--mx',0);f.style.setProperty('--my',0);});
  });
}
})();
