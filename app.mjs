import {axes,questions} from './questions.mjs'
import {shuffled,score,validAnswer,percentages,rules,heraldry,encode,decode} from './engine.mjs'
import {icon,symbols,flag,standards} from './art.mjs'

const $ = s => document.querySelector(s)
const main = $('main'), modal = $('dialog')
const key = 'warscales-v2'
const total = questions.length
const labels = ['Tout à fait d’accord','Plutôt d’accord','Neutre ou sans avis','Plutôt en désaccord','Pas du tout d’accord']
let state, view, currentResult, notification
function notify(text) {
  $('#status').textContent = text
  clearTimeout(notification)
  notification = setTimeout(()=> $('#status').textContent='',3500)
}
function restore(storageKey=key) {
  try {
    const {order,answers,index} = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(order) && order.length === total && new Set(order).size === total &&
      order.every(n=> Number.isInteger(n) && questions[n]) && Array.isArray(answers) &&
      answers.length === total && Number.isInteger(index) && index >= 0 && index <= total &&
      order.every((id,i)=>validAnswer(answers[id]) || (answers[id] === null && i >= index))) {
      return {order,answers,index}
    }
  } catch { /* Aucun état utilisable. */ }
}
function persist() {
  try { localStorage.setItem(key,JSON.stringify(state)) }
  catch { notify('Stockage indisponible. Garde cet onglet ouvert pour finir le test.') }
}
function route(hash='') {
  if(location.hash !== hash) history.pushState(null,'',location.pathname+location.search+hash)
  render()
}
function render() {
  modal.close()
  const hash = location.hash
  currentResult = decode(hash)
  if (currentResult) results()
  else if(hash === '#test' && state && state.index < total) quiz()
  else {
    if(hash && hash !== '#test') notify('Ce lien de résultat est invalide ou incomplet.')
    home()
  }
  main.focus({preventScroll:true})
  window.scrollTo(0,0)
}
const axisIcon = i => `<span class="axis-icon">${icon(symbols[i],2.9)}</span>`
const button = (action,text,cls='') => `<button data-action="${action}" class="${cls}">${text}</button>`
const heading = text => `<h2 class="heading">${text}</h2>`
function home() {
  view='home'
  document.title='WarScales — Le test politique d’Azeroth'
  const done = state?.index === total
  const started = state?.answers.some(validAnswer)
  const label = done ? 'Voir mon résultat' : started ? 'Reprendre le test' : 'Commencer le test'
  const previous = restore('warscales-v1')
  const archive = previous?.index===total
    ? `<a class="archive" href="${encode(score(previous.answers)).replace('#r2-', '#r1-')}">Voir mon ancien résultat</a>`
    : previous && !state ? '<p class="archive">Les questions ont changé. Commence un nouveau test pour cette édition.</p>' : ''
  main.innerHTML = `<section class="hero">
    <div class="copy">
      <h1>Le test politique <em>d’Azeroth</em></h1>
      <p>Incarne ton personnage et découvre ses valeurs, ses allégeances et son drapeau.</p>
      ${button('start',label+icon('arrow',4),'primary')}
      <div class="meta">${icon('list',4)} ${started && !done ? state.answers.filter(validAnswer).length+' / ' : ''}${total} questions <span>·</span> ${icon('clock',4)} 15 à 20 min</div>
      ${started ? button('restart','Recommencer','link') : ''}
      ${archive}
    </div>
    ${standards()}
  </section>
  <section id="axes">${heading('Les huit axes')}
    <div class="axis-grid">${axes.map(([name,left,right],i)=>button('axis'+i,axisIcon(i)+`<span>${name}<small>${left} · ${right}</small></span>`)).join('')}</div>
  </section>`
}
function fresh() {
  state={order:shuffled(),answers:Array(total).fill(null),index:0}
  persist()
  route('#test')
}
function quiz() {
  view='test'
  const {order,index,answers}=state
  const id = order[index]
  const complete = answers.every(validAnswer)
  document.title = `Question ${index+1} sur ${total} — WarScales`
  main.innerHTML = `<section class="panel quiz">
    <div class="counter">Question ${index+1} <span>sur ${total}</span></div>
    <progress value="${index+1}" max="${total}"></progress>
    <h1 tabindex="-1">${questions[id].text}</h1>
    <div class="answers">${labels.map((text,i)=>`<button data-answer="${2-i}" aria-pressed="${answers[id]===2-i}"><kbd>${i+1}</kbd>${text}</button>`).join('')}</div>
    <div class="controls"><button data-action="previous" ${index ? '' : 'disabled'}>${icon('back',4)} Précédente</button>
    ${button('home','Faire une pause')}</div>
    ${complete ? button('finish','Recalculer mon résultat','small finish') : ''}
  </section>`
  $('.quiz h1').focus({preventScroll:true})
}
function answer(n) {
  state.answers[state.order[state.index++]]=n
  persist()
  if(state.index===total) route(encode(score(state.answers)))
  else quiz()
}
function badge(i) {
  const b=rules[i]
  return `<span class="badge" style="--color:${b.color}">${icon(b.symbol)}${b.name}</span>`
}
function results() {
  view='results'
  document.title='Profil politique — WarScales'
  const {points,badges}=currentResult
  const own=state?.index===total && encode(score(state.answers)) === location.hash
  main.innerHTML = `<section class="panel results">
    <h1>Profil politique</h1>
    ${location.hash.startsWith('#r1-') ? '<p class="note">Première édition du questionnaire</p>' : ''}
    <div class="summary"><div class="flag">${flag(currentResult)}</div>
    <div><h2>${heraldry(currentResult).motto}</h2>
    <div class="badges">${badges.map(i=>button('badge'+i,badge(i))).join('') || '<p>Aucune affinité marquée</p>'}</div>
    <div class="tools">${button('share',icon('link',4)+' Copier le lien')}${button('export',icon('download',4)+' Image PNG')}${button('flag','Drapeau SVG')}</div></div></div>
    ${heading('Les huit axes')}
    <p class="note">La zone grise représente la part de neutralité. Sélectionne un axe pour le comprendre.</p>
    <div class="bars">${points.map((pair,i)=>{
      const [l,n,r]=percentages(pair)
      return button('axis'+i,`<span>${axes[i][1]} <strong>${l} %</strong></span><span><strong>${r} %</strong> ${axes[i][2]}</span>
      <span class="track" aria-label="Neutralité ${n} %"><i style="width:${l}%"></i><i style="width:${r}%"></i></span>`,'bar')
    }).join('')}</div>
    <div class="controls">${own ? button('revise','Modifier mes réponses') : button('home','Accueil')}${button(own?'restart':'home',own?'Refaire le test':'Passer le test','small')}</div>
  </section>`
}
function show(title,html) {
  modal.innerHTML=`${button('close',icon('close',4)+'<span class="sr">Fermer</span>','close')}<h2 id="modal-title">${title}</h2>${html}`
  if(!modal.open) modal.showModal()
  modal.scrollTop=0
  $('.close').focus()
}
function explain(i) {
  const [name,left,right,desc,a,b]=axes[i]
  show(name,`${axisIcon(i)}<p class="intro">${desc}</p><h3>${left}</h3><p>${a}</p><h3>${right}</h3><p>${b}</p>
    <div class="controls">${button('axis'+((i+7)%8),icon('back')+' Axe précédent')}${button('axis'+((i+1)%8),'Axe suivant '+icon('arrow'))}</div>`)
}
function about() {
  show('À propos',`<p>WarScales adapte le principe de <a href="https://github.com/Conobi/politiscales">PolitiScales</a> au jeu de rôle dans l’univers de Warcraft. Les affirmations expriment des opinions parfois très hostiles. Elles ne constituent ni un récit officiel ni un jugement sur le joueur.</p>
  <h3>Comment répondre ?</h3><p>Adopte le point de vue de ton personnage. Le test alterne 96 questions générales et 24 cas propres à Warcraft, dont huit sur les allégeances. Tu peux choisir « Neutre ou sans avis » si un événement lui est inconnu. Au clavier, utilise les touches 1 à 5 dans l’ordre des réponses et la flèche gauche pour revenir.</p>
  <h3>Comment lire les scores ?</h3><p>Chaque axe comprend 14 questions de même poids, sept dans chaque sens. Une réponse tranchée donne deux points au pôle choisi. Une réponse modérée lui donne un point et laisse l’autre au centre. Une réponse neutre laisse les deux au centre.</p>
  <p>Huit autres questions mesurent les allégeances. Les badges dépendent de plusieurs réponses concordantes. Le premier badge détermine l’emblème principal. En son absence, l’axe le plus marqué prend le relais. Les convictions les plus nettes forment la devise.</p>
  <h3>Confidentialité</h3><p>Ta progression est enregistrée dans ce navigateur. Un lien partagé contient les scores et les badges, sans les réponses individuelles. Aucun compte ni outil de suivi.</p>
  ${(state || restore('warscales-v1'))?button('erase','Effacer ma sauvegarde','small'):''}
  <p class="note">Projet de fans indépendant de Blizzard Entertainment. Warcraft et World of Warcraft sont des marques de Blizzard Entertainment.</p>`)
}
function download(blob,name) {
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download='WarScales-'+name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function share() {
  try { await navigator.clipboard.writeText(location.href);notify('Lien du profil copié !') }
  catch {
    show('Partager le profil','<p>Copie ce lien pour partager tes résultats.</p><input readonly aria-label="Lien du profil">')
    $('dialog input').value=location.href
    $('dialog input').select()
  }
}
function previous() {
  if(state.index>0){ state.index--; persist(); quiz() }
}
const actions = {
  home:()=>route(),close:()=>modal.close(),about,previous,share,
  start:()=> !state ? fresh() : route(state.index === total ? encode(score(state.answers)) : '#test'),
  restart:()=>show('Recommencer ?',`<p>La nouvelle partie remplacera ta sauvegarde actuelle.</p><div class="controls">${button('close','Annuler')}${button('fresh','Recommencer','small')}</div>`),
  fresh,finish:()=>{state.index=total;persist();route(encode(score(state.answers)))},revise:()=>{state.index=0;persist();route('#test')},
  erase:()=>show('Effacer la sauvegarde ?',`<p>Toutes les réponses enregistrées par WarScales dans ce navigateur seront supprimées.</p><div class="controls">${button('close','Annuler')}${button('confirmErase','Effacer','small')}</div>`),
  confirmErase:()=>{try{localStorage.removeItem(key);localStorage.removeItem("warscales-v1")}catch{} state=null;route()},
  axes:()=>show('Les huit axes',axes.map(([name,a,b],i)=>button('axis'+i,`<strong>${name}</strong> ${a} / ${b}`,'entry')).join('')),
  badges:()=>show('Les badges',rules.map(({description},i)=>`<article>${badge(i)}<p>${description}</p></article>`).join('')),
  flag:()=>download(new Blob([flag(currentResult)],{type:'image/svg+xml'}),'drapeau.svg'),
  export:async()=>{try{
    const {poster}=await import('./poster.mjs')
    download(await poster(currentResult),'profil.png')
  }catch{notify('Impossible de créer l’image. Essaie de télécharger le drapeau.')}}
}
document.addEventListener('click',event=>{
  const btn=event.target.closest('button')
  if(!btn || btn.disabled) return
  const {action,answer:value}=btn.dataset
  if(value!==undefined) return answer(Number(value))
  if(action.startsWith('axis')) return explain(+action.slice(4))
  if(/^badge\d+$/.test(action)){
    const i=+action.slice(5)
    return show('Affinité',badge(i)+'<p>'+rules[i].description+'</p>')
  }
  actions[action]()
})
document.addEventListener('keydown',e=>{
  if(view!=='test' || e.repeat || e.altKey || e.ctrlKey || e.metaKey || modal.open) return
  if (/^[1-5]$/.test(e.key)) answer(3-Number(e.key))
  if(e.key==='ArrowLeft') previous()
})
modal.addEventListener('click', e=>{
  if(e.target!==modal) return
  const box=modal.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom) modal.close()
})
window.addEventListener('hashchange',render)
state=restore()
render()
