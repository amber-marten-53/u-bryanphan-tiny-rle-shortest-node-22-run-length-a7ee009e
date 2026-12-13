f=require('fs'),d='/input/',p=d+f.readdirSync(d)
f.writeFileSync('/output/'+p.slice(7,-2)+'out',(f.readFileSync(p)+'').replace(/\d+\n/,'').replace(/([A-Z])\1*/g,x=>x.length+x[0]))
