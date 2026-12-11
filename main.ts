import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'fs'
mkdirSync('/output',{recursive:1})//run-length
for(const f of readdirSync('/input'))if(f.endsWith('.in')){
const[,...s]=readFileSync('/input/'+f,'utf8').trim().split('\n')
writeFileSync('/output/'+f.slice(0,-3)+'.out',s.map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n')}
