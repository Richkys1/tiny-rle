g=require('fs'),i=g.readdirSync('/input')[0],
g.writeFileSync('/output/'+i.slice(0,-2)+'out',
(g.readFileSync('/input/'+i)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
