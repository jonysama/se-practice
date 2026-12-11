import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimate } from '../logic.mjs';
const invalid='Enter a quantity from 1 to 500.';
for(const [id,q,s,p,want] of [
 ['T1','5','A5','Ready','3 sheets'],['T2','1','A6','Ready','1 sheet'],['T3','500','A5','Ready','250 sheets'],
 ['T4','0','A5','Ready',invalid],['T5','501','A6','Ready',invalid],['T6','2.5','A5','Ready',invalid],
 ['T7','9','A6','Ready','3 sheets'],['T8','12','A5','Offline','Printer offline. Try again later.'],
 ['T9','','A5','Ready',invalid],['T10','12','A3','Ready','Choose A5 or A6.'],['T11','12','A5','Unknown','Choose Ready or Offline.']
]) test(id,()=>{assert.equal(estimate(q,s,p),want);if(id==='T7')assert.equal(estimate(q,s,p),want);});
test('reject noncanonical quantity',()=>{for(const q of ['01','1e2','0x2',' 5','<script>alert(1)</script>','9'.repeat(10000)])assert.equal(estimate(q,'A5','Ready'),invalid);});
test('validate before offline response',()=>assert.equal(estimate('0','A5','Offline'),invalid));
