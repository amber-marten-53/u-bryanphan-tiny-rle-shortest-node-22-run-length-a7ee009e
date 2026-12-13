f=require('fs'),d='/input/',p=d+f.readdirSync(d)
f.writeFileSync(p.replace(/in/g,'out'),(f.readFileSync(p)+'').replace(/([A-Z])\1*|\d+\n/g,(m,c)=>c?m.length+c:''))
