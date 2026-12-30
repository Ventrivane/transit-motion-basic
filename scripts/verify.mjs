import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
const root=resolve(import.meta.dirname,'..'),bytes=await readFile(join(root,'registry/transit-motion-basic.json'));
assert.equal(createHash('sha256').update(bytes).digest('hex'),'ef2b47857e54f77aa806a75a9f610ad02d115db93650d0ff258cc5a9b19352e0');
const item=JSON.parse(bytes);assert.equal(item.meta.version,'0.6.1-preview.1');assert.equal(item.meta.license,'MIT');assert.equal(item.meta.styles.length,15);assert.equal(new Set(item.meta.styles).size,15);
const expected=['LICENSE.txt','catalog.mjs','legacy.css','legacy.jsx','motion.css','motion.jsx'];
assert.deepEqual((await readdir(join(root,'lib/transit-motion-core'))).sort(),expected);
assert.deepEqual(item.files.map(f=>f.path.split('/').at(-1)).sort(),expected);
for(const file of item.files){assert.equal(file.path,'lib/transit-motion-core/'+file.path.split('/').at(-1));assert.equal(file.target,'~/'+file.path);assert.equal(await readFile(join(root,file.path),'utf8'),file.content)}
assert.equal(await readFile(join(root,'LICENSE'),'utf8'),await readFile(join(root,'lib/transit-motion-core/LICENSE.txt'),'utf8'));console.log('Verified MIT Basic registry, 15 styles and six exact source files.');
