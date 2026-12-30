'use client'
import React,{createContext,useContext,useRef,useState,useLayoutEffect,useEffect,useTransition} from 'react';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import './motion.css';
import {legacyIds,LegacyOverlay,legacyTiming} from './legacy';
// Original vector replacements for ornamental glyphs. No font-dependent shapes.
function MotionGlyph({kind,shadow}){
 const shapes={
  star:'M12 0L15 9 24 12 15 15 12 24 9 15 0 12 9 9Z',
  spark:'M12 1L14.5 9.5 23 12 14.5 14.5 12 23 9.5 14.5 1 12 9.5 9.5Z',
  plus:'M9 1H15V9H23V15H15V23H9V15H1V9H9Z',
  bolt:'M13 0L2 14H10L9 24 22 9H14Z',
  burst:'M12 0L14.6 7.2 20.5 3.5 17 9.5 24 12 17 14.5 20.5 20.5 14.6 16.8 12 24 9.4 16.8 3.5 20.5 7 14.5 0 12 7 9.5 3.5 3.5 9.4 7.2Z',
  corner:'M1 23A22 22 0 0 1 23 1V8A15 15 0 0 0 8 23Z',
  dot:'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2Z',
  target:'M12 0A12 12 0 1 0 12 24A12 12 0 1 0 12 0ZM12 3A9 9 0 1 1 12 21A9 9 0 1 1 12 3ZM12 7A5 5 0 1 0 12 17A5 5 0 1 0 12 7Z'
 };
 return <svg data-motion-glyph={kind} viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{width:'1em',height:'1em',display:'inline-block',verticalAlign:'-.12em',flexShrink:0,filter:shadow?'drop-shadow('+shadow+')':undefined}}><path d={shapes[kind]||shapes.star} fill="currentColor" fillRule="evenodd" stroke={kind==='spark'?'currentColor':undefined} strokeWidth={kind==='spark'?'.4':undefined}/></svg>
}

import {chooseArrivalMotion,normalizeMotion} from './catalog.mjs';
const nums=n=>Array.from({length:n},(_,i)=>i);
function Canvas({children,className=''}){return <svg className={'art-svg new-art '+className} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{children}</svg>}
function Corner({x,y,rotate=0,children}){return <g transform={`translate(${x} ${y}) rotate(${rotate})`}>{children}</g>}

function SelectedExtraArt({variant}){switch(variant){
 case 'paper-tear':return <><div className="paper-back"/><div className="paper-torn-top"/><div className="paper-torn-bottom"/><div className="paper-grain"/><div className="paper-note">STUDIO NOTES <span> / </span> 026<br/><i>next page, new story.</i></div><div className="paper-index">FIG. 02<br/> — 01 — </div></>;
 case 'ink-wash':return <svg className="art-svg ink-svg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice"><g opacity=".76" fill="#343b3e"><path className="ink-brush" d="M-35 154C140 84 220 95 345 51C245 145 126 137-35 230Z"/><path className="ink-brush" d="M-50 212C85 165 180 137 313 108C133 203 65 235-50 285Z" opacity=".54"/><path className="ink-brush" d="M1030 465C849 544 799 514 645 574C743 471 893 483 1030 388Z"/><path d="M-15 119L158 94 42 158-24 170M882 488L1040 423 1040 483 968 515" opacity=".48"/></g><g fill="#475152" opacity=".55">{[[190,83,4],[213,69,2],[248,150,3],[861,510,4],[828,533,3],[790,519,2],[86,264,3]].map(([cx,cy,r],i)=><circle key={i} cx={cx} cy={cy} r={r}/>)}</g><g transform="translate(875 68)"><rect x="-5" y="-5" width="66" height="66" rx="3" fill="#b64c38" transform="rotate(-6 28 28)"/><path d="M10 10H48V48H10Z M20 12V43 M38 12V43 M11 27H48" stroke="#faead7" strokeWidth="2.5" fill="none"/></g><circle cx="500" cy="300" r="190" fill="none" stroke="#697777" strokeDasharray="3 7" opacity=".25"/></svg>;
 case 'film-gate':return <><div className="film-grain"/><div className="film-reel reel-top">{Array.from({length:18},(_,i)=><i key={i}/>)}</div><div className="film-reel reel-bottom">{Array.from({length:18},(_,i)=><i key={i}/>)}</div><div className="film-viewfinder"><i/><i/><i/><i/></div><div className="film-slate">CAM 02 <span><MotionGlyph kind="dot"/></span><br/>ROLL / 026</div><div className="film-counter">04:02:26<br/>FRAME CHANGE</div></>;
 case 'tidal-ripple':return <Canvas>
  <g className="tide-bands">{nums(5).reverse().map(i=><path key={i} d={`M-75 ${70+i*33}C130 ${-30+i*33} 215 ${180+i*33} 405 ${85+i*33}S760 ${-25+i*33} 1075 ${100+i*33}L1075 -80H-75Z`} fill={['#36717f','#458f98','#66aaa9','#8ec5be','#c0dfd6'][i]}/>)}
  <g transform="translate(1000 600) rotate(180)">{nums(5).reverse().map(i=><path key={i} d={`M-75 ${70+i*33}C130 ${-30+i*33} 215 ${180+i*33} 405 ${85+i*33}S760 ${-25+i*33} 1075 ${100+i*33}L1075 -80H-75Z`} fill={['#36717f','#458f98','#66aaa9','#8ec5be','#c0dfd6'][i]}/>)}</g></g>
  <g fill="none" stroke="#f2f0d8" strokeWidth="2" opacity=".7"><path d="M35 280Q100 250 165 280T295 280M720 355Q785 325 850 355T980 355"/><path d="M102 304Q167 274 232 304M775 378Q840 348 905 378"/></g>
 </Canvas>;
 case 'radar-sweep':return <Canvas>
  <g stroke="#62ac9c" fill="none" opacity=".44">{[72,144,218,292,370].map(r=><circle key={r} cx="500" cy="300" r={r}/>)}<path d="M0 300H1000M500 0V600M240 40L760 560M760 40L240 560"/>{nums(24).map(i=><path key={i} transform={`rotate(${i*15} 500 300)`} d="M500-60v12"/>)}</g>
  <g className="radar-beam" transformOrigin="500px 300px"><path d="M500 300L170-30A465 465 0 0 1 560-160Z" fill="#65cfad" opacity=".18"/><path d="M500 300L560-160" stroke="#a8e7bc" strokeWidth="2"/></g>
  <g fill="#dcce8e" stroke="#142b36" strokeWidth="2">{[[250,130],[720,95],[812,400],[185,420],[670,515]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="7"/><circle cx={x} cy={y} r="18" fill="none" stroke="#9ecfbb" opacity=".75"/></g>)}</g>
  <g fill="#a5d5bb" fontFamily="monospace" fontSize="14"><text x="82" y="68">AZ / 028</text><text x="918" y="542" textAnchor="end">SCAN COMPLETE</text></g>
 </Canvas>;
default:return null;
}}
const captions={"paper-tear":"TURN THE PAGE","ink-wash":"A MOMENT OF STILLNESS","film-gate":"SCENE 02 · TAKE ONE","tidal-ripple":"FOLLOW THE CURRENT","radar-sweep":"SIGNAL ACQUIRED","pop-burst":"SEE YOU ON THE OTHER SIDE","ribbon-rush":"NEXT SCENE / IN MOTION","dot-curtain":"ON AIR · SCENE CHANGE","constellation-trace":"CONNECTING THE STARS"};
function StingerArt({variant,logo,showSampleCopy}){return <><div className="stinger-matte"/><div className="stinger-decoration"><SelectedExtraArt variant={variant}/>
     {variant==='constellation-trace'&&<svg className="constellation-svg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="star-glow"><stop stopColor="#9de7ff" stopOpacity=".13"/><stop offset="1" stopColor="#101b39" stopOpacity="0"/></radialGradient></defs><ellipse cx="500" cy="300" rx="430" ry="260" fill="url(#star-glow)"/><g className="constellation-stars">{[[82,160],[154,126],[255,198],[380,111],[550,143],[670,74],[805,166],[922,105],[101,473],[203,543],[342,458],[590,503],[707,436],[855,489],[943,381]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r={i%4===0?3.5:1.8} opacity={i%3===0?.95:.48} fill="#b8f1ff"/>)}</g><g className="constellation-drawing"><path d="M80 160L154 126 255 198 380 111 550 143 670 74 805 166 922 105 M101 473L203 543 342 458 590 503 707 436 855 489 943 381" fill="none" stroke="#8bc9e4" strokeWidth="1.5" strokeLinejoin="round" pathLength="1"/><circle cx="154" cy="126" r="7" fill="none" stroke="#b8f1ff"/><circle cx="855" cy="489" r="7" fill="none" stroke="#b8f1ff"/><circle cx="670" cy="74" r="7" fill="none" stroke="#b8f1ff"/></g><g fill="#f0faff" opacity=".8"><path d="M492 50l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"/><path d="M860 320l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g></svg>}
     {variant==='pop-burst'&&<><span className="pop-ring ring-a"/><span className="pop-ring ring-b"/><span className="pop-star star-a"><MotionGlyph kind="star" shadow="4px 5px #39234d"/></span><span className="pop-star star-b"><MotionGlyph kind="spark" shadow="4px 5px #39234d"/></span><span className="pop-star star-c"><MotionGlyph kind="star" shadow="4px 5px #39234d"/></span><span className="pop-spark spark-a"><MotionGlyph kind="plus"/></span><span className="pop-spark spark-b"><MotionGlyph kind="plus"/></span><span className="pop-spark spark-c"><MotionGlyph kind="spark"/></span></>}
     {variant==='ribbon-rush'&&<>{Array.from({length:5},(_,i)=><span className={'rush-ribbon ribbon-'+i} key={i}/>)}</>}
     {variant==='dot-curtain'&&<><span className="dot-halo"/><span className="dot-halo inner"/><span className="dot-grain"/><span className="dot-orbit orbit-a"/><span className="dot-orbit orbit-b"/></>}
</div>{logo&&<div className="stinger-brand">{showSampleCopy&&<span className="stinger-kicker">TRANSIT / LIVE</span>}<strong>{logo}</strong>{showSampleCopy&&<span className="stinger-caption">{captions[variant]||'ON AIR · SCENE CHANGE'}</span>}</div>}</>}
const FolioContext=createContext(null);
const COVER=380,REVEAL=420,MAX_HOLD=8000,BRAND_HOLD=240;
const tiles=[
 {tone:'ink',direction:'up',delay:0,mark:'F / 001'},
 {tone:'paper',direction:'right',delay:34,mark:'EDITION / A'},
 {tone:'violet',direction:'down',delay:68,brand:true},
 {tone:'wax',direction:'left',delay:102,mark:'◜'},
 {tone:'paper',direction:'left',delay:102,mark:'02 — FORM'},
 {tone:'violet',direction:'up',delay:68,mark:'＋'},
 {tone:'wax',direction:'right',delay:34,mark:'PRINT / FOLD'},
 {tone:'ink',direction:'down',delay:0,mark:'001 / 002'},
];
function FolioOverlay({effect,finish,logo,showSampleCopy}){
 if(!effect)return null;
 return <div key={effect.id} className={'folio-curtain '+(effect.variant==='print-folio'?'':'stinger '+effect.variant)} data-effect={effect.variant} data-phase={effect.phase} data-id={effect.id} data-brand-mode={showSampleCopy?'sample':'creator'} aria-hidden="true" onAnimationEnd={e=>{
  if(e.target===e.currentTarget&&!e.nativeEvent.pseudoElement&&e.animationName===`folio-clock-${effect.phase}`)finish(effect.id,effect.phase)
 }}>
 {effect.variant!=='print-folio'?<StingerArt variant={effect.variant} logo={logo} showSampleCopy={showSampleCopy}/>:tiles.map((tile,i)=><div className="folio-cell" key={i}><div className={`folio-panel tone-${tile.tone} vector-${tile.direction}`} style={{'--delay':`${tile.delay}ms`,'--reveal-delay':`${80+102-tile.delay}ms`}}>
 {tile.brand?(logo?<div className="folio-wordmark">{showSampleCopy&&<span className="folio-overline">F / EDITION</span>}<span className="folio-logo">{logo}</span>{showSampleCopy&&<span className="folio-underline">A STUDY IN MOTION</span>}</div>:null):<span className="folio-register">{tile.mark==="＋"?<MotionGlyph kind="plus"/>:tile.mark==="◜"?<MotionGlyph kind="corner"/>:tile.mark}</span>}
 </div></div>)}
 </div>
}
export function MotionProvider({children,logo='',showSampleCopy=false,defaultMotion='print-folio',extension}){
 const valid=id=>extension?.ids.includes(id)||legacyIds.includes(id)?id:normalizeMotion(id);
 const router=useRouter(),pathname=usePathname(),[effect,setEffect]=useState(null),[variant,setVariant]=useState(()=>valid(defaultMotion)),[arrivalByCategory,setArrivalByCategory]=useState({}),[pending,startTransition]=useTransition();
 const seq=useRef(0),active=useRef(null),timer=useRef(null),latest=useRef(null),lastArrival=useRef({});
 const stop=()=>{clearTimeout(timer.current);timer.current=null;active.current=null;setEffect(null)};
 const reveal=id=>{const job=active.current;if(!job||job.id!==id||job.phase!=='covered')return;clearTimeout(timer.current);job.phase='reveal';setEffect({id,phase:'reveal',variant:job.variant});timer.current=setTimeout(()=>finish(id,'reveal'),job.revealMs+120)};
 const finish=(id,phase)=>{const job=active.current;if(!job||job.id!==id||job.phase!==phase)return;clearTimeout(timer.current);
  if(phase==='cover'){job.phase='covered';job.coveredAt=performance.now();setEffect({id,phase:'covered',variant:job.variant})}
  else if(phase==='reveal'){const queue=latest.current;latest.current=null;stop();if(queue)begin(queue.destination,queue.variant,queue.categoryId)}
 };
 const begin=(destination,style=variant,categoryId)=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){router.push(destination);return}
  const from=window.location.pathname+window.location.search;
  if(active.current){latest.current=destination===active.current.destination?null:{destination,variant:style,categoryId};return}
  style=valid(style);
  if(categoryId){style=valid((extension?.chooseArrival||chooseArrivalMotion)(categoryId,lastArrival.current[categoryId]));if(categoryId!=='all'){lastArrival.current[categoryId]=style;setArrivalByCategory(prev=>({...prev,[categoryId]:style}))}}
  const specialTiming=legacyTiming(style);const {coverMs=COVER,revealMs=REVEAL}=specialTiming??{};const holdMs=!specialTiming&&typeof logo==='string'&&logo.trim()?BRAND_HOLD:0;const id=++seq.current;active.current={id,phase:'cover',destination,from,variant:style,dispatched:false,revealMs,holdMs};setEffect({id,phase:'cover',variant:style});timer.current=setTimeout(()=>finish(id,'cover'),coverMs+120)
 };
 useLayoutEffect(()=>{const job=active.current;if(effect?.phase!=='covered'||!job||job.id!==effect.id||job.dispatched)return;let a=0,b=0,w=0;
  const dispatch=()=>{if(active.current!==job||job.dispatched)return;job.dispatched=true;clearTimeout(w);timer.current=setTimeout(()=>reveal(job.id),MAX_HOLD);startTransition(()=>router.push(job.destination,{scroll:false}))};
  a=requestAnimationFrame(()=>{b=requestAnimationFrame(dispatch)});w=setTimeout(dispatch,150);return()=>{cancelAnimationFrame(a);cancelAnimationFrame(b);clearTimeout(w)}
 },[effect]);
 useLayoutEffect(()=>{const job=active.current;if(effect?.phase!=='covered'||!job?.dispatched||pending||window.location.pathname+window.location.search===job.from)return;let f=0;const run=()=>{f=requestAnimationFrame(()=>{if(active.current===job){window.scrollTo(0,0);reveal(job.id)}})};const delay=Math.max(0,job.holdMs-(performance.now()-job.coveredAt));const hold=delay>0?setTimeout(run,delay):null;if(hold===null)run();return()=>{clearTimeout(hold);cancelAnimationFrame(f)}},[effect,pending,pathname]);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const cleanup=()=>{latest.current=null;stop()};const switchMotion=()=>{if(!media.matches)return;const job=active.current;cleanup();if(job&&!job.dispatched)router.push(job.destination)};window.addEventListener('popstate',cleanup);media.addEventListener('change',switchMotion);return()=>{window.removeEventListener('popstate',cleanup);media.removeEventListener('change',switchMotion);clearTimeout(timer.current);active.current=null}},[]);
 const ProOverlay=extension?.Overlay;const brand=typeof logo==='string'?logo.trim():'';
 return <FolioContext.Provider value={{begin,variant,setVariant,arrivalByCategory}}>{children}{effect&&legacyIds.includes(effect.variant)?<LegacyOverlay key={effect.id} effect={effect} finish={finish} logo={brand}/>:effect&&ProOverlay&&extension.ids.includes(effect.variant)?<ProOverlay key={effect.id} effect={effect} finish={finish} logo={brand}/>:<FolioOverlay effect={effect} finish={finish} logo={brand} showSampleCopy={Boolean(showSampleCopy)}/>}</FolioContext.Provider>
}
export function MotionLink({href,children,motionVariant,motionCategory,onNavigate,...props}){
 const context=useContext(FolioContext),ref=useRef(null);
 return <Link {...props} ref={ref} href={href} prefetch={false} onNavigate={e=>{let prevented=false;onNavigate?.({preventDefault(){prevented=true;e.preventDefault()}});if(prevented||!context||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(typeof href!=='string'||!href.startsWith('/')||href.startsWith('//')||!ref.current)return;const address=new URL(ref.current.href,location.href);const normalize=p=>p.replace(/\/$/,'')||'/';if(address.origin!==location.origin||normalize(address.pathname)===normalize(location.pathname)&&address.search===location.search)return;e.preventDefault();context.begin(href,motionVariant||context.variant,motionCategory)}}>{children}</Link>
}

export function useMotion(){return useContext(FolioContext)}
// Compatible aliases for the collection demo.
export {MotionProvider as PrintFolioProvider, MotionLink as FolioLink, useMotion as useGalleryMotion};
