// Optional build step after updating in-game captures. The site uses the checked-in WebPs.
const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')
const art = path.resolve(__dirname,'../assets/art')
async function build(){
  const target=path.join(art,'preview')
  fs.mkdirSync(target,{recursive:true})
  for(const name of fs.readdirSync(art).filter(file=>file.endsWith('.webp'))){
    await sharp(path.join(art,name)).resize({width:896,withoutEnlargement:true})
      .webp({quality:76,effort:5}).toFile(path.join(target,name))
  }
}
build().catch(error=>{console.error(error);process.exitCode=1})
