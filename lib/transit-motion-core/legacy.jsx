'use client'
import './legacy.css';
export const legacyIds=Object.freeze(['logo','curtain','line','iris','split']);
// The original five visual treatments are rendered with their released MIT CSS.
// One shared route scheduler owns all 33 effects (no competing provider).
export const legacyTiming=id=>legacyIds.includes(id)?{coverMs:134,revealMs:146}:null;
const galleryColors={logo:'#A69BFF',curtain:'#8EC7B1',line:'#ECC27C',iris:'#E6A1B0',split:'#A8C5E6'};
const animationNames={logo:['transit-fade-in','transit-fade-out'],curtain:['transit-sweep-in','transit-sweep-out'],iris:['transit-iris-in','transit-iris-out'],line:['transit-line-in','transit-line-out'],split:['transit-split-cover','transit-split-reveal']};
export function LegacyOverlay({effect,finish,logo}){
 const {variant:mode,id,phase}=effect,timing=legacyTiming(mode);
 if(!timing)return null;
 const expected=phase==='covered'?null:animationNames[mode][phase==='cover'?0:1];
 return <div className={'transit-motion transit-'+mode+' unified-legacy'} data-effect={mode} data-phase={phase} data-id={id} aria-hidden="true" style={{'--transit-accent':galleryColors[mode],'--transit-ink':'#000','--transit-phase-ms':(phase==='cover'?timing.coverMs:timing.revealMs)+'ms'}} onAnimationEnd={e=>{if(e.target===e.currentTarget&&!e.nativeEvent.pseudoElement&&e.animationName===expected)finish(id,phase)}}>
 {logo?<div className="transit-brand">{logo}</div>:null}{mode==='line'&&<div className="transit-bar"/>}
 </div>
}
