const $=s=>document.querySelector(s)
function show(){ document.querySelectorAll("video").forEach(v=>v.pause())
 const id=['play','making'].includes(location.hash.slice(1))?location.hash.slice(1):'about'
 document.querySelectorAll('article').forEach(a=>a.hidden=a.id!==id)
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 if(location.hash) $(location.hash==='#top'?'.cover':'.story').scrollIntoView({behavior:'instant'})
}
window.onhashchange=show
show()
const steps=['戰鬥申請','戰艦出航','太空決戰','最終戰役','未知星球']
const notes=['檢測宇航員與怪獸角色','派遣宇航員上場出戰','轉動輪盤對怪獸發起攻擊','和隊友並肩作戰，被打敗就會被彈出外太空喔！','宇宙中還有好多怪物等著大家挑戰']
$('.steps').innerHTML=steps.map((s,i)=>`<div><img alt="" src="assets/${i+1}.webp"><strong>0${i+1}　${s}</strong><p>${notes[i]}</p></div>`).join('')
const zones=[
[29,9,'輸入與感測','兩組 TCS34725 讀取英雄和怪獸的顏色，兩個 EC11 旋鈕讓玩家選擇並確認結果。'],
[38,72,'電源分配','行動電源經取電與降壓模組，分成 12 V 和 5 V 兩路，供應機構與控制電路。'],
[77,83,'控制與介面','ESP32-S3 整合感測資料，透過 I²C 多工器切換裝置，並由電位轉換器傳送燈光訊號。'],
[61,40,'旋轉與彈出','三顆萬向輪支撐輪盤。電磁鐵放開平台時，中央彈簧將角色彈起。'],
[16,56,'影音回饋','OLED 顯示角色狀態。兩端的燈環對應角色元素，中央燈條顯示攻擊方向。']]
zones.forEach(([x,y,title],i)=>{
 $('.diagram').insertAdjacentHTML('beforeend',`<button data-zone="${i}" aria-label="${title}" style="left:${x}%;top:${y}%">${i+1}</button>`)
 $('.zones').insertAdjacentHTML('beforeend',`<button data-zone="${i}">${i+1} ${title}</button>`)
})
function zone(i){
 document.querySelectorAll('[data-zone]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.zone===i))
 $('.map figcaption').innerHTML='<strong>'+zones[i][2]+'</strong><p>'+zones[i][3]+'</p>'
}
$('.map').onclick=e=>{if(e.target.dataset.zone)zone(+e.target.dataset.zone)}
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
const c=$('canvas'),ctx=c.getContext('2d')
function stars(){
 c.width=c.offsetWidth*2;c.height=c.offsetHeight*2
 for(let i=0;i<430;i++){
 ctx.fillStyle='rgba(232,246,255,'+Math.random()+')'
 ctx.beginPath();ctx.arc(Math.random()*c.width,Math.random()*c.height,Math.random()*2,0,7);ctx.fill()
 }
}
stars();window.onresize=stars

