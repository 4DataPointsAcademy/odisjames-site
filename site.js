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
 if(RM){H.classList.add('s2','end')}else{var port=matchMedia('(max-aspect-ratio: 1/1)').matches;if(port)v.poster=v.dataset.pp;v.src=port?v.dataset.p:v.dataset.d;v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){});
 v.addEventListener('timeupdate',function(){H.classList.toggle('s2',v.currentTime>=T1)});
 setTimeout(function(){if(v.currentTime<.1)H.classList.add('s2','end')},6000);v.addEventListener('playing',function(){H.classList.remove('end')})}}
// sentence that lights up word by word
var say=$('.say'),ws=[];if(say&&!RM){say.innerHTML=say.innerHTML.split(/\s+/).map(function(w){return'<span>'+w+'</span>'}).join(' ');ws=$$('span',say)}
function lit(){if(!ws.length)return;var r=say.getBoundingClientRect(),p=(innerHeight*.88-r.top)/(r.height+innerHeight*.28),n=p*ws.length;ws.forEach(function(w,i){w.style.setProperty('--o',i<n?1:.32)})}
var Y=$('.yr div'),L=$$('.rooms li'),F=$$('.yr figure'),zi=1;function yr(){if(!Y)return;var c=0;L.forEach(function(l,i){if(l.getBoundingClientRect().top<innerHeight*.45)c=i});if(Y.textContent!=L[c].dataset.y){Y.textContent=L[c].dataset.y;Y.classList.remove('go');void Y.offsetWidth;Y.classList.add('go');F.forEach(function(f){f.classList.remove('in')});void F[c].offsetWidth;F[c].style.zIndex=++zi;Y.style.zIndex=zi+1;F[c].classList.add('in')}}
// sections slide over the one before; the door opens onto the room
var S=RM?[]:$$('.stack>*'),door=RM?null:$('.door'),px=RM?[]:$$('.ph .im,.cta .im'),ph=RM?null:$('main>.ph:first-child'),vis=true;
function size(){var h=innerHeight;S.forEach(function(e){e.style.setProperty('--st',(Math.min(0,h-e.offsetHeight)-(e.classList.contains('hero')||e.classList.contains('door')?0:h*.38))+'px')})}
function mv(){var h=innerHeight;S.forEach(function(e,i){var n=S[i+1];if(!n)return;var p=Math.max(0,Math.min(1,1-n.getBoundingClientRect().top/h));e.style.setProperty('--shade',(Math.max(0,p-.3)/.7*.6).toFixed(3))});
 if(door){var r=door.getBoundingClientRect(),t=Math.max(0,Math.min(1,-r.top/(r.height-h))),e=function(a,b){var x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)},q=e(0,.4),f=e(.5,.88),m=innerWidth<760,D=door.style;D.setProperty('--dx',(m?14:20)*(1-q)+'%');D.setProperty('--dt',(m?0:8)*(1-q)+'%');D.setProperty('--ds',1.14-.14*q);D.setProperty('--df',100*(1-f)+'%');D.setProperty('--c1',Math.max(0,Math.min(1,(t-.3)*8))*(1-Math.min(1,f*3)));D.setProperty('--c2',Math.max(0,f*3-2))}
 px.forEach(function(e){var b=e.parentNode.getBoundingClientRect();if(b.bottom>0&&b.top<h)e.style.transform='translateY('+(-b.top/h*4).toFixed(2)+'%) scale(1.06)'});
 if(ph){var y=Math.min(1,scrollY/h);$('.w',ph).style.transform='translateY('+(-y*90)+'px)';$('.im',ph).style.transform='translateY('+(-y*3)+'%) scale('+(1+.06*y)+')'}
 if(H&&!RM){var a=scrollY<h*1.15;if(a!=vis){vis=a;$$('video',H).forEach(function(v){if(!a){v.dataset.on=v.paused?'':'1';v.pause()}else if(v.dataset.on&&!v.ended)v.play().catch(function(){})})}}}
addEventListener('load',function(){setTimeout(function(){$$('img[loading=lazy]').forEach(function(i){i.loading='eager'})},600)});
var tk;function onT(){if(!tk)tk=requestAnimationFrame(function(){tk=0;onS()})}
addEventListener('scroll',onT,{passive:true});addEventListener('resize',function(){size();onT()});if(window.ResizeObserver){var ro=new ResizeObserver(function(){size();onT()});S.forEach(function(e){ro.observe(e)})}size();onS();
var U='https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/odis-site';
function wire(f,kind){if(!f)return;var ok=$('.ok',f),b=$('button',f),lb=b.textContent;
 f.addEventListener('submit',function(e){e.preventDefault();$$('.err',f).forEach(function(x){x.remove()});var first;$$('input,select,textarea',f).forEach(function(i){i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby');var v=i.value.trim(),m='';if(i.required&&!v)m=i.dataset.m||'Please fill this in.';else if(i.type=='email'&&v&&!/^\S+@\S+\.\S{2,}$/.test(v))m='Enter a valid email, like name@company.com.';if(m){var s=d.createElement('span');s.className='err';s.id='e-'+i.name;s.textContent=m;i.after(s);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',s.id);first=first||i}});if(first){first.focus();return}
 if(PV){ok.hidden=false;ok.textContent='This is a preview, so nothing was sent. The form works on the live site.';return}
 b.disabled=true;b.textContent='Sending';var data={};new FormData(f).forEach(function(v,k){data[k]=v});data.kind=kind;data.page=location.pathname;
 fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||!j.ok)throw new Error(j.message||'That didn’t go through.')})}).then(function(){f.reset();b.textContent='Sent';ok.hidden=false;ok.textContent=f.dataset.ok;if(f.dataset.next&&data.request!='Podcast or interview'){try{sessionStorage.setItem('oj',JSON.stringify({name:data.name,email:data.email,org:data.org,event:data.event,date:data.date}))}catch(e){}var x=d.createElement('p');x.className='nx';x.innerHTML='<a class="tx" href="'+f.dataset.next+'">Got five minutes? Tell me about your event now</a>';ok.after(x)}}).catch(function(x){b.disabled=false;b.textContent=lb;ok.hidden=false;ok.textContent=(x instanceof TypeError||!x.message?'That didn’t go through. Check your connection and try again.':x.message)+' You can also email info@4datapoints.com or call 702-710-8030.'})})}
wire(form,'inquiry');wire($('#subscribe'),'subscribe');
// speaking intake
var ik=$('#intake');if(ik){var S2='https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/odis-speaking',okk=$('.ok',ik),bt=$('button',ik),pre={};try{pre=JSON.parse(sessionStorage.getItem('oj')||'{}')}catch(e){}
 Object.keys(pre).forEach(function(k){if(ik[k]&&pre[k]&&!ik[k].value)ik[k].value=pre[k]});
 var bad=function(el,m,id){var s=d.createElement('span');s.className='err';s.id='e-'+id;s.textContent=m;el.after(s);el.setAttribute('aria-describedby',s.id)};
 ik.addEventListener('change',function(e){var g=e.target.closest('.rad');if(g&&g.classList.contains('bad')){g.classList.remove('bad');var n=g.nextElementSibling;if(n&&n.className=='err')n.remove()}});
 ik.addEventListener('submit',function(e){e.preventDefault();okk.hidden=true;$$('.err',ik).forEach(function(x){x.remove()});var first;$$('input:not([type=radio]),textarea,.rad',ik).forEach(function(i){var m='',R=i.classList.contains('rad');i.removeAttribute('aria-describedby');
  if(R){i.classList.remove('bad');if(!$('input:checked',i)){m=i.dataset.m;i.classList.add('bad')}}else{i.removeAttribute('aria-invalid');var v=i.value.trim();if(i.required&&!v)m=i.dataset.m;else if(i.type=='email'&&v&&!/^\S+@\S+\.\S{2,}$/.test(v))m='Enter a valid email, like name@company.com.';else if(i.type=='tel'&&v.replace(/\D/g,'').length<10)m='Enter a full phone number.';if(m)i.setAttribute('aria-invalid','true')}
  if(m){bad(i,m,R?i.dataset.n:i.name);first=first||(R?$('input',i):i)}});if(first){first.focus();return}
  var data={};new FormData(ik).forEach(function(v,k){data[k]=v});
  var done=function(j){var D=$('#done'),call=j.route=='call',n=data.name.split(' ')[0];ik.hidden=true;$('.ih').hidden=true;$('h2',D).textContent=call?'Thanks, '+n+'. Let’s talk.':'Thanks, '+n+'. I’ve got it.';$('.lead',D).textContent=call?'Pick a time for a 20-minute video call with me. Times show in your time zone.':'I review these requests personally, and you’ll hear back within two business days.';
   if(call){var b=$('.calbox',D);b.hidden=false;if(PV)b.innerHTML='<p style="padding:40px">Preview only: your live call calendar opens here.</p>';else{var f=d.createElement('iframe'),p=data.name.trim().split(/\s+/);f.title='Pick a time to talk with Odis';f.src='https://link.4datapoints.com/widget/bookings/'+j.cal+'?first_name='+encodeURIComponent(p[0])+'&last_name='+encodeURIComponent(p.slice(1).join(' '))+'&email='+encodeURIComponent(data.email)+'&phone='+encodeURIComponent(data.phone);b.appendChild(f)}}
   D.hidden=false;D.closest('section').style.paddingTop='150px';scrollTo(0,0);D.focus({preventScroll:true});try{sessionStorage.removeItem('oj')}catch(e){}};
  if(PV){done({route:/^(\$|Over)/.test(data.budget)?'call':'odis'});return}
  if(data.firm){data.notes='Date: '+data.firm+'. '+(data.notes||'');delete data.firm}
  bt.disabled=true;bt.textContent='Sending';fetch(S2,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||!j.ok)throw new Error(j.message||'That didn’t go through.');done(j)})}).catch(function(x){bt.disabled=false;bt.textContent='Send my answers';okk.hidden=false;okk.textContent=(x instanceof TypeError||!x.message?'That didn’t go through. Check your connection and try again.':x.message)+' You can also email info@4datapoints.com or call 702-710-8030.'})})}
var ci=$('#copy');if(ci)ci.onclick=function(){navigator.clipboard.writeText($('#intro').innerText).then(function(){ci.textContent='Copied'})};
})();
