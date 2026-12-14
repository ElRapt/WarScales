import test from 'node:test'
import assert from 'node:assert/strict'
import {questions,axes} from './questions.mjs'
import {score,shuffled,percentages,encode,decode,rules,heraldry} from './engine.mjs'
import {flag} from './art.mjs'

const blank = () => Array(120).fill(0)
const pattern = (sign,alliance=0) => questions.map(q=>q.axis<8 ?
  sign*q.sign : alliance * [1,-1,-1,1,1,-1,-1,1][q.id-112])
test('répartition et ordre de présentation',()=>{
  assert.equal(questions.length,120)
  assert.equal(new Set(questions.map(q=>q.text)).size,120)
  questions.forEach((q,i)=>assert.equal(q.id,i))
  axes.forEach((_,i)=>{
    for (const sign of [-1,1]) assert.equal(questions.filter(q=>q.axis===i && q.sign===sign).length,7)
  })
  assert.equal(questions.filter(q=>!q.lore).length,96)
  for(let n=0;n<500;n++){
    const order=shuffled(n===0?()=>0:n===1?()=>0.99999:Math.random)
    for(let i=0; i<120; i+=5) assert.equal(order.slice(i,i+5).filter(id=>questions[id].lore).length,1)
    assert.ok(order.slice(0,4).every(id=>!questions[id].lore))
    assert.deepEqual(order.toSorted((a,b)=>a-b),questions.map(q=>q.id))
    order.slice(1).forEach((id,i)=>assert.notEqual(questions[id].axis,questions[order[i]].axis))
    for(let i=112;i<120;i+=2) assert.ok(Math.abs(order.indexOf(i)-order.indexOf(i+1))>=24)
  }
})
test('accord uniforme, neutralité et symétrie',()=>{
  for (const n of [-2,-1,0,1,2]) {
    const {points,badges}=score(blank().fill(n))
    assert.deepEqual(badges,[])
    points.forEach(pair=>assert.deepEqual(pair,[7*Math.abs(n),7*Math.abs(n)]))
    score(pattern(n)).points.forEach(pair=>assert.deepEqual(pair,[Math.max(0,-14*n),Math.max(0,14*n)]))
  }
  for(let l=0;l<=28;l++)for(let r=0;r<=28-l;r++){
    const p=percentages([l,r])
    assert.equal(p.reduce((a,b)=>a+b),100)
    assert.ok(p.every(n=>n>=0))
  }
  assert.throws(()=>score([]))
  assert.throws(()=>score(blank().fill(3)))
})
test('les allégeances ne modifient pas les axes et ne peuvent pas se cumuler',()=>{
  for(const n of [-2,0,2]){
    const a=score(pattern(n,2)),h=score(pattern(n,-2))
    assert.deepEqual(a.points,h.points)
    assert.ok(a.badges.includes(1) && !a.badges.includes(2))
    assert.ok(h.badges.includes(2) && !h.badges.includes(1))
  }
  const a=blank()
  a[114]=a[118]=2
  assert.deepEqual(score(a).badges,[])
})
test('les dix profils sont accessibles et chaque emblème peut apparaître',()=>{
  const keys=[[33,5,43,-42],[112,-114,116,-118],[113,-115,117,-119],[29,43,33,-106],
    [71,65,59,-74],[88,84,86,-95],[42,-5,-43,32],[98,58,60,-105],[44,78,107,-47],[8,18,46,-1,14,44]]
  assert.equal(keys.length,rules.length)
  keys.forEach((ids,i)=>{
    const a=blank()
    for(const id of ids) a[Math.abs(id)]=2*Math.sign(id)
    const result=score(a)
    assert.deepEqual(result.badges,[i])
    assert.equal(heraldry(result).symbol,rules[i].symbol)
    assert.ok(!flag(result).includes('undefined'))
    assert.deepEqual(decode(encode(result)),result)
    assert.deepEqual(decode(encode(result).replace('#r2-', '#r1-')),result)
  })
})
test('liens de résultats et refus des données corrompues',()=>{
  for(let i=0;i<1000;i++){
    const a=blank().map(()=>Math.floor(Math.random()*5)-2)
    const result=score(a)
    assert.deepEqual(decode(encode(result)),result)
    assert.deepEqual(decode(encode(result).replace('#r2-', '#r1-')),result)
    assert.deepEqual(score(a.map(n=>-n)).points,result.points.map(([l,r])=>[r,l]))
  }
  for (const hash of ['', '#r1-', '#r1-'+ 'v'.repeat(18), '#r1-'+'0'.repeat(17)+'6', '#r1-<img src=x>']) assert.equal(decode(hash),null)
})
