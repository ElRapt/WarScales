import {axes} from './questions.mjs'
import {rules,percentages,heraldry} from './engine.mjs'
import {flag} from './art.mjs'

async function image(src) {
  const img = new Image()
  img.src = src
  await img.decode()
  return img
}

export async function poster(result) {
  const [background,banner] = await Promise.all([
    image('assets/azeroth.webp'),image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(flag(result))),
    document.fonts.load('700 50px Cinzel')
  ])
  const {badges,points} = result
  const rows = Math.max(1,Math.ceil(badges.length / 3))
  const canvas = document.createElement('canvas')
  canvas.width=1200
  canvas.height=1440+rows*50
  const c=canvas.getContext('2d')
  const gold='#efca8a', white='#f4eddd', blue='#a7cfff', red='#ffa498'
  const text=(str,x,y,font,color=white,align='center',max=1090)=>{
    c.font=font
    c.fillStyle=color
    c.textAlign=align
    c.fillText(str,x,y,max)
  }
  c.fillStyle='#0b1423'
  c.fillRect(0,0,1200,canvas.height)
  c.drawImage(background,0,0,1200,480)
  const fade=c.createLinearGradient(0,260,0,480)
  fade.addColorStop(0,'#0b142300')
  fade.addColorStop(1,'#0b1423')
  c.fillStyle=fade
  c.fillRect(0,260,1200,220)
  text('WarScales',600,113,'800 80px Cinzel',gold)
  c.drawImage(banner,390,155,420,280)
  text(heraldry(result).motto,600,506,'700 42px Cinzel',gold)
  for(let i=0; i<rows;i++){
    text(badges.slice(i*3,i*3+3).map(b=>rules[b].name).join('   ◆   ') || 'Aucune affinité marquée',
      600,565+i*50,'600 30px system-ui')
  }
  points.forEach((pair,i)=>{
    const y=610+rows*50+i*94
    const [l,,r]=percentages(pair)
    const font='600 29px system-ui'
    text(axes[i][1]+'   '+l+' %',80,y,font,blue,'left',505)
    text(r+' %   '+axes[i][2],1120,y,font,red,'right',505)
    c.fillStyle='#3e4a5d'
    c.fillRect(80,y+18,1040,20)
    c.fillStyle='#518dd5'
    c.fillRect(80,y+18,10.4*l,20)
    c.fillStyle='#ca6456'
    c.fillRect(1120-10.4*r,y+18,10.4*r,20)
  })
  text('En gris, la part de neutralité   ·   elrapt.github.io/WarScales',600,canvas.height-57,'25px system-ui','#bfd1e2')
  c.strokeStyle=gold
  c.lineWidth=2
  c.strokeRect(22,22,1156,canvas.height-44)
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob ? resolve(blob) : reject(Error('PNG indisponible'))))
}
