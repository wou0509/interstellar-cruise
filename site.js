const $=s=>document.querySelector(s)
function show(){
 const id=['play','making'].includes(location.hash.slice(1))?location.hash.slice(1):'about'
 document.querySelectorAll('article').forEach(a=>a.hidden=a.id!==id)
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 if(location.hash) $(location.hash==='#top'?'.cover':'.story').scrollIntoView({behavior:'instant'})
}
window.onhashchange=show
show()
const steps=['戰鬥申請','戰艦出航','太空決戰','最終戰役','未知星球']
const notes=['接受怪獸的挑戰，選好要上場的角色。','把角色放上輪盤，準備出航。','轉動輪盤進行對戰，留意螢幕上的生命值。','勝負揭曉，落敗的角色被彈出平台。','穿越戰場，抵達未知星球。']
$('.steps').innerHTML=steps.map((s,i)=>'<div><img alt="" src="assets/'+(i+1)+'.webp">'+s+'</div>').join('')
let index=0
function step(n){
 index=(index+n+5)%5
 $('.demo img').src='assets/'+(index+1)+'.webp'
 $('.demo figcaption').textContent='0'+(index+1)+'　'+steps[index]+'｜'+notes[index]
}
step(0)
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
$('#roll').onclick=()=>document.querySelectorAll('strong').forEach((s,i)=>s.textContent=[20,3,2][i]+Math.floor(Math.random()*[11,4,4][i]))
const c=$('canvas'),ctx=c.getContext('2d')
function stars(){
 c.width=c.offsetWidth*2;c.height=c.offsetHeight*2
 for(let i=0;i<430;i++){
 ctx.fillStyle='rgba(232,246,255,'+Math.random()+')'
 ctx.beginPath();ctx.arc(Math.random()*c.width,Math.random()*c.height,Math.random()*2,0,7);ctx.fill()
 }
}
stars();window.onresize=stars
