'use client';export default function BackToTop(){return <button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'instant' as ScrollBehavior})}>↑</button>}
