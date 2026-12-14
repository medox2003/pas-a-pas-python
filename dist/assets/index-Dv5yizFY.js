(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const K=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-footprints"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
  <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
  <path d="M16 17h4" />
  <path d="M4 13h4" />
</svg>
`,Z=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-scan-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 12h10" />
</svg>
`,X=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-history"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
  <path d="M12 7v5l4 2" />
</svg>
`,G=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,Q=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-smartphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>
`,Y=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-arrow-up-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 7h10v10" />
  <path d="M7 17 17 7" />
</svg>
`,_=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,ee=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-camera"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`,ne=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-video"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
  <rect x="2" y="6" width="14" height="12" rx="2" />
</svg>
`,te=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,ie=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-volume-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <line x1="22" x2="16" y1="9" y2="15" />
  <line x1="16" x2="22" y1="9" y2="15" />
</svg>
`,oe=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-list-filter"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 5h20" />
  <path d="M6 12h12" />
  <path d="M9 19h6" />
</svg>
`,se=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-audio-lines"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 10v3" />
  <path d="M6 6v11" />
  <path d="M10 3v18" />
  <path d="M14 8v7" />
  <path d="M18 5v13" />
  <path d="M22 10v3" />
</svg>
`,re=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,ae=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,ce=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,le=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,de=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-car-front"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
  <path d="M7 14h.01" />
  <path d="M17 14h.01" />
  <rect width="18" height="8" x="3" y="10" rx="2" />
  <path d="M5 18v2" />
  <path d="M19 18v2" />
</svg>
`,he=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-person-standing"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="5" r="1" />
  <path d="m9 20 3-6 3 6" />
  <path d="m6 8 6 2 6-2" />
  <path d="M12 10v4" />
</svg>
`,ue=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-signpost"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 13v8" />
  <path d="M12 3v3" />
  <path d="M18 6a2 2 0 0 1 1.387.56l2.307 2.22a1 1 0 0 1 0 1.44l-2.307 2.22A2 2 0 0 1 18 13H6a2 2 0 0 1-1.387-.56l-2.306-2.22a1 1 0 0 1 0-1.44l2.306-2.22A2 2 0 0 1 6 6z" />
</svg>
`,ve=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-triangle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>
`,ge=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
</svg>
`,pe=`<!-- @license lucide-static v0.577.0 - ISC -->
<svg
  class="lucide lucide-align-justify"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 5h18" />
  <path d="M3 12h18" />
  <path d="M3 19h18" />
</svg>
`,we={footprints:K,"scan-line":Z,history:X,settings:G,smartphone:Q,"arrow-up-right":Y,"shield-check":_,camera:ee,video:ne,"volume-2":te,"volume-x":ie,"list-filter":oe,"audio-lines":se,info:re,"trash-2":ae,play:ce,x:le,"car-front":de,"person-standing":he,signpost:ue,"triangle-alert":ve,square:ge,"align-justify":pe};function M(e,i){e.innerHTML=we[i],e.setAttribute("aria-hidden","true")}async function j(e,i,t){const o=new AbortController,s=()=>o.abort();t.aborted?s():t.addEventListener("abort",s,{once:!0});const r=setTimeout(s,8e3);try{const a=await fetch(e,{...i,cache:"no-store",signal:o.signal});if(!a.ok)throw new Error(`Pas à Pas API : HTTP ${a.status}`);return await a.json()}finally{clearTimeout(r),t.removeEventListener("abort",s)}}async function me(e){if((await j("/api/health",{},e)).status!=="ready")throw new Error("Le serveur Python est indisponible.");const t=document.createElement("canvas"),o=t.getContext("2d",{alpha:!1});if(!o)throw new Error("La capture d’images est indisponible.");return async function(r){const a=Math.min(1,640/Math.max(r.videoWidth,r.videoHeight)),l=Math.max(1,Math.round(r.videoWidth*a)),m=Math.max(1,Math.round(r.videoHeight*a));(t.width!==l||t.height!==m)&&(t.width=l,t.height=m),o.drawImage(r,0,0,l,m);const F=await new Promise((U,J)=>{t.toBlob(A=>{A?.type==="image/jpeg"?U(A):J(new Error("L’image caméra n’a pas pu être encodée."))},"image/jpeg",.72)}),{detections:L}=await j("/api/detect",{method:"POST",headers:{"Content-Type":"image/jpeg"},body:F},e);if(!Array.isArray(L))throw new Error("Le serveur a renvoyé une réponse inattendue.");return L}}const n=e=>document.getElementById(e),fe={voice:!0,vibration:!1,boxes:!0,rate:1},B="pas-a-pas-preferences",c={...fe};try{const e=JSON.parse(localStorage.getItem(B))??{};for(const i of["voice","vibration","boxes"])typeof e[i]=="boolean"&&(c[i]=e[i]);e.rate>=.7&&e.rate<=1.3&&(c.rate=Number(e.rate))}catch{}const $=[{id:"person",name:"Piéton",kind:"person",category:"Personne",direction:"Au centre",box:[.568,.303,.089,.442]},{id:"car",name:"Voiture",kind:"vehicle",category:"Véhicule",direction:"À gauche",box:[.023,.411,.325,.215]},{id:"crossing",name:"Passage piéton",kind:"crossing",category:"Marquage au sol",direction:"Au centre",box:[.13,.747,.776,.138]}],xe={person:"person-standing",vehicle:"car-front",crossing:"align-justify",signal:"signpost",object:"triangle-alert"},d=n("video"),v="speechSynthesis"in window&&"SpeechSynthesisUtterance"in window,C=typeof navigator.vibrate=="function",p=[],f=new Map;let P=$,h="demo",x,u=0,z,S,I="",y;document.querySelectorAll("[data-icon]").forEach(e=>M(e,e.dataset.icon));function k(){try{localStorage.setItem(B,JSON.stringify(c))}catch{}H()}function H(){n("audio-button").setAttribute("aria-pressed",String(v&&c.voice)),n("audio-button-text").textContent=v?c.voice?"Voix activée":"Voix coupée":"Voix indisponible",M(n("audio-button").firstElementChild,v&&c.voice?"volume-2":"volume-x"),n("audio-button").disabled=n("speech-setting").disabled=n("test-voice").disabled=!v,n("speech-setting").checked=v&&c.voice,n("haptic-setting").checked=C&&c.vibration,n("haptic-setting").disabled=!C,n("boxes-setting").checked=c.boxes,n("rate-setting").value=c.rate,n("rate-value").value=`${c.rate.toLocaleString("fr-FR",{minimumFractionDigits:1})}×`,n("boxes").hidden=!c.boxes,!c.voice&&v&&speechSynthesis.cancel()}function w(e,i){if(i&&(i.classList.remove("sr-only"),i.classList.add("voice-feedback"),i.textContent=v?e:"La synthèse vocale est indisponible dans ce navigateur."),!v)return;const t=new SpeechSynthesisUtterance(e);t.lang="fr-FR",t.rate=c.rate;const o=speechSynthesis.getVoices().filter(s=>s.lang.startsWith("fr"));t.voice=o.find(s=>s.localService)??o[0]??null,t.onerror=s=>{i&&!["interrupted","canceled"].includes(s.error)&&(i.textContent="La lecture a échoué. Vérifiez qu’une voix française est installée dans les réglages de l’appareil.")},speechSynthesis.cancel(),speechSynthesis.speak(t)}function T(e){return e.map(i=>`${i.name}, ${i.direction.toLowerCase()}.`).join(" ")}function N(e,i){const t=document.createElement("li");t.className="detection";const o=document.createElement("span");o.className=`detection-icon ${e.kind}`,M(o,xe[e.kind]);const s=document.createElement("div");s.className="detection-detail";const r=document.createElement("strong");r.textContent=e.name;const a=document.createElement("p");a.textContent=i?`${e.category} · ${i}`:e.category,s.append(r,a);const l=document.createElement("span");return l.className="detection-direction",l.textContent=e.direction,t.append(o,s,l),t}function V(){n("history-list").replaceChildren(...p.map(e=>N(e,e.time))),n("history-list").hidden=p.length===0,n("history-empty").hidden=p.length>0,n("clear").disabled=p.length===0}function q(e){P=e;const i=JSON.stringify([h,...e.map(({id:t,direction:o})=>[t,o])]);if(i!==I){I=i;const t=`${e.length} détection${e.length!==1?"s":""}`;if(n("count").textContent=e.length,n("count").setAttribute("aria-label",t),n("repeat-button").disabled=!v||e.length===0,n("voice-status").textContent="",e.length)n("detections").replaceChildren(...e.map(o=>N(o)));else{const o=document.createElement("li");o.className="empty",o.textContent=h==="starting"?"En attente de la caméra…":"Aucune détection pour le moment.",n("detections").replaceChildren(o)}}n("boxes").replaceChildren(...e.map(t=>{const[o,s,r,a]=t.box,l=document.createElement("div");l.className=`box ${t.kind}${s<.08?" label-inside":""}`,Object.assign(l.style,{left:`${o*100}%`,top:`${s*100}%`,width:`${r*100}%`,height:`${a*100}%`});const m=document.createElement("span");return m.textContent=t.name,l.append(m),l}))}function E(){const e=n("camera-frame");if(h!=="live"||!d.videoWidth){delete e.dataset.orientation,n("media").style.removeProperty("width"),n("media").style.removeProperty("height");return}e.dataset.orientation=d.videoHeight>d.videoWidth?"portrait":"landscape";const i=Math.min(e.clientWidth/d.videoWidth,e.clientHeight/d.videoHeight);n("media").style.width=`${d.videoWidth*i}px`,n("media").style.height=`${d.videoHeight*i}px`}function b(e){h=e;const i=h!=="demo",t=h==="live";n("demo-image").hidden=i,d.hidden=!i,n("camera-overlay").hidden=h!=="starting",n("camera-frame").dataset.mode=h,n("camera-button").classList.toggle("stop",i),n("camera-button-text").textContent=i?t?"Arrêter la caméra":"Annuler":"Activer la caméra",M(n("camera-button").firstElementChild,i?"square":"video"),n("camera-chip").classList.toggle("live",t),n("camera-chip").lastChild.textContent=t?" En direct":i?" Démarrage":" Mode démo",n("frame-label").textContent=t?"Caméra en direct":"Scène d’exemple",n("detections-caption").textContent=t?"Analyse de la caméra":i?"Démarrage de la caméra":"Scène de démonstration",n("camera-status").textContent=t?"Caméra activée. Analyse en cours.":i?"Activation de la caméra.":"Caméra arrêtée. Mode démonstration.",q(i?[]:$),E()}function g(e){u++,clearTimeout(z),S?.abort(),S=null,x?.getTracks().forEach(i=>i.stop()),x=null,d.pause(),d.srcObject=null,f.clear(),v&&speechSynthesis.cancel(),C&&navigator.vibrate(0),b("demo"),n("camera-error").hidden=!e,n("camera-error").textContent=e??""}function ye(e){switch(e.name){case"NotAllowedError":case"SecurityError":return"Accès à la caméra refusé. Autorisez-la dans les paramètres du navigateur, puis réessayez.";case"NotFoundError":return"Aucune caméra disponible sur cet appareil.";case"NotReadableError":return"La caméra est indisponible. Fermez les autres applications qui l’utilisent et réessayez.";default:return"La caméra n’a pas démarré. Réessayez ou utilisez le mode démo."}}async function ke(){if(n("camera-error").hidden=!0,!navigator.mediaDevices?.getUserMedia){g("La caméra nécessite Safari ou Chrome et une connexion HTTPS.");return}const e=++u,i=new AbortController;S=i,b("starting"),n("camera-overlay-text").textContent="En attente de l’autorisation de la caméra…",c.voice&&w("Activation de la caméra.");try{const t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}}});if(e!==u){t.getTracks().forEach(o=>o.stop());return}x=t,x.getVideoTracks().forEach(o=>o.addEventListener("ended",()=>{e===u&&g("Le flux de la caméra a été interrompu.")},{once:!0})),d.srcObject=x,await d.play()}catch(t){e===u&&g(ye(t));return}if(e===u){n("camera-overlay-text").textContent="Connexion au serveur d’analyse…";try{const t=await me(i.signal);if(e!==u)return;b("live"),c.voice&&w("Caméra activée. Analyse en cours."),O(e,t)}catch(t){e===u&&(console.error("Connexion au serveur",t),g("Le serveur d’analyse est indisponible. Vérifiez votre connexion et réessayez."))}}}function Ce(e){const i=new Set,t=[],o=[],s=Date.now();for(const r of e){const a=`${r.id}:${r.direction}`;if(i.has(a))continue;i.add(a);const l=f.get(a)??{hits:0,misses:0,announced:0};l.hits++,l.misses=0,f.set(a,l),!(l.hits<(r.kind==="crossing"?3:2))&&(t.push(r),!l.announced&&(l.announced=s,o.push(r)))}for(const[r,a]of f)i.has(r)||(a.hits=0,a.misses++,a.misses>2&&s-a.announced>9e3&&f.delete(r));if(o.length){const r=new Date(s).toLocaleTimeString("fr-FR");p.unshift(...o.map(a=>({...a,time:r}))),p.splice(60),c.voice&&w(T(o.slice(0,3))),C&&c.vibration&&o.some(a=>["person","vehicle","object"].includes(a.kind)&&a.direction==="Au centre")&&navigator.vibrate([110,70,110])}return t}async function O(e,i){if(e===u)try{if(d.readyState>=2&&d.videoWidth>0){const t=await i(d);if(e!==u)return;q(Ce(t))}z=setTimeout(()=>O(e,i),350)}catch(t){e===u&&(console.error("Analyse vidéo",t),g("La connexion au serveur d’analyse a été interrompue. Réessayez ou utilisez le mode démo."))}}function D(e=!1){const i=location.hash.slice(1);if(i==="main")return;const t=["historique","reglages"].includes(i)?i:"assistance";t!=="assistance"&&h!=="demo"&&g(),document.querySelectorAll("[data-view]").forEach(o=>{o.dataset.view===t?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current"),n(`view-${o.dataset.view}`).hidden=o.dataset.view!==t}),t==="historique"&&V(),e&&(n(`view-${t}`).querySelector("h1").focus({preventScroll:!0}),window.scrollTo(0,0))}n("camera-button").addEventListener("click",()=>h==="demo"?ke():g());n("audio-button").addEventListener("click",()=>{c.voice=!c.voice,k(),c.voice&&w("Annonces vocales activées.")});n("repeat-button").addEventListener("click",()=>{w((h==="demo"?"Scène de démonstration. ":"")+T(P),n("voice-status"))});n("test-voice").addEventListener("click",()=>w("Bonjour, la voix de Pas à Pas est prête.",n("voice-test-status")));n("speech-setting").addEventListener("change",e=>{c.voice=e.target.checked,k(),c.voice&&w("Annonces vocales activées.")});n("haptic-setting").addEventListener("change",e=>{c.vibration=e.target.checked,k()});n("boxes-setting").addEventListener("change",e=>{c.boxes=e.target.checked,k()});n("rate-setting").addEventListener("input",e=>{c.rate=Number(e.target.value),k()});n("clear").addEventListener("click",()=>{p.length=0,V(),n("history-status").textContent="Historique effacé.",n("history-title").focus()});window.addEventListener("hashchange",()=>D(!0));window.addEventListener("pagehide",()=>{h!=="demo"&&g()});document.addEventListener("visibilitychange",()=>{document.hidden&&h!=="demo"&&g()});"ResizeObserver"in window&&new ResizeObserver(E).observe(n("camera-frame"));d.addEventListener("resize",E);function W(){const e=navigator.standalone||matchMedia("(display-mode: standalone)").matches;n("install").hidden=n("mobile-install").hidden=!!e}window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),y=e});window.addEventListener("appinstalled",()=>{y=null,n("install-state").textContent="Pas à Pas est installé.",n("install-state").hidden=!1,n("install-instructions").hidden=!0,W()});async function R(){if(y){const e=y;y=null;try{if(await e.prompt(),(await e.userChoice).outcome==="accepted")return}catch{}}n("install-dialog").showModal()}n("install").addEventListener("click",R);n("mobile-install").addEventListener("click",R);H();b("demo");D();W();"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(e=>console.warn("Cache hors ligne",e));
