const kinds=['quota','occurrence','aggregate']
function compare(c){
 const rows=[],totals=[0,0,0,0]
 let prior=0
 for(const x of c.losses){
  const cumulative=Math.max(0,Math.min(c.cap,totals[0]+x-c.threshold))
  const row=[x,x*(c.share/100),Math.max(0,Math.min(x-c.attachment,c.limit)),cumulative-prior]
  prior=cumulative
  row.forEach((v,i)=>totals[i]+=v)
  rows.push(row)
 }
 return {rows,totals,retained:totals.slice(1).map(v=>totals[0]-v)}
}
const demo=()=>({...DATA,losses:DATA.losses.join(' ')})
let entry=demo(),dirty=false
function render(){
 const field=(id,k,min=0,max=1e9)=>`<label>${L(k)}${id==='share'?' %':''}<input id="${id}" required type=number min="${min}" max="${max}" step=any value="${E(entry[id])}"></label>`
 $main.innerHTML=head()+`<div class="layout"><div class="stack" id="result" aria-live="polite"></div>
 <aside><form><label>${L('events')}<textarea id="losses" dir="ltr" rows="3" maxlength="24000" required>${E(entry.losses)}</textarea></label>
 ${field('share','quota',0,100)}
 <h3>${L('occurrence')}</h3><div class="fields">${field('attachment','attach')}${field('limit','limit',.01)}</div>
 <h3>${L('aggregate')}</h3><div class="fields">${field('threshold','attach')}${field('cap','limit',.01)}</div>
 <div class="actions">${btn('compute',L('compare'),'primary')}<button type="button" id="demo">${L('demo')}</button></div></form></aside></div>`
 const clear=()=>$('#result').innerHTML='<article>→ '+L('compare')+'</article>'
 $('form').oninput=()=>{for(const k of Object.keys(entry))entry[k]=$('#'+k).value;dirty=true;clear()}
 $('form').onsubmit=e=>{e.preventDefault();if(show())count()}
 $('#demo').onclick=()=>{entry=demo();dirty=false;render()}
 if(!dirty)show();else clear()
}
function show(){
 const chunks=entry.losses.trim().split(/\s+/)
 if(chunks.length>1000||chunks.some(s=>! /^(?:\d+\.?\d*|\.\d+)$/.test(s)||Number(s)>1e9)){toast(L('bad'));return false}
 const c={losses:chunks.map(Number)}
 for(const k of Object.keys(entry))if(k!=='losses')c[k]=Number(entry[k])
 const {rows,totals,retained}=compare(c),gross=totals[0],fmt=n=>n.toLocaleString(lang,{maximumFractionDigits:2})
 $('#result').innerHTML=`<article><div class="row"><div><small>${L('gross')}</small><div class="big">${fmt(gross)}</div></div>${btn('export',L('export')+' CSV')}</div><hr>
 ${kinds.map((k,i)=>{
  const ceded=totals[i+1],pct=gross?100*ceded/gross:0
  return `<div class="row"><strong>${L(k)}</strong><span>${fmt(pct)} %</span></div><div class="rail"><div style="width:${pct}%"></div></div>
  <div class="row"><small>■ ${L('ceded')}　${fmt(ceded)}</small><small>□ ${L('net')}　${fmt(retained[i])}</small></div>${i<2?'<hr>':''}`
 }).join('')}</article>
 <article><h2>${L('ceded')} · ${rows.length}</h2><div class="scroll"><table><thead><tr><th>#</th>${['gross',...kinds].map(k=>'<th>'+L(k)+'</th>').join('')}</tr></thead><tbody>${rows.map((row,i)=>`<tr><td>${i+1}</td>${row.map(v=>'<td>'+fmt(v)+'</td>').join('')}</tr>`).join('')}</tbody></table></div></article>`
 $('#export').onclick=()=>download('comparison.csv',['event,gross,quota,occurrence,aggregate',...rows.map((a,i)=>[i+1,...a].join(','))].join('\r\n'),'text/csv')
 dirty=false;return true
}
