import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ModelDialController } from '../src/index.ts'

test('image and summary stages stay distinct and clear stale percentages', () => {
  const c = new ModelDialController()
  clearInterval(c.timer)
  c.slotsAt = c.managerAt = Date.now()
  c.compactingSince = Date.now()
  c.auxiliaryStage = 'image-description'
  const slot = {is_processing:true, id_task:1, next_token:[{n_decoded:100}], params:{max_tokens:200}}
  c.synthesize(slot)
  assert.equal(c.status().auxiliaryStage,'image-description')
  assert.equal(c.status().compactPercent,0.5)
  c.auxiliaryStage = 'summary'
  c.synthesize({is_processing:false})
  assert.equal(c.status().auxiliaryStage,'summary')
  assert.equal(c.status().compactPercent,null)
  c.synthesize({...slot,next_token:[{n_decoded:10}],params:{max_tokens:1000}})
  assert.equal(c.status().compactPercent,0.01)
  c.managerAt = Date.now()-30000
  c.compactingSince = null
  c.synthesize({is_processing:false})
  assert.equal(c.status().auxiliaryStage,null)
  assert.equal(c.status().compactPercent,null)
})
