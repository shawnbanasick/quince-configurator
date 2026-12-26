/** Allocate deterministic labels without modifying stored identifiers. */
export function makeUniqueDisplayNames(values: readonly (string|null|undefined)[], fallback=(index:number)=>`Participant ${index+1}`): string[] {
  const bases=values.map((v,i)=> typeof v==="string"&&v.trim()?v.trim():fallback(i));
  const key=(v:string)=>v.trim().toLowerCase();
  const reserved=new Set(bases.map(key)); const used=new Set<string>(); const next=new Map<string,number>();
  return bases.map(base=>{
    const k=key(base); let name=base;
    if(used.has(k)){
      let suffix=next.get(k)??2;
      do { name=`${base}_${suffix++}`; } while(reserved.has(key(name))||used.has(key(name)));
      next.set(k,suffix);
    }
    used.add(key(name)); return name;
  });
}
