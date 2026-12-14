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
  const [banner] = await Promise.all([
    image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(flag(result))),
    document.fonts.load('700 50px Cinzel')
  ])
  const {badges,points} = result
  const rows = Math.max(1,Math.ceil(badges.length / 3))
  const canvas = document.createElement('canvas')
  canvas.width=1200
  canvas.height=1440+rows*50
  const c=canvas.getContext('2d')
  const accent='#8d3039', ink='#202938', blue='#29557b', red='#933d39'
  const text=(str,x,y,font,color=ink,align='center',max=1090)=>{
    c.font=font
    c.fillStyle=color
    c.textAlign=align
    c.fillText(str,x,y,max)
  }
  c.fillStyle='#f9f8f4'
  c.fillRect(0,0,1200,canvas.height)
  text('WarScales',600,104,'700 60px Cinzel',ink)
  c.drawImage(banner,390,155,420,280)
  text(heraldry(result).motto,600,506,'700 42px Cinzel',accent)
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
    c.fillStyle='#dededb'
    c.fillRect(80,y+18,1040,20)
    c.fillStyle='#477296'
    c.fillRect(80,y+18,10.4*l,20)
    c.fillStyle='#aa5146'
    c.fillRect(1120-10.4*r,y+18,10.4*r,20)
  })
  text('En gris, la part de neutralité   ·   elrapt.github.io/WarScales',600,canvas.height-57,'25px system-ui','#58616b')
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob ? resolve(blob) : reject(Error('PNG indisponible'))))
}
