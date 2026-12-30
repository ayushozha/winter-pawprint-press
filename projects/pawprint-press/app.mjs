import * as model from './engine.mjs'
const $=q=>document.querySelector(q)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function download(data){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.download='pawprint-press.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const seed=[[4,120,13],[8,120,9],[16,120,2]]
let data,svg
function setup(rows){
 $('#rows').innerHTML=rows.map((r,i)=>'<div class="grid">'+r.map((v,j)=>'<input type="number" id="x'+i+j+'" aria-label="'+['Amount','Views','Gifts'][j]+' '+(i+1)+'" min="0" value="'+v+'">').join('')+'<b></b></div>').join('')
 draw()
}
function read(){return seed.map((r,i)=>r.map((_,j)=>$('#x'+i+j).valueAsNumber))}
function draw(){
 const rows=read()
 const name=$('#pet').value.trim()||'a pet'
 const address=$('#link').value.trim()
 try{
  const {gross,index}=model.analyze(rows),amount=rows[index][0]
  const color=['#ffd879','#ffa183','#c7b3f8'][index]
  document.querySelectorAll('#rows .grid').forEach((r,i)=>{r.querySelector('b').textContent='$'+gross[i].toFixed(2);r.classList.toggle('best',i===index)})
  $('#tip').textContent='Try $'+amount+' per gift. This model estimates $'+gross[index].toFixed(2)+' per 100 views before costs.'
  svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 570" role="img" aria-label="Cat shelter appeal"><rect width="500" height="570" fill="'+color+'"/><g fill="#2a221a" font-family="Georgia" text-anchor="middle"><text x="250" y="82" font-size="'+(name.length>8?36:51)+'">For '+esc(name)+'</text><circle cx="250" cy="249" r="139" fill="#fff5d9"/><path d="M132 261 L139 133 Q145 118 205 170 Q250 154 295 170 Q361 118 361 133 L368 261 Q368 350 250 356 Q132 350 132 261"/><g fill="'+color+'"><ellipse cx="202" cy="239" rx="25" ry="29"/><ellipse cx="298" cy="239" rx="25" ry="29"/></g><ellipse cx="206" cy="237" rx="9" ry="22"/><ellipse cx="302" cy="237" rx="9" ry="22"/><path d="M238 266 H262 L250 280Z" fill="#ffb7ac"/><g fill="none" stroke="#fff5d9" stroke-width="4"><path d="M250 280 q-14 24 -27 4 M250 280 q14 24 27 4 M165 274l-60 -8 M165 284l-58 14 M335 274l60 -8 M335 284l58 14"/></g><text x="250" y="459" font-size="46">Give $'+amount+' today</text><text x="250" y="511" font-size="19" font-family="monospace">'+esc(address)+'</text></g></svg>'
  $('#poster').innerHTML=svg
  data={name,address,rows,gross,selected:amount}
  $('#download').disabled=$('#save').disabled=$('#next').disabled=false
 }catch(e){
  $('#tip').textContent=e.message;$('#poster').textContent='Check your experiment counts.'
  document.querySelectorAll('#rows b').forEach(b=>b.textContent='—')
  $('#download').disabled=$('#save').disabled=$('#next').disabled=true
 }
}
document.oninput=draw
$('#next').onclick=()=>setup(read().map(([a,n,d],i)=>[a,n+100,d+[10,4,13][i]]))
$('#reset').onclick=()=>{$('#pet').value='Nori';$('#link').value='example.org/help-nori';setup(seed)}
$('#download').onclick=()=>download(data)
$('#save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download='appeal.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
setup(seed)
