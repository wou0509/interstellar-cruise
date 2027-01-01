const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const steps=['戰鬥申請','戰艦出航','太空決戰','最終戰役','未知星球']
const notes=['檢測宇航員與怪獸角色','派遣宇航員上場出戰','轉動輪盤對怪獸發起攻擊','和隊友並肩作戰，被打敗就會被彈出外太空喔！','宇宙中還有好多怪物等著大家挑戰']
$('.steps').innerHTML=steps.map((s,i)=>`<div tabindex="0"><img alt="" src="assets/${i+1}.webp"><strong>${s}</strong><small>${["REQUEST","LAUNCH","BATTLE","FINALE","DISCOVERY"][i]}</small><p>${notes[i]}</p></div>`).join('')

const components=["EC11 rotary encoders × 2","TCS34725 color sensors × 2","Power bank (67 W)","USB-C PD trigger","LM25116 buck converter (12 V → 5 V)","Power distribution block","12 V terminal block","5 V terminal block","GND terminal block","ESP32-S3 controller","TCA9548A I²C multiplexer","74HCT245 level shifter","Pogo pin contacts × 4","Rotary dial","Electromagnet","MOSFET driver","Ball casters × 3","Compression spring × 1","OLED displays × 2","WS2812B center strip","WS2812B inner ring (left)","WS2812B outer ring (right)","WS2812B short strips × 4","Buzzer"]
const oval=(x,y,w,h)=>`M${x-w} ${y}a${w} ${h} 0 1 0 ${2*w} 0a${w} ${h} 0 1 0 -${2*w} 0Z`
const shapes=[
'M658 107L678 96Q688 98 684 110L666 120Z M620 163L641 153Q653 151 650 165L629 178Z',
'M214 50L224 29V50Z M594 126L606 105V130L600 137Z',
'M350 609L363 581L419 592L431 604L420 624Z',
'M395 476L406 456L420 461L411 479Z',
'M288 482L302 456L347 465L334 491Z',
'M310 456L316 442L354 449L352 463Z',
'M362 491L365 477L401 484L397 498Z',
'M291 519L294 506L327 513L324 526Z',
'M268 594L270 581L303 587L300 600Z',
'M324 570L342 537L366 542L348 576Z',
'M280 565L293 540L316 544L304 571Z',
'M249 554L260 535L270 537L258 557Z',
'M475 652h8v20h-8Z M619 629l8 -3v21l-8 2Z M559 449l8 3v21l-8 -3Z M658 515l8 3v22l-8 -3Z',
oval(513,315,83,52)+oval(513,310,41,23),
'M487 534C487 515 539 515 539 534V566C539 586 487 586 487 566Z',
'M249 509L261 486L280 490L270 514Z',
[[466,395],[561,395],[513,445]].map(([x,y])=>oval(x,y,15,13)).join(''),
Array.from({length:6},(_,k)=>oval(513,539+k*12,41,23)+oval(513,539+k*12,37,19)).join(''),
'M245 52L256 37L267 52L256 67Z M639 138L650 122L662 138L651 154Z',
'M270 96L274 91L429 124L425 130Z',
oval(134,435,70,43)+oval(134,435,60,35),
oval(513,520,82,50)+oval(513,520,73,43),
'M652 366L715 398V407L652 374Z M799 465L832 510V518L799 474Z M642 718L717 695V704L642 727Z M423 739L507 737V745L423 747Z',
'M12 441L16 431Q23 427 24 435L21 444Q14 449 12 441Z']
const groups=['INPUT & COLOR SENSING','POWER DISTRIBUTION','CONTROL & INTERFACES','ROTATION & EJECTION','AUDIOVISUAL FEEDBACK']
const bounds=[0,2,9,13,18,24]
let pinned=-1
$('.parts').innerHTML=groups.map((title,i)=>`<button data-group="${i}">${title}</button>`).join('')+'<div class="inventory" aria-live="polite"></div>'
components.forEach((name,i)=>{
 const group=bounds.findIndex(n=>n>i)-1
 $('.diagram svg').insertAdjacentHTML('beforeend',`<path fill-rule="evenodd" data-group="${group}" d="${shapes[i]}" aria-label="${name}"/>`)
})
function light(i){
 all('[data-group]').forEach(el=>{
 el.classList.toggle('lit',+el.dataset.group===i)
 el.setAttribute('aria-pressed',+el.dataset.group===pinned)
 })
 $('.inventory').innerHTML=i<0?'':components.slice(bounds[i],bounds[i+1]).map((name,k)=>`<div><span>${String(bounds[i]+k+1).padStart(2,'0')}</span>${name}</div>`).join('')
}
all('[data-group]').forEach(el=>{
 const i=+el.dataset.group
 el.onpointerenter=e=>{if(e.pointerType==='mouse'&&pinned<0)light(i)}
 el.onpointerleave=()=>light(pinned)
 el.onfocus=()=>{if(pinned<0)light(i)}
 el.onblur=()=>light(pinned)
 el.onclick=()=>{pinned=pinned===i?-1:i;light(pinned)}
})
light(-1)
const heroes=[
[38,'火','紅','戰士','50–60','25–35','10–15','全隊攻擊力加 3 一次，每次上場自己再加 3。','普通攻擊後，追加敵人目前生命值 10% 的傷害。','225–255','23–38','#ff866a'],
[37,'水','藍','補師','45–55','15–25','5–10','每次上場，全隊各回復 5 點生命。','每人回復各自已損失生命值的 30%。','215–245','23–28','#83caff'],
[36,'草','綠','法師','80–90','25–35','5–10','每回合最大生命值增加 5 點。','造成自身最大生命值 40% 的傷害。','215–245','23–28','#92e0a6'],
[40,'電','黃','刺客','40–50','25–35','5–10','免疫範圍傷害，連續攻擊時傷害提高 50%。','普通攻擊後再轉一次，無次數限制。','215–245','23–28','#ffda60'],
[35,'岩','紫','坦克','90–100','10–20','10–15','全隊防禦力加 3 一次，每次上場自己再加 3。','造成自身防禦力 3 倍的傷害。','235–265','18–23','#cba7ff'],
[39,'光','白','控制者','45–55','15–25','5–10','有 20% 的機會讓敵人的攻擊失效。','普通攻擊，並讓敵人這次攻擊失效。','225–255','23–28','#fff']]
heroes.forEach(([id,name],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML=`<img alt="" src="assets/i${id}.webp">${name}`
 btn.querySelector('img').style.setProperty('--icon','url(assets/i'+id+'.webp)')
 btn.querySelector('img').style.filter='brightness(0)'
 btn.style.setProperty('--tone',['#c98084','#78adbe','#81ac92','#d7c571','#afa2bb','#faf7ec'][i])
 btn.onclick=()=>{
 for(const el of $('.elements').children)el.setAttribute('aria-pressed',el===btn)
 const [,,color,role,hp,atk,def,passive,skill,h,a]=heroes[i]
 $('#profile').innerHTML=`<strong>${name}元素　／　${color}色　／　${role}</strong><div class="stats"><div>HP<strong>${hp}</strong></div><div>ATK<strong>${atk}</strong></div><div>DEF<strong>${def}</strong></div></div><p>能力　${passive}<br>絕招　${skill}</p>同屬性敵人　HP ${h}　ATK ${a}　DEF 8–12`
 }
 $('.elements').append(btn)
})
$('.elements button').click()
$('.guide').innerHTML=['登錄英雄｜將玩具放在玩家平台中央，辨識顏色後按下確認。多人遊玩時選「新增玩家」，依序登錄。','指定怪獸｜把全隊選好的物品放到敵人平台，確認元素。','轉動輪盤｜依螢幕提示派出英雄，喊出招式。等輪盤停穩，再看指針指向哪一格。','送出結果｜轉動旋鈕選擇相同圖示，按下送出。燈光從玩家端移向怪獸，代表英雄發動攻擊。','判斷勝負｜生命歸零的英雄退場。全員退場就挑戰失敗，敵人無法再戰則獲勝。光元素敵人會以 10% 生命復活，請等螢幕更新。'].map((s,i)=>`<div><img alt="" src="assets/i${[45,46,43,44,42][i]}.webp"><span>0${i+1}</span><strong>${s.split("｜")[0]}</strong><p>${s.split("｜")[1]}</p></div>`).join('')
$('.wheel').innerHTML=['閃避｜攻擊轉向其他隊友','招架｜將傷害的 50% 反彈給敵人','雙倍｜造成兩倍攻擊傷害','盾｜抵擋敵人攻擊','普通｜以目前攻擊力出招','無效｜攻擊未命中'].map((s,i)=>`<div><img alt="" src="assets/i${47+i}.webp">${s}</div>`).join('')
const scenes=all('.scene'),mobile=matchMedia('(max-width: 1024px), (max-height: 680px), (pointer: coarse)'),story=$('.story'),loop=$('#loop')
let current=-1,manual=false
story.style.setProperty('--count',scenes.length)
function reveal(s,on){
 const fold=s.matches('.fold')
 s.classList.toggle(fold?'open':'shown',on)
 s.querySelector(fold?'.detail':'.inside').inert=!on&&!(fold&&mobile.matches)
 if(!on)s.querySelectorAll('video').forEach(v=>v.pause())
 else if(s.matches('.gallery')){
 const strip=s.querySelector('.strip'),v=strip.children[Math.round(strip.scrollLeft/strip.clientWidth)]
 if(v?.matches('video')&&!v.dataset.stopped&&v.paused)v.play().catch(()=>{})
 }
}
let wheelPanel=null
const panels=all('.veil,.fold')
panels.forEach(s=>{
 reveal(s,false)
 s.onpointerenter=s.onpointermove=e=>{if(e.pointerType==='mouse'&&!s.matches('.shown,.open'))reveal(s,true)}
 s.onpointerleave=e=>{if(e.pointerType==='mouse')reveal(s,false)}
})
function activate(i){
 if(current===i)return
 current=i
 scenes.forEach((s,k)=>{
 s.classList.toggle('active',i===k)
 s.inert=false
 if(s.matches('.veil,.fold')&&k!==i&&!mobile.matches&&!s.matches(':hover'))reveal(s,false)
 if(i!==k&&!mobile.matches)s.querySelectorAll('video').forEach(v=>v.pause())
 if(i===k&&!mobile.matches&&s.matches('.demoDeck,.gallery.shown')){
 const t=s.querySelector('.strip'),v=t.children[Math.round(t.scrollLeft/t.clientWidth)]
 if(v?.matches('video')&&!v.dataset.stopped)v.play().catch(()=>{})
 }
 })
 story.classList.toggle('dark',i===3)
 all('nav a').forEach((a,k)=>{if(k===(i<4?0:i<8?1:2))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
}
function update(){

 if(mobile.matches&&wheelPanel&&Math.abs(wheelPanel.getBoundingClientRect().top-56)>4)wheelPanel=null
 const r=story.getBoundingClientRect(),height=$('.frame').offsetHeight
 let i=scenes.findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight*.4)
 activate(Math.max(0,Math.min(scenes.length-1,i)))
 const f=Math.max(0,Math.min(1,1-r.top/$('#top').offsetHeight))
 document.documentElement.style.setProperty('--f',f)

}
function jump(hash,smooth=true,byWheel=false){
 if(!byWheel)return land(hash==='#top'?-1:Math.max(0,scenes.findIndex(s=>'#'+s.id===hash)))
 if(!byWheel)clearWheel()
 const i=scenes.findIndex(s=>'#'+s.id===hash)
 const top=hash==='#top'?0:scenes[Math.max(0,i)].getBoundingClientRect().top+scrollY-(mobile.matches?$('aside').offsetHeight:0)
 scrollTo({top,behavior:smooth&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})
}
all('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();history.pushState(null,'',a.hash);jump(a.hash)})
onpopstate=()=>jump(location.hash||'#top',false)
onscroll=update
onresize=()=>{current=-1;update()}
document.onvisibilitychange=update
document.onkeydown=e=>{
 if(mobile.matches||e.target.closest('button,video,[role=button]'))return
 if(['PageDown','PageUp','ArrowUp','ArrowDown'].includes(e.key)){
 e.preventDefault()
 const k=(scrollY<story.offsetTop/2?-1:current)+(/Down/.test(e.key)?1:-1)
 jump(k<0?'#top':'#'+scenes[Math.min(k,scenes.length-1)].id)
 }}
update()
if(location.hash)requestAnimationFrame(()=>jump(location.hash,false))

all('.gallery').forEach(g=>{
 const strip=g.querySelector('.strip'),n=strip.children.length
 const index=()=>Math.round(strip.scrollLeft/strip.clientWidth)
 function refresh(){
 const i=Math.min(n-1,Math.max(0,index()||0))
 const media=strip.children[i]
 g.style.setProperty('--back','url("'+(media.poster||media.src)+'")')
 if(g.id==="play")$(".caption").innerHTML=["登錄英雄｜將玩具放在平台中央，確認角色的元素。","轉動輪盤｜等輪盤停穩，查看指針指向哪一格。","確認結果｜用旋鈕選出相同的圖示，按下送出。","觀察攻擊方向｜沿著燈條移動的方向，找出受到攻擊的一方。"][i].replace(/(.+)｜(.+)/,"<h3>$1</h3>$2")
 g.querySelector('output').textContent=(i+1)+' / '+n
 strip.querySelectorAll('video').forEach(v=>{if(v!==strip.children[i])v.pause()})
 }
 strip.onscroll=refresh
 g.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>strip.scrollTo({left:((index()+n+(k?1:-1))%n)*strip.clientWidth,behavior:'smooth'}))
 refresh()
})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 const v=e.target
 if(e.intersectionRatio<.65||(!mobile.matches&&!v.closest('.scene').matches('.active'))||v.closest('.veil:not(.shown)'))v.pause()
 else if(!v.dataset.stopped)v.play().catch(()=>{})
}),{threshold:[0,.65]})
all('.strip video').forEach(v=>{
 v.onclick=()=>{if(v.paused){delete v.dataset.stopped;v.play().catch(()=>{})}else{v.dataset.stopped='yes';v.pause()}}
 v.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();v.click()}}
})
all('.scene video').forEach(v=>observer.observe(v))
addEventListener('keydown',e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key)||e.target.tagName==='VIDEO')return
 const g=scenes[current]
 if(g?.matches('.demoDeck,.gallery.shown'))g.querySelectorAll('.pager button')[e.key==='ArrowLeft'?0:1].click()
})


function setRows(on,only=null){
 all('.steps div').forEach(row=>{
 const expanded=on&&(!only||row===only)
 row.classList.toggle('expanded',expanded)
 row.setAttribute('aria-expanded',String(expanded))
 })
}
all('.steps div').forEach(row=>{
 row.setAttribute('role','button')
 row.setAttribute('aria-expanded','false')
 row.onclick=()=>{
 if(!mobile.matches)return
 const on=!row.matches('.expanded')
 $('#journey').classList.remove('reading')
 setRows(on,row)
 }
 row.onkeydown=e=>{if(mobile.matches&&['Enter',' '].includes(e.key)){e.preventDefault();row.click()}}
})
function clearWheel(){
 if(!wheelPanel)return
 if(wheelPanel.matches('.columns'))setRows(false)
 wheelPanel.classList.remove('preview','reading')
 wheelPanel=null
}
function land(i){
 if(mobile.matches&&i>=scenes.length)return
 clearWheel()
 if(i<0){jump('#top',false,true);return}
 if(i>=scenes.length){scrollTo({top:document.body.scrollHeight,behavior:'instant'});return}
 const s=wheelPanel=scenes[i]
 if(s.matches('.veil,.fold'))reveal(s,false)
 s.querySelectorAll('.inside,.info').forEach(x=>x.scrollTop=0)
 s.scrollTop=0
 jump('#'+s.id,false,true)
 activate(i)
}
let vertical=false,finger=null,swipeGallery=null
window.addEventListener('touchstart',e=>{
 swipeGallery=e.target.closest('.gallery.shown,.demoDeck:not(.preview)')
 const t=e.touches[0]
 const panel=e.target.closest('.veil,#top')
 if(panel&&panel.matches('.veil:not(.shown)')&&Math.abs(panel.getBoundingClientRect().top-56)>=5&&mobile.matches)reveal(panel,true)
 const eligible=vertical=panel&&(panel.id==='top'?scrollY<2:Math.abs(panel.getBoundingClientRect().top-56)<5&&panel.querySelector('.inside').scrollHeight<=panel.clientHeight+2)
 finger=mobile.matches&&(eligible||swipeGallery)&&e.touches.length===1&&(!visualViewport||visualViewport.scale<=1.01)?[t.clientX,t.clientY]:null
},{passive:true})
window.addEventListener('touchmove',e=>{
 if(!vertical||!finger||!e.cancelable||e.touches.length!==1)return
 const t=e.touches[0]
 if(Math.abs(t.clientY-finger[1])>Math.abs(t.clientX-finger[0]))e.preventDefault()
},{passive:false})
window.addEventListener('touchcancel',()=>finger=null)
window.addEventListener('touchend',e=>{
 if(!finger)return
 const [x,y]=finger,t=e.changedTouches[0]
 finger=null
 const dy=y-t.clientY,dx=x-t.clientX
 if(swipeGallery&&matchMedia('(pointer:coarse)').matches&&Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.25){
 if(e.cancelable)e.preventDefault()
 swipeGallery.querySelectorAll('.pager button')[dx>0?1:0].click()
 return
 }
 if(!vertical||Math.abs(dy)<36||Math.abs(dy)<Math.abs(dx)*1.25)return
 if(e.cancelable)e.preventDefault()
 advance(Math.sign(dy))
},{passive:false})
window.addEventListener('resize',()=>{
 if(!mobile.matches)return clearWheel()
})
window.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.deltaY<=0||Math.abs(e.deltaX)>Math.abs(e.deltaY)||scrollY>=story.offsetTop-1)return
 e.preventDefault()
 land(0)
},{passive:false})
function advance(dir){
 if(scrollY<2){if(dir>0)land(0);return}
 const s=wheelPanel||scenes[current]
 if(s.matches('.veil:not(.shown)')){reveal(s,true);return}
 land(scenes.indexOf(s)+dir)
}

