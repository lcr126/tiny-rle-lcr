const F=require('fs'),i=F.readdirSync('/input')[0]
F.mkdirSync('/output',{recursive:true})
F.writeFileSync('/output/'+i.slice(0,-2)+'out',F.readFileSync('/input/'+i,'utf8').replace(/^\d+\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
