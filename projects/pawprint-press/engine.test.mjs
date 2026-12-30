import test from 'node:test'
import assert from 'node:assert/strict'
import * as model from './engine.mjs'
test('beta prior smooths unseen asks',()=>assert.equal(model.analyze([[10,0,0]]).gross[0],50))
test('sparse expensive appeal loses',()=>assert.equal(model.analyze([[4,120,13],[8,120,9],[16,120,2]]).index,1))
test('impossible conversions and duplicates',()=>{assert.throws(()=>model.analyze([[2,1,2]]));assert.throws(()=>model.analyze([[1,1,0],[1,3,2]]))})
