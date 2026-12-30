// GitHub Pages에 이 파일을 추가하면 CV 버튼으로 PDF를 열 수 있습니다.
const cvPath = 'assets/cv.pdf'

async function openCV() {
  // file:// 미리보기에서는 브라우저가 로컬 파일 확인을 제한합니다.
  if (location.protocol === 'file:') return false
  try {
    const res = await fetch(cvPath, { method: 'HEAD', cache: 'no-store' })
    if (res.ok && res.headers.get('content-type')?.includes('application/pdf')) {
      location.assign(cvPath)
      return true
    }
  } catch {
    // PDF를 찾지 못하면 기본 CV 창을 사용합니다.
  }
  return false
}

// 색상 모드와 모바일 메뉴
const $=s=>document.querySelector(s)
const nav=$('nav'), menu=$('#toggle'), theme=$('#theme')
function setTheme(dark){
 document.documentElement.classList.toggle('dark',dark)
 theme.setAttribute('aria-pressed',dark)
 theme.querySelector('use').setAttribute('href',dark?'#sun':'#moon')
}
try{setTheme(localStorage.getItem('color-mode')==='dark')}catch{}
theme.onclick=()=>{
 const dark=!document.documentElement.classList.contains('dark')
 setTheme(dark)
 try{localStorage.setItem('color-mode',dark?'dark':'light')}catch{}
}
function toggle(open){
 nav.classList.toggle('show',open)
 menu.setAttribute('aria-expanded',open)
 menu.querySelector('use').setAttribute('href',open?'#close':'#menu')
}
menu.onclick=()=>toggle(!nav.classList.contains('show'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){toggle(false);menu.focus()}})
const items=[...nav.children]
function current(){
 let active=items.filter(a=>$(a.hash).getBoundingClientRect().top<=150).pop()||items[0]
 if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=items.find(a=>a.hash===location.hash&&a.hash!=='#about'&&$(a.hash).getBoundingClientRect().top>98)||items.at(-1)
 items.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',current,{passive:true})
addEventListener('resize',current)
addEventListener('hashchange',current)
current()

// 논문 목록에서 첫 번째 논문을 CV에도 표시합니다.
$('#cvpaper').append($('article h3').cloneNode(true),$('article .authors').cloneNode(true),$('article .venue').cloneNode(true),$('#publications .contribution').cloneNode(true))
for(const btn of document.querySelectorAll('[data-dialog]')){
 const d=document.getElementById(btn.dataset.dialog)
 const close=document.createElement('button')
 close.setAttribute('aria-label','Close')
 close.className='x'
 close.innerHTML='<svg><use href="#close"/></svg>'
 close.onclick=()=>d.close()
 d.prepend(close)
 d.onclick=e=>{if(e.target===d && !d.matches(':hover'))d.close()}
 btn.onclick = async () => {
   if (btn.dataset.dialog === 'cv' && await openCV()) return
   $('#copy').textContent = 'Copy BibTeX'
   if (!d.open) d.showModal()
 }
}
$('#print').onclick=()=>window.print()
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('pre').textContent);$('#copy').textContent='Copied!'}
 catch{const range=document.createRange();range.selectNodeContents($('pre'));getSelection().removeAllRanges();getSelection().addRange(range);$('#copy').textContent='Selected · press Ctrl/Cmd + C'}
}

// 상단의 라벤더색 곡선
const canvas=$('canvas')
function wave(){
 const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(3,devicePixelRatio)
 canvas.width=w*r;canvas.height=h*r
 const ctx=canvas.getContext('2d');ctx.scale(r,r)
 const color=ctx.createLinearGradient(0,0,w,0)
 color.addColorStop(0,'#9774de00');color.addColorStop(.32,'#aa85e558');color.addColorStop(.68,'#9873dc91');color.addColorStop(1,'#ac96e052')
 ctx.strokeStyle=color;ctx.lineWidth=.75
 for(let i=0;i<45;i++){
  let t=i/44;ctx.beginPath()
  ctx.moveTo(-1,h*(.38+t*.34))
  ctx.bezierCurveTo(w*.34,h*(.9-t*.7),w*(.5+t*.15),h*(-.25+t*1.27),w+3,h*(.48-t*.62))
  ctx.stroke()
 }
 for(let [x,y,s] of [[.43,.23,9],[.38,.28,3],[.77,.68,5]]){
  ctx.save();ctx.translate(w*x,h*y);ctx.fillStyle='#ac91dc'
  ctx.beginPath();ctx.moveTo(0,-s)
  for(let k=0;k<4;k++){ctx.quadraticCurveTo(s*.06,-s*.06,s,0);ctx.rotate(Math.PI/2)}
  ctx.fill();ctx.restore()
 }
}
new ResizeObserver(wave).observe(canvas)
