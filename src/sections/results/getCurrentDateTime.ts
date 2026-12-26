export function getCurrentDateTime(now=new Date()):string{
  const two=(v:number)=>String(v).padStart(2,"0");
  return `${now.getFullYear()}-${two(now.getMonth()+1)}-${two(now.getDate())} @ ${two(now.getHours())}:${two(now.getMinutes())}:${two(now.getSeconds())}`;
}
