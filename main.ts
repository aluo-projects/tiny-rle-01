import f from'fs'
let p='/input/',[i]=f.readdirSync(p);f.writeFileSync(`/output/${i.slice(0,-2)}out`,`${f.readFileSync(p+i)}`.match(/[A-Z]+/g).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join`\n`)