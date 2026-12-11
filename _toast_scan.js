const fs = require('fs')
const s = fs.readFileSync('node_modules/nextjs-toast-notify/dist/nextjs-toast-notify.es.min.js', 'utf8')
const marker = 'createElement("div")'
let idx = 0
let n = 0
while ((idx = s.indexOf(marker, idx)) !== -1 && n < 8) {
  console.log('\n====', n, idx, '====\n')
  console.log(s.slice(idx, idx + 700))
  idx += marker.length
  n++
}
