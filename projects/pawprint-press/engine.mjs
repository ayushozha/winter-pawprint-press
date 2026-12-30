export function analyze(rows){
 if(!rows.length||new Set(rows.map(r=>r[0])).size!==rows.length)throw Error('Choose different gift sizes.')
 const gross=rows.map(([amount,n,d])=>{
  if(![amount,n,d].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=10000000)||amount<1||amount>999||d>n)throw Error('Use whole numbers. Gifts cannot exceed views. Choose amounts from $1 to $999.')
  return 100*amount*(d+1)/(n+20)
 })
 return {gross,index:gross.indexOf(Math.max(...gross))}
}
