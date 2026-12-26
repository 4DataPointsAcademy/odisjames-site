(function(){var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,PV=d.documentElement.dataset.preview;
var old={speaking:'speaking/',book:'speaking/#book',podcasts:'podcasts/',introduction:'podcasts/#introduction',blog:'blog/',books:'books/',history:'about/',credentials:'about/#qualifications','four-questions':'blog/four-questions/','no-guardrails':'blog/no-guardrails/','borrowed-time':'blog/borrowed-time/'}[location.hash.slice(1)];
if($('.hero')&&old&&!PV){location.replace('/'+old);return}
if(!RM)d.documentElement.classList.add('mv');
var nav=$('.nav'),mb=$('.mb');mb.onclick=function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';d.body.style.overflow=o?'hidden':''};
d.addEventListener('keydown',function(e){if(e.key=='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});
$$('.nav a').forEach(function(a){a.addEventListener('click',function(){if(nav.classList.contains('open'))mb.click()})});
var bar=$('.bar'),form=$('#inquiry'),H=$('.hero');
function onS(){var y=scrollY;nav.classList.toggle('on',y>40);var f=form&&form.getBoundingClientRect(),inF=f&&f.top<innerHeight&&f.bottom>0;bar.classList.toggle('on',y>innerHeight*.8&&!inF);lit();yr();mv()}
// hero film: the boy once, then today, which repeats
if(H){var v=$('video',H),T1=+H.dataset.today;
 if(RM){H.classList.add('s2','end')}else{var port=matchMedia('(max-aspect-ratio: 1/1)').matches;if(port)v.poster=v.dataset.pp;v.src=port?v.dataset.p:v.dataset.d;v.muted=true;var l=$('.lp',H);l.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){});
 v.addEventListener('timeupdate',function(){if(v.currentTime>=T1&&!H.classList.contains('s2')){H.classList.add('s2');l.src=port?l.dataset.p:l.dataset.d;l.preload='auto';l.load()}});v.addEventListener('ended',function(){l.addEventListener('playing',function(){l.classList.add('on')});l.play().catch(function(){})});
 setTimeout(function(){if(v.currentTime<.1)H.classList.add('s2','end')},6000);v.addEventListener('playing',function(){H.classList.remove('end')})}}
// sentence that lights up word by word
var say=$('.say'),ws=[];if(say&&!RM){say.innerHTML=say.innerHTML.split(/\s+/).map(function(w){return'<span>'+w+'</span>'}).join(' ');ws=$$('span',say)}
function lit(){if(!ws.length)return;var r=say.getBoundingClientRect(),p=(innerHeight*.88-r.top)/(r.height+innerHeight*.28),n=p*ws.length;ws.forEach(function(w,i){w.style.setProperty('--o',i<n?1:.32)})}
var Y=$('.yr div'),L=$$('.rooms li');function yr(){if(!Y)return;var c=L[0];L.forEach(function(l){if(l.getBoundingClientRect().top<innerHeight*.5)c=l});if(Y.textContent!=c.dataset.y){Y.textContent=c.dataset.y;Y.classList.remove('go');void Y.offsetWidth;Y.classList.add('go')}}
// sections slide over the one before; the door opens onto the room
var S=RM?[]:$$('.stack>*'),door=RM?null:$('.door'),px=RM?[]:$$('.ph .im,.cta .im'),ph=RM?null:$('main>.ph:first-child'),vis=true;
function size(){var h=innerHeight;S.forEach(function(e){e.style.setProperty('--st',Math.min(0,h-e.offsetHeight)+'px')})}
function mv(){var h=innerHeight;S.forEach(function(e,i){var n=S[i+1];if(!n)return;var p=Math.max(0,Math.min(1,1-n.getBoundingClientRect().top/h));e.style.setProperty('--dim',(Math.max(0,p-.3)/.7*.6).toFixed(3))});
 if(door){var r=door.getBoundingClientRect(),q=Math.max(0,Math.min(1,-r.top/((r.height-h)*.82)));q=q*q*(3-2*q);var m=innerWidth<760;door.style.setProperty('--dx',(m?24:37)*(1-q)+'%');door.style.setProperty('--dt',(m?0:15)*(1-q)+'%');door.style.setProperty('--ds',1.18-.18*q);door.style.setProperty('--dc',Math.max(0,(q-.8)*5))}
 px.forEach(function(e){var b=e.parentNode.getBoundingClientRect();if(b.bottom>0&&b.top<h)e.style.transform='translateY('+(-b.top/h*4).toFixed(2)+'%) scale(1.06)'});
 if(ph){var y=Math.min(1,scrollY/h);$('.w',ph).style.transform='translateY('+(-y*90)+'px)';$('.im',ph).style.transform='translateY('+(-y*3)+'%) scale('+(1+.06*y)+')'}
 if(H&&!RM){var a=scrollY<h*1.15;if(a!=vis){vis=a;$$('video',H).forEach(function(v){if(!a){v.dataset.on=v.paused?'':'1';v.pause()}else if(v.dataset.on)v.play().catch(function(){})})}}}
var tk;function onT(){if(!tk)tk=requestAnimationFrame(function(){tk=0;onS()})}
addEventListener('scroll',onT,{passive:true});addEventListener('resize',function(){size();onT()});if(window.ResizeObserver){var ro=new ResizeObserver(function(){size();onT()});S.forEach(function(e){ro.observe(e)})}size();onS();
var U='https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/odis-site';
function wire(f,kind){if(!f)return;var ok=$('.ok',f),b=$('button',f),lb=b.textContent;
 f.addEventListener('submit',function(e){e.preventDefault();$$('.err',f).forEach(function(x){x.remove()});var first;$$('input,select,textarea',f).forEach(function(i){i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby');var v=i.value.trim(),m='';if(i.required&&!v)m=i.dataset.m||'Please fill this in.';else if(i.type=='email'&&v&&!/^\S+@\S+\.\S{2,}$/.test(v))m='Enter a valid email, like name@company.com.';if(m){var s=d.createElement('span');s.className='err';s.id='e-'+i.name;s.textContent=m;i.after(s);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',s.id);first=first||i}});if(first){first.focus();return}
 if(PV){ok.hidden=false;ok.textContent='This is a preview, so nothing was sent. The form works on the live site.';return}
 b.disabled=true;b.textContent='Sending';var data={};new FormData(f).forEach(function(v,k){data[k]=v});data.kind=kind;data.page=location.pathname;
 fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||!j.ok)throw new Error(j.message||'That didn’t go through.')})}).then(function(){f.reset();b.textContent='Sent';ok.hidden=false;ok.textContent=f.dataset.ok}).catch(function(x){b.disabled=false;b.textContent=lb;ok.hidden=false;ok.textContent=(x.message||'That didn’t go through.')+' You can also email info@4datapoints.com or call 702-710-8030.'})})}
wire(form,'inquiry');wire($('#subscribe'),'subscribe');
var rq=form&&form.request;if(rq){var tr=function(){form.travel.closest('label').hidden=rq.value=='Podcast or interview'};rq.addEventListener('change',tr);tr()}
var ci=$('#copy');if(ci)ci.onclick=function(){navigator.clipboard.writeText($('#intro').innerText).then(function(){ci.textContent='Copied'})};
})();
