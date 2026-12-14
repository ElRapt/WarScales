import {heraldry} from './engine.mjs'

// Motifs dessinés dans un carré de 64 unités, partagés entre les insignes et les drapeaux.
export const symbols = ['face','scales','book','globe','coins','bag','leaf','crown']
const line = {
  scales:'M32 5l4 6-4 5-4-5zM32 16v34m-11 5h22m-27 4h32M25 54l7-7 7 7M7 21q6 0 11-3t11 1l3 2 3-2q6-4 11-1t11 3M13 21L3 41q10 12 20 0L13 21m38 0L41 41q10 12 20 0L51 21M3 41h20m18 0h20',
  face:'M37 57l-4-10M18 55l5-11C15 39 9 32 11 22 15 1 43 2 48 20l-1 6 6 9-6 2-1 9q-1 3-12 1M18 27l5-7 6 3 2 8-7 5-6-9zM22 18l3-6M35 21l8-2m-5 9h6m-2 14h4M8 58h44',
  book:'M32 18Q19 8 7 12v37q12-3 25 6 13-9 25-6V12q-12-4-25 6v37M2 19v36q17-3 30 3 13-6 30-3V19M13 22l13 4m-13 4 13 4m-13 4 13 4m12-16 13-4m-13 12 13-4m-13 12 13-4',
  globe:'M56 23A25 25 0 1 1 41 8M32 7C15 20 15 44 32 57 43 49 45 39 44 29M32 7v50M7 32h50M11 46q20-9 42 0M11 18q11 6 24 4M50 3l3 9 9 3-9 3-3 9-3-9-9-3 9-3z',
  coins:'M4 23q0-9 32-5 10 5 0 9Q4 32 4 23v24q0 7 23 5M4 31q0 6 21 5M4 39q0 6 19 5M41 23v4M15 17V9c0-6 39-6 39 0s-39 6-39 0m39 0v16m0-8q0 3-12 4M60 43a16 16 0 1 1-32 0 16 16 0 1 1 32 0M44 33l7 10-7 10-7-10z',
  bag:'M25 18L17 6l10 3 5-5 5 5 10-3-8 12H25zm-2 5h18M24 23C18 27 5 39 9 50s42 11 46 0-9-23-15-27M32 29v23m7-18c-2-4-14-4-14 2 0 7 14 2 14 9 0 6-12 6-14 2m16-25q11-7 15 4l-9-2 8 8',
  leaf:'M12 48C-2 12 38 20 55 5 57 30 55 57 17 53M5 60L45 22M21 44l1-15m7 7 1-11M21 44l18-1m-10-7 15-1',
  crown:'M7 20l9 28h32l9-28-14 11L32 10 21 31 7 20zM16 53h32m-29 5h26M32 27l5 8-5 7-5-7zM29 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M3 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0m52 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  medal:'M8 6h16l8 13 8-13h16L43 27m-22 0L8 6m42 34a18 18 0 1 1-36 0 18 18 0 1 1 36 0M32 29l3 7 8 1-6 6 2 7-7-4-7 4 2-7-6-6 8-1z',
  clock:'M57 32a25 25 0 1 1-50 0 25 25 0 1 1 50 0M32 16v17l11 6',
  list:'M25 14h33M25 32h33M25 50h33M5 13l4 4 8-9M5 31l4 4 8-9M5 49l4 4 8-9',
  arrow:'M6 32h50L37 13m19 19L37 51',back:'M58 32H8l19 19M8 32l19-19',
  close:'M12 12l40 40M12 52l40-40',
  link:'M25 18l6-6a14 14 0 0 1 21 21l-8 8m-24-18-8 8a14 14 0 0 0 21 21l6-6M22 42l20-20',
  download:'M32 5v38L17 28m15 15 15-15M8 42v14h48V42',
  info:'M57 32a25 25 0 1 1-50 0 25 25 0 1 1 50 0M27 29h5v16m-6 0h12m-7-26h2'
}
const solid = {
  lord:'M32 1l8 11-5 4v30l10-4 6-10 2 16-21 13-20-12 8-13 2 7 6 3V16l-5-4zM23 13Q4 25 17 38L9 43Q-6 18 23 13M40 13Q53 19 50 31l9 6q6-21-19-24',
  scarlet:'M32 1C39 17 21 21 34 31 34 20 48 18 47 7 65 34 42 34 46 45L57 34Q57 54 36 62L36 42h7v-6h-7v-6h-7v6h-8v6h8v20Q2 54 8 28l10 11C10 22 30 18 32 1',
  horde:'M32 1L44 14 59 6 53 24 61 39 50 34 43 49 32 63 21 49 14 34 3 39 11 24 5 6 20 14zM32 13L20 27 26 41 32 50 38 41 44 27zM32 23L38 30 32 40 26 30z',
  lion:'M32 2L22 11 8 8 12 20 2 28 11 35 6 47 20 43 19 54 32 63 45 54 44 43 58 47 53 35 62 28 52 20 56 8 42 11zM32 12L27 17 15 15 20 22 15 27 21 39 25 31 23 26 29 28 30 36 24 42 28 49 32 46 36 49 40 42 34 36 35 28 41 26 39 31 43 39 49 27 44 22 49 15 37 17zM32 38l4 3-4 3-4-3z',
  gear:'M26 2h12l2 9 5 2 8-5 7 10-7 7 1 3 9 2v10l-10 1-3 6 4 7-9 6-7-7-5 1-3 9-10-2 1-10-5-3-7 4-6-10 7-6-1-5-8-4 4-10 8 2 5-5-2-8 9-3zM49 32a17 17 0 1 0-34 0 17 17 0 1 0 34 0M32 18l10 14-10 14-10-14z',
  skull:'M13 41C-21-8 85-8 51 41L44 43 41 57 36 59V46h-2v15h-5V46h-2v13l-5-2-3-14zM13 23Q12 43 27 30zM51 23Q52 43 37 30zM32 32l-4 9h8z',
  mask:'M2 11Q16 10 32 18 48 10 62 11L54 40 32 61 10 40zM10 19l17 8-11 3zM54 19l-17 8 11 3zM19 38l13 11 13-11-13 6z',
  eye:'M32 1l5 16 21-9-9 15 14 9-15 10 9 14-20-8-5 15-5-15-20 8 9-14-15-10 14-9-9-15 21 9zM10 32q22-23 44 0-22 23-44 0M40 32a8 8 0 1 0-16 0 8 8 0 1 0 16 0',
  sun:'M32 0l5 17 14-9-5 15 18 1-14 10 12 12-17-2 3 16-12-11-4 15-4-15-12 11 3-16-17 2 12-12L0 24l18-1-5-15 14 9zM44 32a12 12 0 1 0-24 0 12 12 0 1 0 24 0M32 22l6 10-6 10-6-10z'
}
export function glyph(name, width=2.7){
  return solid[name] ? `<path fill="currentColor" fill-rule="evenodd" d="${solid[name]}"/>` :
    `<path stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none" d="${line[name]}"/>`
}
export const icon = (name,w=3) => `<svg aria-hidden="true" viewBox="0 0 64 64">${glyph(name,w)}</svg>`
export function flag(result) {
  const {symbol,field,trim,pattern} = heraldry(result)
  const paths = ['M0 0h600L300 200zM0 400h600L300 200z','M0 0h180v400H0zM420 0h180v400H420z',
    'M0 0h600v400z','M0 0l300 200L0 400zM600 0L300 200l300 200z','M0 125h600v150H0z']
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400" role="img" aria-label="Drapeau du personnage">
    <defs><linearGradient id="silk"><stop stop-color="#000" stop-opacity=".32"/><stop offset=".23" stop-color="#fff" stop-opacity=".08"/><stop offset=".52" stop-opacity=".12"/><stop offset=".81" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-opacity=".25"/></linearGradient></defs>
    <path fill="${field}" d="M0 0H600V400H0z"/><path fill="${trim}" stroke="#e8c180" stroke-width="4" d="${paths[pattern]}"/>
    <g stroke="#efcf8b" fill="none"><path stroke-width="5" d="M14 14h572v372H14z"/>
    <path stroke-width="2" d="M26 26h548v348H26zM26 72L72 26m456 0 46 46M26 328l46 46m456 0 46-46"/>
    <path fill="${field}" stroke-width="5" d="M300 37L463 200 300 363 137 200Z"/>
    <circle cx="300" cy="200" r="127" fill="#141d30" stroke-width="6"/><circle cx="300" cy="200" r="117" stroke-width="2"/></g>
    <g transform="translate(204 104) scale(3)" color="#ffdf95">${glyph(symbol,3.2)}</g>
    <path fill="url(#silk)" d="M0 0h600v400H0z"/></svg>`
}
