export const basicIds=Object.freeze(["print-folio", "paper-tear", "pop-burst", "dot-curtain", "ribbon-rush", "film-gate", "ink-wash", "tidal-ripple", "constellation-trace", "radar-sweep"]);
const pools=Object.freeze({"essentials":["logo","curtain","line","iris","split"],"editorial": ["print-folio", "paper-tear"], "playful": ["pop-burst", "dot-curtain"], "entertainment": ["ribbon-rush", "film-gate"], "natural": ["ink-wash", "tidal-ripple"], "futuristic": ["constellation-trace", "radar-sweep"]});
export const normalizeMotion=id=>basicIds.includes(id)?id:"print-folio";
export const freePool=id=>Object.hasOwn(pools,id)?[...pools[id]]:["print-folio"];
export function chooseArrivalMotion(id,previous,random=Math.random){const pool=freePool(id);const eligible=pool.length>1?pool.filter(v=>v!==previous):pool;const value=Number(random());const n=Number.isFinite(value)?Math.min(eligible.length-1,Math.max(0,Math.floor(value*eligible.length))):0;return eligible[n]}
