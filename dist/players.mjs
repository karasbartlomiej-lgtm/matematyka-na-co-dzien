// Display names only; never use score, pet value or rank for sorting or display.
export function playerNames(online,local=[]){
 const names=rows=>Array.isArray(rows)?rows.map(r=>typeof r?.name==='string'?r.name.trim():'').filter(Boolean):[]
 const remote=names(online)
 return (remote.length?remote:names(local)).sort((a,b)=>a.localeCompare(b,'pl',{sensitivity:'base'}))
}

export function playerRows(online,local=[],unlocked){
 const clean=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0?n:null
 const remote=(Array.isArray(online)?online:[]).filter(r=>typeof r?.name==='string'&&r.name.trim()).map((r,i)=>({key:'remote:'+i+':'+r.name,name:r.name.trim(),count:clean(r.count),value:clean(r.value)}))
 const own=local.find(p=>p.id===unlocked)
 const localRows=local.filter(p=>typeof p?.name==='string'&&p.name.trim()).map(p=>({key:'local:'+p.id,name:p.name.trim(),own:p.id===unlocked,local:p.id}))
 // Server has no public profile ID; never infer identity from a duplicate name.
 const visible=remote.length?[...remote,...localRows.filter(p=>p.own||!remote.some(r=>r.name===p.name))]:localRows
 return visible.sort((a,b)=>a.name.localeCompare(b.name,'pl',{sensitivity:'base'})||Number(!!b.own)-Number(!!a.own))
}
