const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const steps=['戰鬥申請','戰艦出航','太空決戰','最終戰役','未知星球']
const notes=['檢測宇航員與怪獸角色','派遣宇航員上場出戰','轉動輪盤對怪獸發起攻擊','和隊友並肩作戰，被打敗就會被彈出外太空喔！','宇宙中還有好多怪物等著大家挑戰']
$('.steps').innerHTML=steps.map((s,i)=>`<div tabindex="0"><img alt="" src="assets/${i+1}.webp"><strong>${s}</strong><small>${["REQUEST","LAUNCH","BATTLE","FINALE","DISCOVERY"][i]}</small><p>${notes[i]}</p></div>`).join('')

const zones=[
['輸入與感測','#86d7fa','EC11 旋轉編碼器 × 2|TCS34725 顏色感測器 × 2','77,6 112,11 110,53 74,44 M225,21 269,40 265,90 222,77'],
['電源分配','#f5c26b','67 W 行動電源|USB-C PD 誘騙板|LM25116 降壓模組（12 V → 5 V）|配電端子台|12 V 端子台|5 V 端子台|GND 接地端子台','85,153 175,166 163,207 86,198 M84,205 142,215 135,246 74,230'],
['控制與介面','#a6a2ff','ESP32-S3 主控板|TCA9548A I²C 多工器|74HCT245 電位轉換器|Pogo Pin 彈簧接點 × 4','144,211 215,240 270,230 267,293 152,300'],
['旋轉與彈出','#fa917a','戰鬥輪盤|電磁鐵|MOSFET 驅動模組|萬向輪 × 3|壓縮彈簧 × 1','163,101 237,101 237,145 211,165 172,151 M177,164 223,166 226,220 197,229 164,210'],
['影音回饋','#7ce2b0','OLED 顯示器 × 2|WS2812B 中央燈條|WS2812B 左側內燈環|WS2812B 右側外燈環|WS2812B 短燈條 × 4|蜂鳴器（暫定）','1,151 43,145 86,151 81,201 45,218 6,210 M111,31 169,42 166,58 109,49 M227,177 260,186 256,225 225,228']]
function zone(i){
 const [name,color,list]=zones[i]
 $('.parts').innerHTML='<strong style="color:'+color+'">'+name+'</strong>'+list.split('|').map(x=>'<div>'+x+'</div>').join('')
 all('[data-zone]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.zone===i))
}
zones.forEach(([name,color,,points],i)=>{
 $('.diagram svg').insertAdjacentHTML('beforeend',`<path role="button" tabindex="0" aria-label="${name}" data-zone="${i}" fill="${color}" stroke="${color}" d="M${points.replaceAll(' M',' Z M')} Z"/>`)
 $('.zones').insertAdjacentHTML('beforeend',`<button data-zone="${i}" style="--tone:${color}">${name}</button>`)
})
all('[data-zone]').forEach(b=>{
 b.onclick=()=>zone(+b.dataset.zone)
 b.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();b.onclick()}}
})
zone(0)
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
 btn.style.setProperty('--tone',heroes[i][11])
 btn.onclick=()=>{
 for(const el of $('.elements').children)el.setAttribute('aria-pressed',el===btn)
 const [,,color,role,hp,atk,def,passive,skill,h,a]=heroes[i]
 $('#profile').innerHTML=`<strong>${name}元素　／　${color}色　／　${role}</strong><div class="stats"><div>HP<strong>${hp}</strong></div><div>ATK<strong>${atk}</strong></div><div>DEF<strong>${def}</strong></div></div><p>能力　${passive}<br>絕招　${skill}</p>同屬性敵人　HP ${h}　ATK ${a}　DEF 8–12`
 }
 $('.elements').append(btn)
})
$('.elements button').click()
$('.guide').innerHTML=['登錄英雄｜將玩具放在玩家平台中央，辨識顏色後按下確認。多人遊玩時選「新增玩家」，依序登錄。','指定怪獸｜把全隊選好的物品放到敵人平台，確認元素。','轉動輪盤｜依螢幕提示派出英雄，喊出招式。等輪盤停穩，再看指針指向哪一格。','送出結果｜轉動旋鈕選擇相同圖示，按下送出。燈光從玩家端移向怪獸，代表英雄發動攻擊。','判斷勝負｜生命歸零的英雄退場。全員退場就挑戰失敗，敵人無法再戰則獲勝。光元素敵人會以 10% 生命復活，請等螢幕更新。'].map((s,i)=>`<div><img alt="" src="assets/i${[45,46,43,44,42][i]}.webp"><p>0${i+1}　${s}</p></div>`).join('')
$('.wheel').innerHTML=['閃避｜攻擊轉向其他隊友','招架｜將傷害的 50% 反彈給敵人','雙倍｜造成兩倍攻擊傷害','盾｜抵擋敵人攻擊','普通｜以目前攻擊力出招','無效｜攻擊未命中'].map((s,i)=>`<div><img alt="" src="assets/i${47+i}.webp">${s}</div>`).join('')
const scenes=all('.scene'),mobile=matchMedia('(max-width: 1024px), (max-height: 680px), (pointer: coarse)'),story=$('.story'),loop=$('#loop')
let current=-1,manual=false
story.style.setProperty('--count',scenes.length)
function setOpen(s,on){
 s.classList.toggle('open',on)
 const b=s.querySelector('.more')
 b.textContent=on?'×':'+'
 b.setAttribute('aria-expanded',on)
 s.querySelector('.detail').inert=!on&&!mobile.matches
}
all('.fold').forEach(s=>{
 const b=s.querySelector('.more')
 b.onclick=()=>{s.pinned=false;setOpen(s,!s.classList.contains("open"))}
 s.onpointermove=e=>{if(!mobile.matches&&e.target!==b&&!s.pinned&&s.classList.contains('active')&&!s.classList.contains('open'))setOpen(s,true)}
 s.onpointerleave=()=>setOpen(s,false)
})
all('.steps div').forEach(b=>{
 b.onpointerleave=()=>b.classList.remove('chosen');b.onclick=()=>{all('.steps div').forEach(x=>x.classList.toggle('chosen',x===b))}
 b.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();b.click()}}
})
function activate(i){
 if(current===i)return
 current=i
 scenes.forEach((s,k)=>{
 s.classList.toggle('active',i===k)
 s.inert=!mobile.matches&&k!==i
 if(s.matches('.fold')){s.pinned=false;setOpen(s,false)}
 if(i!==k&&!mobile.matches)s.querySelectorAll('video').forEach(v=>v.pause())
 })
 story.classList.toggle('dark',i===3)
 all('nav a').forEach((a,k)=>{if(k===(i<4?0:i<8?1:2))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
}
function update(){
 const r=story.getBoundingClientRect(),height=$('.frame').offsetHeight
 let i=mobile.matches?scenes.findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight*.4):Math.round(-r.top/height)
 activate(Math.max(0,Math.min(scenes.length-1,i)))
 const f=Math.max(0,Math.min(1,1-r.top/$('#top').offsetHeight))
 document.documentElement.style.setProperty('--f',f)
 if(f>=1||document.hidden)loop.pause()
 else if(loop.paused&&!manual)loop.play().catch(()=>{})
}
function jump(hash,smooth=true){
 const i=scenes.findIndex(s=>'#'+s.id===hash)
 const top=hash==='#top'?0:mobile.matches?(scenes[Math.max(0,i)].getBoundingClientRect().top+scrollY-$('aside').offsetHeight):story.offsetTop+Math.max(i,0)*$('.frame').offsetHeight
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
function playback(){
 $('#pause').textContent=loop.paused?'▷':'Ⅱ'
 $('#pause').setAttribute('aria-label',loop.paused?'播放背景影片':'暫停背景影片')
}
loop.onplay=loop.onpause=playback
$('#pause').onclick=()=>{manual=!loop.paused;if(manual)loop.pause();else loop.play().catch(playback)}
document.addEventListener('pointerdown',()=>{if(!manual&&loop.paused&&scrollY<story.offsetTop)loop.play().catch(playback)},{once:true})
update();playback()
if(location.hash)requestAnimationFrame(()=>jump(location.hash,false))

all('.gallery').forEach(g=>{
 const strip=g.querySelector('.strip'),n=strip.children.length
 const index=()=>Math.round(strip.scrollLeft/strip.clientWidth)
 function refresh(){
 const i=index()
 g.querySelector('output').textContent=(i+1)+' / '+n
 strip.querySelectorAll('video').forEach(v=>{if(v!==strip.children[i])v.pause()})
 }
 strip.onscroll=refresh
 g.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>strip.scrollTo({left:((index()+n+(k?1:-1))%n)*strip.clientWidth,behavior:'smooth'}))
 refresh()
})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)e.target.pause()}))
all('.scene video').forEach(v=>observer.observe(v))

