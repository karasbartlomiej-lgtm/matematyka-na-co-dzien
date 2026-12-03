// Display names only; never use score, pet value or rank for sorting or display.
export function playerNames(online,local=[]){
 const names=rows=>Array.isArray(rows)?rows.map(r=>typeof r?.name==='string'?r.name.trim():'').filter(Boolean):[]
 const remote=names(online)
 return (remote.length?remote:names(local)).sort((a,b)=>a.localeCompare(b,'pl',{sensitivity:'base'}))
}
