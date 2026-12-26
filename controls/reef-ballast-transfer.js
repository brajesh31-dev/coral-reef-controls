/** Reef Ballast Transfer — original twin-reservoir balance actuator. One file, no runtime dependencies. MIT */
export class ReefBallastTransfer extends HTMLElement{
 static formAssociated=true;
 #internals=this.attachInternals();#value=50;#sound=false;#audio;#timer;#direction=0;
 constructor(){super();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;width:min(100%,330px);font:700 12px system-ui;color:#174c5b}*{box-sizing:border-box}
 .label{display:flex;justify-content:space-between;font:700 10px system-ui;letter-spacing:.13em;color:#3b716d;padding:0 3px 6px}
 .instrument{position:relative;isolation:isolate;container-type:inline-size;overflow:hidden;border-radius:19px;background:#d9e9e0;border:1px solid #a1bcb2;box-shadow:inset 0 1px #f5fff6,0 3px 6px #174c5b12}
 svg{width:100%;height:auto;display:block;overflow:visible;pointer-events:none}
 .liquid{transition:transform .38s cubic-bezier(.12,.72,.2,1);transform:translateY(var(--level))}
 .piston{transition:transform .13s cubic-bezier(.2,.7,.23,1);transform:translateX(var(--shift))}
 .bubble{opacity:0;transition:opacity .18s;transform-origin:center;transform-box:fill-box}
 .instrument[data-flow="right"] .bubble.right,.instrument[data-flow="left"] .bubble.left{opacity:.85;animation:drift .6s linear infinite}
 .instrument[data-flow] .surface{animation:ripple .5s ease-out}
 .rail-input{position:absolute;z-index:2;left:11.5%;width:77%;top:73.4%;height:22%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}
 .instrument:has(.rail-input:focus-visible){outline:3px solid #16747b;outline-offset:3px}
 .instrument:has(.rail-input:active) .piston{transition:none}
 .instrument:has(.rail-input:disabled){opacity:.55}
 output{display:flex;justify-content:space-between;font:750 10px ui-monospace,monospace;color:#29666a;margin-top:7px;padding:0 4px}
 .sound{display:block;margin:6px 0 0 auto;padding:3px 7px;font:650 10px system-ui;color:#3b716d;background:transparent;border:1px solid #abcac0;border-radius:7px;cursor:pointer}
 .sound:focus-visible{outline:2px solid #197b7b;outline-offset:2px}
 @keyframes drift{0%{translate:-8px 0}100%{translate:8px 0}}@keyframes ripple{0%,100%{scale:1 1}45%{scale:1 .72}}
 @media(prefers-reduced-motion:reduce){.liquid,.piston,.bubble{transition:none}.bubble,.surface{animation:none!important}}
 </style><div class="label"><span>BALLAST TRANSFER</span><span>100 U / CONSERVED</span></div>
 <div class="instrument">
 <svg viewBox="0 0 320 202" aria-hidden="true">
 <defs>
 <linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e6eee2"/><stop offset=".55" stop-color="#b7cbc0"/><stop offset="1" stop-color="#8fa797"/></linearGradient>
 <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0bd"/><stop offset=".16" stop-color="#c7a56c"/><stop offset=".33" stop-color="#e8ca8c"/><stop offset=".7" stop-color="#8d754c"/><stop offset=".9" stop-color="#d3b47b"/><stop offset="1" stop-color="#705c43"/></linearGradient>
 <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#367377" stop-opacity=".45"/><stop offset=".12" stop-color="#edfff2" stop-opacity=".55"/><stop offset=".28" stop-color="#81b8b5" stop-opacity=".09"/><stop offset=".75" stop-color="#d8f2df" stop-opacity=".14"/><stop offset=".92" stop-color="#f6fff0" stop-opacity=".67"/><stop offset="1" stop-color="#345d64" stop-opacity=".34"/></linearGradient>
 <linearGradient id="fluid" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6ce1c4"/><stop offset=".43" stop-color="#2dada7"/><stop offset="1" stop-color="#145e72"/></linearGradient>
 <linearGradient id="rail" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#274f55"/><stop offset=".5" stop-color="#426a69"/><stop offset="1" stop-color="#254647"/></linearGradient>
 <linearGradient id="knob" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff4cc"/><stop offset=".25" stop-color="#d7b67b"/><stop offset=".73" stop-color="#9b774d"/><stop offset="1" stop-color="#5d4c3d"/></linearGradient>
 <pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 .5H5M0 3.5H5" stroke="#e5f3e7" stroke-width=".35" opacity=".36"/></pattern>
 <clipPath id="leftwell"><rect x="43" y="34" width="92" height="91" rx="15"/></clipPath>
 <clipPath id="rightwell"><rect x="185" y="34" width="92" height="91" rx="15"/></clipPath>
 <filter id="shadow" x="-30%" y="-40%" width="160%" height="190%"><feDropShadow dx="0" dy="3" stdDeviation="2.8" flood-color="#1c484b" flood-opacity=".35"/></filter>
 </defs>
 <rect x="8" y="7" width="304" height="187" rx="16" fill="url(#base)" stroke="#7a9b92"/>
 <rect x="12" y="11" width="296" height="179" rx="13" fill="url(#grain)" stroke="#eef9e9" stroke-width=".7"/>
 ${[[20,20],[300,20],[20,181],[300,181]].map(([x,y])=>`<g><circle cx="${x}" cy="${y}" r="4.1" fill="url(#brass)" stroke="#58766e" stroke-width=".65"/><path d="M${x-2.4} ${y+1.6}l4.8 -3.2" stroke="#5e6a61" stroke-width="1"/></g>`).join('')}
 <g fill="#48726d" font-size="9" font-family="system-ui" font-weight="750" letter-spacing=".9"><text x="89" y="25" text-anchor="middle">PORT</text><text x="231" y="25" text-anchor="middle">STARBOARD</text></g>
 <g filter="url(#shadow)"><rect x="37" y="29" width="104" height="103" rx="18" fill="#4d6f6a" stroke="#355b5b"/><rect x="179" y="29" width="104" height="103" rx="18" fill="#4d6f6a" stroke="#355b5b"/>
 <rect x="40" y="32" width="98" height="97" rx="16" fill="url(#brass)"/><rect x="182" y="32" width="98" height="97" rx="16" fill="url(#brass)"/></g>
 <rect x="43" y="34" width="92" height="91" rx="15" fill="#305f65"/><rect x="185" y="34" width="92" height="91" rx="15" fill="#305f65"/>
 <g clip-path="url(#leftwell)"><g class="liquid left" style="--level:45.5px"><rect x="43" y="34" width="92" height="92" fill="url(#fluid)"/><path class="surface" d="M42 34Q65 30 89 34T136 34" fill="none" stroke="#d1ffeb" stroke-width="2"/><g fill="#d4fff1" opacity=".47"><circle cx="52" cy="59" r="2"/><circle cx="66" cy="85" r="1.5"/><circle cx="113" cy="70" r="2.5"/><circle cx="97" cy="105" r="1.3"/></g></g></g>
 <g clip-path="url(#rightwell)"><g class="liquid right" style="--level:45.5px"><rect x="185" y="34" width="92" height="92" fill="url(#fluid)"/><path class="surface" d="M184 34Q207 30 231 34T278 34" fill="none" stroke="#d1ffeb" stroke-width="2"/><g fill="#d4fff1" opacity=".47"><circle cx="192" cy="59" r="2"/><circle cx="220" cy="86" r="1.5"/><circle cx="254" cy="70" r="2.5"/><circle cx="237" cy="105" r="1.3"/></g></g></g>
 <rect x="43" y="34" width="92" height="91" rx="15" fill="url(#glass)" stroke="#9cd3c7" stroke-width=".8"/><rect x="185" y="34" width="92" height="91" rx="15" fill="url(#glass)" stroke="#9cd3c7" stroke-width=".8"/>
 <g stroke="#cfece0" stroke-width="1" opacity=".83">${Array.from({length:9},(_,i)=>`<path d="M47 ${39+i*10}h${i%2===0?11:6}M262 ${39+i*10}h${i%2===0?11:6}"/>`).join('')}</g>
 <g fill="#e7ffed" font-size="17" font-family="ui-monospace, monospace" font-weight="800"><text class="port" x="91" y="78" text-anchor="middle">50</text><text class="starboard" x="231" y="78" text-anchor="middle">50</text></g>
 <g filter="url(#shadow)"><path d="M141 113H179" fill="none" stroke="#745f46" stroke-width="17" stroke-linecap="round"/><path d="M141 113H179" stroke="url(#brass)" stroke-width="13" stroke-linecap="round"/><path d="M141 113H179" stroke="#315e62" stroke-width="8" stroke-linecap="round"/><path d="M141 110H179" stroke="#91d4c5" stroke-width="2" opacity=".8" stroke-linecap="round"/></g>
 <path class="bubble left" d="M166 110l-6 3 6 3M173 110l-6 3 6 3" fill="none" stroke="#dcffea" stroke-width="1.6" stroke-linecap="round"/>
 <path class="bubble right" d="M147 110l6 3-6 3M154 110l6 3-6 3" fill="none" stroke="#dcffea" stroke-width="1.6" stroke-linecap="round"/>
 <rect x="34" y="153" width="252" height="28" rx="13" fill="#5f8279" stroke="#4a6c66"/>
 <rect x="37" y="156" width="246" height="22" rx="11" fill="url(#rail)" stroke="#b6d8c8" stroke-width=".7"/>
 <path d="M48 166H272" stroke="#82a69a" stroke-width="1" opacity=".7"/>
 ${Array.from({length:11},(_,i)=>`<path d="M${48+i*22.4} 161v${i%5===0?10:5}" stroke="#c7ddd1" stroke-width=".8"/>`).join('')}
 <g class="piston" style="--shift:0px" filter="url(#shadow)">
 <rect x="143" y="149" width="34" height="35" rx="9" fill="url(#knob)" stroke="#695b46" stroke-width=".9"/>
 <rect x="147" y="152" width="26" height="27" rx="7" fill="#c9ad76" stroke="#f8e5af" stroke-width=".6"/>
 <path d="M153 158V173M157 156V175M161 156V175M165 158V173" stroke="#765d44" stroke-width="1.25" stroke-linecap="round"/>
 <path d="M151 155h18" stroke="#ffedb7" stroke-width="1.15" stroke-linecap="round"/>
 </g>
 <g fill="#426a63" font-size="7" font-family="system-ui" font-weight="750" letter-spacing=".65"><text x="42" y="144">− PORT</text><text x="278" y="144" text-anchor="end">+ PORT</text></g>
 </svg>
 <input class="rail-input" type="range" min="0" max="100" value="50" step="1" aria-label="Port ballast units">
 </div><output><span class="left-out">PORT 50 U</span><span class="right-out">STARBOARD 50 U</span></output>
 <button type="button" class="sound" aria-label="Ballast contact sound" aria-pressed="false">Sound off</button>`;
 const input=s.querySelector('input');input.addEventListener('input',e=>{const old=this.value;this.value=e.target.value;this.#flow(this.value-old);this.dispatchEvent(new Event('input',{bubbles:true,composed:true}))});
 input.addEventListener('change',()=>{this.#contact();this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))});
 s.querySelector('.sound').onclick=()=>{this.#sound=!this.#sound;const b=s.querySelector('.sound');b.setAttribute('aria-pressed',String(this.#sound));b.textContent=this.#sound?'Sound on':'Sound off';if(this.#sound)this.#contact()}
 }
 connectedCallback(){this.#paint()}disconnectedCallback(){clearTimeout(this.#timer);if(this.#audio){this.#audio.close().catch(()=>{});this.#audio=undefined}}
 get value(){return this.#value}set value(v){const n=Number(v);this.#value=Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):50;this.#paint()}
 get allocation(){return{port:this.value,starboard:100-this.value}}
 formResetCallback(){this.value=50;this.#flow(0)}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #flow(delta){clearTimeout(this.#timer);const panel=this.shadowRoot.querySelector('.instrument');if(!delta){panel.removeAttribute('data-flow');return}panel.dataset.flow=delta>0?'left':'right';this.#timer=setTimeout(()=>panel.removeAttribute('data-flow'),550)}
 #contact(){if(!this.#sound||!globalThis.AudioContext)return;try{this.#audio??=new AudioContext();if(this.#audio.state==='suspended')this.#audio.resume().catch(()=>{});const ctx=this.#audio,t=ctx.currentTime,buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.045),ctx.sampleRate),data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(data.length*.13));const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=buf;filter.type='bandpass';filter.frequency.value=1050;filter.Q.value=.9;gain.gain.value=.18;src.connect(filter).connect(gain).connect(ctx.destination);src.start(t)}catch{}}
 #paint(d=this.matches(':disabled')||this.hasAttribute('disabled')){const s=this.shadowRoot,p=this.value,a=s.querySelector('input');a.value=String(p);a.disabled=d;a.setAttribute('aria-valuetext',p+' port, '+(100-p)+' starboard');s.querySelector('.liquid.left').style.setProperty('--level',(100-p)*.91+'px');s.querySelector('.liquid.right').style.setProperty('--level',p*.91+'px');s.querySelector('.piston').style.setProperty('--shift',(p-50)*2.24+'px');s.querySelector('.port').textContent=String(p);s.querySelector('.starboard').textContent=String(100-p);s.querySelector('.left-out').textContent='PORT '+p+' U';s.querySelector('.right-out').textContent='STARBOARD '+(100-p)+' U';this.#internals.setFormValue(String(p))}
}
if(!customElements.get('reef-ballast-transfer'))customElements.define('reef-ballast-transfer',ReefBallastTransfer);
