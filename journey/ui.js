(()=>{
const root=document.querySelector('#sky'), $=q=>root.querySelector(q), many=q=>[...root.querySelectorAll(q)]
const stages=[
['Первые достижения',3,1,'Мерч от команды Онлайн-университета и 70 RTLikes за мастер-класс.'],
['Набираем обороты',6,1,'Приоритет при зачислении на внутренние программы по ИИ не предоставляется автоматически. Чтобы им воспользоваться, подай заявку и дополнительно напиши куратору программы или куратору сообщества Дарье Четверговой, указав, что ты ИИ-проводник. За каждый новый мастер-класс — 100 RTLikes.'],
['Заметный вклад',10,4,'Новогодняя коробка «Мини» ждёт тебя в конце года. Ставка за новый мастер-класс остаётся 100 RTLikes.'],
['Большие достижения',16,6,'Это высшая ступень маршрута. За каждый новый мастер-класс — 100 RTLikes. Награду для ТОП-5 определит годовой рейтинг.']]
const key='mentor-path-'+new Date().getFullYear()
let q=Math.floor(new Date().getMonth()/3)+1,v=[0,0,0],selected=0,last=0
const norm=x=>Math.min(9999,Math.max(0,Math.floor(Number(x)||0)))
try {let data=JSON.parse(localStorage.getItem(key));if(data&&data.v?.length===3&&[1,2,3,4].includes(data.q)){q=data.q;v=data.v.map(norm)}}catch{}
const labels=['Индивидуальные сессии','Групповые мастер-классы','Инициативы Нейрошлюза']
$('.stars').innerHTML=Array.from({length:122},(_,i)=>'<i style="left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+(1+i%3)+'px;aspect-ratio:1;opacity:'+Math.random()*.7+'"></i>').join('')
$('#counts').innerHTML=labels.map((t,i)=>`<div class="count"><label for="act${i}">${t}</label><div class="counter"><button aria-label="Уменьшить — ${t}">−</button><input id="act${i}" inputmode="numeric" maxlength="4" value="${v[i]}"><button aria-label="Увеличить — ${t}">+</button></div></div>`).join('')
$('.period').innerHTML=stages.map((_,i)=>'<button>'+(i+1)+' кв.</button>').join('')
$('#stops').innerHTML=stages.map(([title],i)=>`<button aria-controls="info" class="stop"><i class="art a${i}"></i><em></em>${title}</button>`).join('')
const word=(n,a,b,c)=>n%100>=11&&n%100<=14?c:n%10===1?a:n%10>=2&&n%10<=4?b:c
const sess=n=>n+' '+word(n,'сессию','сессии','сессий'),mk=n=>n+' '+word(n,'мастер-класс','мастер-класса','мастер-классов')
function show(){
 many('.stop').forEach((el,i)=>el.setAttribute('aria-pressed',selected===i))
 let [name,s,m,r]=stages[selected]
 $('#info').innerHTML=`<div><b>${selected+1} квартал · ${name}</b>Проведи ${sess(s)} ${selected?'и':'или'} ${mk(m)} с начала года.</div><div><b>${selected===3?'На финише':'Награда'}</b>${r}</div>`
}
function update(save=true){
 $('#saveNote').textContent=pick.value?'Данные из рейтинга за '+q+' квартал. Можно изменить цифры для примера. На рейтинг это не повлияет.':'Ручной расчёт сохраняется только в этом браузере. На рейтинг он не влияет.'
 if(!note.hidden){selected=0;show();$('#answer').innerHTML='<h3>Нет данных</h3>';many('.stop').forEach(el=>{el.classList.remove('done');el.querySelector('em').textContent=el.querySelector('em').textContent.split(' ·')[0]});many('.period button').forEach((el,i)=>el.setAttribute('aria-pressed',i+1===q));return}
 const [s,m,n]=v,total=s+m+n
 let count=stages.filter(([,a,b],i)=>i<q&&(i?s>=a&&m>=b:s>=a||m>=b)).length
 many('.period button').forEach((el,i)=>el.setAttribute('aria-pressed',i+1===q))
 many('.stop').forEach((el,i)=>{el.classList.toggle('done',i<count);el.querySelector('em').textContent=(i+1)+' квартал'+(i<count?' · Открыто':'')})
 selected=Math.min(count,3);show()
 let tip='Все ступени открыты! ТОП-5 станет известен по итогам года.'
 if(count<4){
 let [name,a,b]=stages[count],needs=[s<a?sess(a-s):'',m<b?mk(b-m):''].filter(Boolean).join(count?' и ':' или ')
 tip=(q===count?'С '+(count+1)+'-го квартала доступна':'Дальше —')+' ступень «'+name+'». '+(needs?'Осталось провести '+needs+'.':'Условия уже выполнены.')
 }
 const gifts=['Мерч Онлайн-университета','приоритет при зачислении по дополнительному обращению к куратору программы или Дарье Четверговой','коробка «Мини» к Новому году'].slice(0,count)
 $('#answer').innerHTML=`<img alt="" src="journey/${['hello','happy','wow','thanks','happy'][count]}.png"><h3>${count?stages[count-1][0]:'Начало пути'}</h3>${count} из 4 ступеней · ${total} ${word(total,'активность','активности','активностей')}<div class="meter">${stages.map((_,i)=>'<i class="'+(i<count?'on':'')+'"></i>').join('')}</div><p>${tip}</p>${count?'<p><b>Доступные награды</b><br>'+gifts.join(', ')+'.</p>':''}<p><b>${count>=2?100:70} RTLikes</b> за следующий мастер-класс.</p>`
 if(save&&count>last&&!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let i=0;i<17;i++){let p=document.createElement('span');p.className='pop';p.textContent='✦';p.style.cssText='--dx:'+(Math.random()*400-200)+'px;animation-delay:'+Math.random()*.3+'s';$('#answer').append(p);setTimeout(()=>p.remove(),1600)}
 last=count
 if(save)try{localStorage.setItem(key,JSON.stringify({q,v}))}catch{$('#saveNote').textContent='Хранение в браузере недоступно. Расчёт действует до закрытия страницы.'}
}
many('.stop').forEach((btn,i)=>btn.onclick=()=>{selected=i;show()})
const pick=$('#pickMentor'), note=$('#missing')
document.addEventListener('rating-ready',()=>{
 const names=new Set([1,2,3,4].flatMap(i=>(DATA['q'+i]||[]).map(row=>row.name)))
 for(const name of [...names].sort((a,b)=>a.localeCompare(b,'ru')))pick.add(new Option(name,name))
})
function manual(){pick.value='';note.hidden=true}
function pull(){
 note.hidden=true
 if(pick.value){
  const row=DATA['q'+q]?.find(r=>r.name===pick.value)
  v=row?[row.sessions,row.masterclasses,row.initiatives].map(norm):[0,0,0]
  if(!row){note.hidden=false;note.textContent='За этот квартал данных нет. Выбери другой квартал или введи значения вручную.'}
  many('.count input').forEach((el,i)=>el.value=v[i])
 }
 update(!pick.value)
}
pick.onchange=pull
many('.period button').forEach((btn,i)=>btn.onclick=()=>{q=i+1;pull()})
many('.count input').forEach((el,i)=>{
 el.onfocus=()=>el.select()
 el.oninput=()=>{manual();let t=el.value;v[i]=/^\d+$/.test(t)?norm(t):0;el.value=t?String(v[i]):'';update()}
 el.onblur=()=>el.value=v[i]
 el.parentNode.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{manual();el.value=v[i]=norm(v[i]+(j?1:-1));update()})
})
$('#clearSky').onclick=()=>{manual();v=[0,0,0];many('.count input').forEach(el=>el.value=0);q=Math.floor(new Date().getMonth()/3)+1;update()}
$('#go').onclick=()=>{$('#calc').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('#act0').focus({preventScroll:true})}
update(false)
})()
