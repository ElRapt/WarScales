import {axes, questions} from './questions.mjs'

// Les réponses vont de -2 à +2. Les points non attribués restent au centre.
export function score(answers) {
  if (!Array.isArray(answers) || answers.length !== questions.length ||
    questions.some(q => !validAnswer(answers[q.id]))) throw Error('Réponses incomplètes')
  const points = axes.map(() => [0, 0])
  for (const {id, axis, sign} of questions) {
    if (axis >= axes.length) continue
    const n = sign * answers[id]
    points[axis][Number(n > 0)] += Math.abs(n)
  }
  const badges = rules.flatMap(({test}, i) => test(answers, points) ? [i] : [])
  return {points, badges}
}

export const validAnswer = n => Number.isInteger(n) && Math.abs(n) <= 2
export const delta = ([l,r]) => r - l
export function percentages([l,r]) {
  const left = Math.round(l * 100 / 28), right = Math.round(r * 100 / 28)
  return [left, 100 - left - right, right]
}

function allegiance(a, start) {
  return a[start] - a[start+2] + a[start+4] - a[start+6]
}

// Les signes des indices indiquent le sens requis. Le premier critère est obligatoire.
// Un rejet de la faction adverse ne suffit jamais à obtenir une allégeance.
function affinity(a, ...ids) {
  const matches = ids.map(i => Math.sign(i) * a[Math.abs(i)])
  return matches[0] > 0 && matches.filter(v => v > 0).length >= 3 &&
    matches.reduce((n, v) => n + v, 0) >= 5
}
const faction = (a, i, j) => allegiance(a,i) >= 4 &&
  allegiance(a,i) - allegiance(a,j) >= 3 && a[i] + a[i+4] > 0

export const rules = [
  ['Écarlate','scarlet','#981824','Tu défends la primauté de la Lumière et l’exclusion des morts-vivants de la vie publique.',
    a => affinity(a,33,5,43,-42) && a[5] > 0 && a[42] <= 0],
  ['Pro-Alliance','lion','#17498e','Tu fais davantage confiance à l’Alliance et tu es prêt à combattre sous sa bannière.',
    a => faction(a,112,113)],
  ['Pro-Horde','horde','#96251c','Tu vois dans la Horde un foyer politique qui mérite ton engagement.',
    a => faction(a,113,112)],
  ['Lordaeronnais','lord','#25477c','Tu veux restaurer la lignée Menethil et préserver l’héritage du royaume humain.',
    a => affinity(a,29,43,33,-106)],
  ['Cartel gobelin','gear','#38602f','Tu défends la propriété privée et la liberté de conclure des contrats risqués.',
    (a,p) => affinity(a,71,65,59,-74) && delta(p[4]) >= 4 && delta(p[5]) >= 4],
  ['Cercle cénarien','leaf','#216050','Tu accordes aux druides un droit de regard sur les chantiers et protèges les terres sauvages.',
    (a,p) => affinity(a,88,84,86,-95) && delta(p[6]) <= -8],
  ['Réprouvé','skull','#553a75','Tu défends le droit des morts-vivants à retrouver une patrie, une famille et une voix politique.',
    a => affinity(a,42,-5,-43,32) && a[5] <= 0],
  ['Confrérie défias','mask','#802f37','Tu soutiens la révolte des travailleurs et la redistribution des terres.',
    (a,p) => affinity(a,98,58,60,-105) && delta(p[4]) <= -4 && delta(p[7]) <= -4],
  ['Kirin Tor','eye','#543986','Tu veux une magie ouverte aux deux factions, enseignée et encadrée par des institutions communes.',
    a => affinity(a,44,78,107,-47)],
  ['Aube d’argent','sun','#48617c','Tu privilégies l’entraide entre factions et la rédemption de ceux qui ont servi les forces du mal.',
    (a,p) => affinity(a,8,18,46,-1) && delta(p[1]) <= -4 && delta(p[3]) <= -4]
].map(([name,symbol,color,description,test]) => ({name,symbol,color,description,test}))

export function shuffled(random = Math.random) {
  const shuffle = list => {
    for(let i = list.length-1; i > 0; i--) {
      const j = Math.floor(random()*(i+1))
      ;[list[i],list[j]] = [list[j],list[i]]
    }
    return list
  }
  // Chaque série de cinq contient quatre principes généraux et un cas d’Azeroth.
  // Les deux énoncés d’une paire d’allégeances sont séparés de douze séries.
  const general = shuffle(questions.filter(q => !q.lore))
  const lore = shuffle(questions.filter(q => q.lore && q.axis < axes.length))
  const pairs = shuffle([112,114,116,118]).map(id => shuffle([id,id+1]))
  const order = []
  for (let block=0; block<24; block++) {
    const example = block%3 === 1
      ? questions[pairs[Math.floor(block/3)%4][Math.floor(block/12)]]
      : lore.pop()
    const slot = block === 0 ? 4 : 2 + Math.floor(random()*2)
    for (let i=0; i<5; i++) {
      if (i===slot) {
        order.push(example.id)
        continue
      }
      const last = questions[order.at(-1)]?.axis
      const next = i===slot-1 ? example.axis : -1
      const j = general.findIndex(q => q.axis!==last && q.axis!==next)
      // Si les dernières cartes sont du même axe, échanger avec une carte antérieure.
      if(j<0) {
        const card=general.pop()
        const k=order.findIndex((id,n) => {
          const q=questions[id]
          return !q.lore && q.axis!==last && q.axis!==next &&
            questions[order[n-1]]?.axis!==card.axis &&
            questions[order[n+1]]?.axis!==card.axis && n<order.length-1
        })
        order.push(order[k])
        order[k]=card.id
      } else order.push(general.splice(j,1)[0].id)
    }
  }
  return order
}

// Le fragment partagé ne contient ni nom, ni réponse individuelle.
export function encode({points,badges}) {
  const bits = badges.reduce((m,b) => m | 1 << b, 0)
  return '#r2-' + points.flat().map(n => n.toString(32)).join('') + bits.toString(32).padStart(2,'0')
}
export function decode(hash) {
  if (!/^#r[12]-[0-9a-v]{18}$/.test(hash)) return null
  const digits = [...hash.slice(4,20)].map(c => parseInt(c,32))
  const points = axes.map((_,i) => digits.slice(2*i,2*i+2))
  const bits = parseInt(hash.slice(-2),32)
  if (points.some(([l,r]) => l+r>28) || (bits & 6) === 6) return null
  return {points, badges:rules.flatMap((_,i) => bits & 1 << i ? [i] : [])}
}

const colors = [
  ['#225682','#763c68'], ['#347474','#893731'], ['#613989','#7c4922'], ['#1e6070','#27427e'],
  ['#8c323a','#896423'], ['#3d4d8c','#816126'], ['#226040','#773e22'], ['#9c2735','#345179']
]
const values = [
  ['Éducation','Héritage'], ['Rédemption','Châtiment'], ['Progrès','Tradition'], ['Unité','Patrie'],
  ['Partage','Propriété'], ['Protection','Liberté'], ['Nature','Industrie'], ['Révolte','Réforme']
]
export function heraldry({points,badges}) {
  const rank = points.map((p,i) => ({i, side:Number(delta(p)>0), strength:Math.abs(delta(p))}))
    .filter(x => x.strength >= 4).sort((a,b) => b.strength-a.strength)
  const [first,second] = rank
  const primary = rules[badges[0]]
  const hue = x => colors[x.i][x.side]
  const symbol = primary?.symbol || (first ? ['face','scales','book','globe','coins','bag','leaf','crown'][first.i] : 'scales')
  const field = primary?.color || (first ? hue(first) : '#344863')
  const trim = (primary && first ? hue(first) : second ? hue(second) : '#172034')
  const motto = rank.slice(0,3).map(x => values[x.i][x.side]).join(' · ') || 'Équilibre'
  const pattern = rank.reduce((n,x) => n + (x.i+1)*(x.side+1) + x.strength, 0) % 5
  return {symbol,field,trim:trim === field ? '#172034' : trim,pattern,motto}
}
