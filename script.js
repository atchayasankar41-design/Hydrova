const CAP_OH=2000,CAP_UG=5000;
const S={oh:55,ug:60,motor:false,auto:true,power:true,leak:false,prevented:0,today:0,
 week:[310,280,340,295,360,320],alerts:[],notices:["Evening water pump runs 6 PM to 8 PM."],issues:[],tankers:[],tick:0,flag:{}};
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const now=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});

function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),3000)}
function alertMsg(type,msg){S.alerts.unshift({type,msg,t:now()});S.alerts=S.alerts.slice(0,8);toast(msg)}
function once(key,cond,type,msg){if(cond&&!S.flag[key]){S.flag[key]=1;alertMsg(type,msg)}if(!cond)S.flag[key]=0}

function step(){
 S.tick++;
 const low=+$('low').value,stop=+$('stop').value;
 const use=0.15+Math.random()*0.35+(S.leak?1.2:0);
 S.oh=clamp(S.oh-use,0,100);S.today+=use*CAP_OH/100;
 if(S.tick%30<8)S.ug=clamp(S.ug+0.8,0,100);
 if(!S.power)S.motor=false;
 else if(S.auto){
  if(S.oh<low&&S.ug>10)S.motor=true;
  if(S.oh>=stop||S.ug<=5){if(S.motor&&S.oh>=stop)S.prevented++;S.motor=false}
 }else if(S.motor&&S.ug<=5){S.motor=false;alertMsg('bad','Motor stopped: underground tank is empty (dry-run protection).')}
 if(S.motor){S.oh=clamp(S.oh+2,0,100);S.ug=clamp(S.ug-0.8,0,100)}
 once('low',S.oh<20,'warn','Overhead tank is below 20%. Water may run out soon.');
 once('over',S.oh>=100,'bad','Overhead tank is overflowing! Switch the motor off.');
 once('ug',S.ug<15,'warn','Underground tank is low. Book a tanker.');
 once('pw',!S.power,'bad','Power cut detected. Motor is paused.');
 once('leak',S.leak&&S.oh<85,'bad','Possible leak: water is dropping faster than normal.');
 render();
}

function status(){
 if(S.oh<10)return['Empty','bad'];
 if(S.oh<30)return['Low','warn'];
 return['Plenty','ok'];
}
function render(){
 [['oh',S.oh,CAP_OH],['ug',S.ug,CAP_UG]].forEach(([k,v,c])=>{
  $(k+'W').style.height=v+'%';$(k+'P').textContent=Math.round(v)+'%';
  $(k+'L').textContent=Math.round(v*c/100)+' of '+c+' litres';
  const t=$(k+'W').parentElement;t.classList.toggle('low',v<25);t.classList.toggle('full',v>=98);
 });
 $('mState').textContent=S.motor?'Running':(S.power?'Stopped':'No power');
 $('mState').className='big '+(S.motor?'ok':(S.power?'':'bad'));
 $('mBtn').textContent=S.motor?'Stop motor':'Start motor';
 $('mNote').textContent=S.auto?'Auto mode starts and stops the motor for you.':'Manual mode: you control the motor.';
 $('alerts').innerHTML=S.alerts.length?S.alerts.map(a=>`<li class="${a.type}"><b>${a.t}</b> ${a.msg}</li>`).join(''):'<li>No alerts. All good.</li>';
 $('sv').textContent=S.prevented;$('lt').textContent=Math.round(S.today);
 const w=[...S.week,S.today],mx=Math.max(...w,400),days=['6d','5d','4d','3d','2d','Yest','Today'];
 $('chart').innerHTML=w.map((v,i)=>`<div><span>${Math.round(v)}</span><i style="height:${v/mx*100}%"></i><span>${days[i]}</span></div>`).join('');
 const perDay=S.week.reduce((a,b)=>a+b,0)/S.week.length,total=S.oh*CAP_OH/100+S.ug*CAP_UG/100,left=total/perDay;
 $('tk').textContent=left.toFixed(1)+' days of water left';
 $('tkN').textContent=left<2?'Order a tanker today.':'Plan your next tanker in about '+Math.max(1,Math.floor(left-1))+' days.';
 $('tkL').innerHTML=S.tankers.map(t=>`<li>${t}</li>`).join('');
 $('iss').innerHTML=S.issues.length?S.issues.map(i=>`<li>${i}</li>`).join(''):'<li>No issues reported.</li>';
 const [s,c]=status();
 $('rS').textContent=s;$('rS').className='huge '+c;
 $('rH').textContent=s==='Empty'?'Water is not available. The owner has been alerted.':'About '+Math.max(1,Math.round(S.oh*CAP_OH/100/(perDay/24)))+' hours of water at the current usage.';
 $('rOh').style.width=S.oh+'%';$('rUg').style.width=S.ug+'%';
 $('rN').innerHTML=S.notices.map(n=>`<li>${n}</li>`).join('');
}

$('mBtn').onclick=()=>{
 if(!S.power)return toast('No power. The motor cannot start.');
 if(S.ug<=5&&!S.motor)return toast('Underground tank is empty. Motor not started.');
 S.auto=false;$('auto').checked=false;S.motor=!S.motor;render();
};
$('auto').onchange=e=>{S.auto=e.target.checked;render()};
$('tkBtn').onclick=()=>{
 S.tankers.unshift(now()+' Tanker booked, arriving soon');render();toast('Tanker booked.');
 setTimeout(()=>{S.ug=clamp(S.ug+80,0,100);S.tankers.unshift(now()+' Tanker arrived (+4,000 L)');alertMsg('ok','Tanker arrived: +4,000 litres.');render()},8000);
};
$('nf').onsubmit=e=>{e.preventDefault();S.notices.unshift($('nt').value);$('nt').value='';toast('Notice sent to residents.');render()};
$('rf').onsubmit=e=>{e.preventDefault();S.issues.unshift(now()+' '+$('ri').value);$('ri').value='';toast('Issue sent to the owner.');render()};
document.querySelectorAll('.sim button').forEach(b=>b.onclick=()=>{
 const s=b.dataset.s;
 if(s==='power'){S.power=!S.power;b.textContent=S.power?'Power cut':'Restore power'}
 if(s==='leak'){S.leak=!S.leak;b.textContent=S.leak?'Fix leak':'Leak'}
 if(s==='use'){S.oh=clamp(S.oh-25,0,100)}
 render();
});
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
 document.querySelectorAll('.tab,.view').forEach(x=>x.classList.remove('on'));
 t.classList.add('on');$(t.dataset.v).classList.add('on');
});
render();setInterval(step,2000);