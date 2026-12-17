const $=s=>document.querySelector(s);
let aud="s";
const tok=s=>{const o=[];(s.match(/[A-Za-z]+|\d+|[^\sA-Za-z\d]/g)||[]).forEach(w=>{if(/^[A-Za-z]+$/.test(w)&&w.length>6){for(let i=0;i<w.length;i+=4)o.push(w.slice(i,i+4))}else o.push(w)});return o};
const chips=(a,d)=>a.map((t,i)=>`<span class="tk t${i%4}"${d?` style="animation-delay:${i*.12}s"`:""}>${t}</span>`).join("");

/* topics */
const T=[["How AI predicts text","High","High"],["Hallucinations: always verify","High","High"],["Privacy and data safety","High","High"],["Writing clear prompts","High","Medium"],["Academic honesty and disclosing AI use","High","Medium"],["Bias and fairness","Medium","High"],["Assessment and grading policy","Low","High"],["Guiding students’ AI use","Low","High"]];
function topics(){const k=aud=="s"?1:2,o={High:0,Medium:1,Low:2};
$("#tl").innerHTML=T.map(r=>({t:r[0],p:r[k]})).sort((a,b)=>o[a.p]-o[b.p]).map(r=>`<div class="row"><span>${r.t}</span><span class="chip ${r.p}">${r.p=="High"?"Essential":r.p}</span></div>`).join("");
$("#tn").textContent=aud=="s"?"Students":"Staff"}

/* prompts */
const P=[
{v:"Explain tokens.",vo:"Tokens are discrete units of text produced by a tokenizer, typically using subword algorithms such as byte-pair encoding. Each token is mapped to an integer ID in a fixed vocabulary and then converted into a high-dimensional embedding vector that the transformer processes. Context window limits, pricing and latency are all measured in tokens, and the ratio of tokens to words varies by language and by the tokenizer’s vocabulary.",
 s:"You are a friendly tutor. Explain tokens to a first-year student in 3 sentences using an everyday analogy. No jargon.",so:"Think of tokens as LEGO bricks for language. AI doesn’t read a whole sentence at once; it snaps text into small pieces, so “unbelievable” might become “un”, “believ” and “able”. It then works with those pieces to guess which piece should come next."},
{v:"Explain AI hallucinations.",vo:"AI hallucinations refer to instances in which generative models produce outputs that are fluent and plausible-sounding but factually incorrect, fabricated, or unsupported by their training data or provided context. They arise from the probabilistic nature of next-token prediction, limitations in training corpora, and the absence of grounding mechanisms. Mitigation strategies include retrieval-augmented generation, fine-tuning, and human-in-the-loop verification, though no approach eliminates the problem entirely.",
 s:"You are a friendly tutor. In 3 sentences, explain AI hallucinations to a first-year student with an everyday analogy. No jargon, and end with one habit to follow.",so:"A hallucination is when AI gives a confident answer that is simply wrong, like a classmate bluffing through a viva instead of saying “I don’t know”. It happens because AI picks words that sound likely, not words it has checked. Habit: always verify important facts with a trusted source."}];
const wc=s=>s.trim().split(/\s+/).length;
function renderP(run){const d=P[$("#pq").value];
$("#pg").innerHTML=`<div class="pane"><div class="lab">Vague prompt</div><div class="q">“${d.v}”</div>${run?`<div class="out">${d.vo}</div><div class="stat">${wc(d.vo)} words. Dense, full of jargon, hard to use in a workshop.</div>`:`<div class="mu">Press “Run both prompts”.</div>`}</div>
<div class="pane good"><div class="lab">Structured prompt</div><div class="q">“${d.s}”</div>${run?`<div class="out" style="animation-delay:.3s">${d.so}</div><div class="stat">${wc(d.so)} words. Short, simple, with an analogy and an action.</div>`:`<div class="mu">Press “Run both prompts”.</div>`}</div>`}

/* predictor */
const N=[["The capital of France is",[["Paris",87],["a",4],["the",3],["located",2],["known",2]]],["Once upon a",[["time",92],["midnight",3],["dream",2],["hill",1]]],["I like to drink hot",[["coffee",38],["tea",31],["chocolate",14],["water",8]]],["The student opened the",[["door",34],["book",22],["laptop",18],["window",10]]]];
let pi=0,pk="",pp=0;
function pred(){const[s,w]=N[pi],o=100-w.reduce((a,b)=>a+b[1],0);
$("#pp").innerHTML=N.map((n,i)=>`<button class="${i==pi?"on":""}" data-a="pp" data-v="${i}">${n[0]}</button>`).join("");
$("#ps").innerHTML=`${s} <em>${pk}</em><u></u>`;
$("#pb").innerHTML=[...w,["…anything else",o]].map(([x,p])=>`<div class="bar${x==pk?" hit":""}"><span>${x}</span><i style="--w:${p}%"></i><b>${p}%</b></div>`).join("");
$("#pm").textContent=pk?`It picked “${pk}”, which had a ${pp}% chance. Pick again and the answer can change.`:""}
function aiPick(){const w=N[pi][1];let r=Math.random()*w.reduce((a,b)=>a+b[1],0);for(const[x,p]of w){r-=p;if(r<=0){pk=x;pp=p;break}}pred()}

/* spot the hallucination */
const S=[{t:"Why the Eiffel Tower matters",s:["The Eiffel Tower was completed in 1889 for the World’s Fair in Paris.","It was designed by the engineering company of Gustave Eiffel.","The tower is about 330 metres tall including its antennas.","It was built as a permanent landmark and was never meant to be taken down.","It is repainted roughly every seven years to protect the iron from rust."],f:3,why:"It was meant to be temporary, with a permit of about 20 years. It survived mainly because it proved useful as a radio antenna."},
{t:"Chandrayaan-3, India’s Moon mission",s:["Chandrayaan-3 landed near the Moon’s south pole in August 2023.","It made India the fourth country to soft-land on the Moon.","The lander was named Vikram and the rover Pragyan.","It was launched from Sriharikota on a SpaceX Falcon 9 rocket.","The mission was run by ISRO, India’s space agency."],f:3,why:"It launched on ISRO’s own LVM3 rocket. A detail that sounds right is exactly how a hallucination slips through."}];
let si=0,sd=false,sc2=0,sp=-1;
function spot(){const c=S[si];
$("#sp").innerHTML=`<h3>${c.t}</h3><p class="mu" style="margin-top:6px">An AI wrote this confidently. One sentence is false. Tap the one you would fact-check.</p>
<div class="sl">${c.s.map((x,i)=>`<button class="sn${sd?(i==c.f?" fake":i==sp?" wrong":""):""}" data-a="pick" data-v="${i}"${sd?" disabled":""}><b>${i+1}</b><span>${x}</span></button>`).join("")}</div>
${sd?`<div class="fb ${sp==c.f?"ok":"no"}"><b>${sp==c.f?"You caught it.":"Not that one."}</b> Sentence ${c.f+1} is false. ${c.why}</div><button class="btn solid" data-a="next">${si<S.length-1?"Next case":"Start over"}</button>`:""}
<p class="stat">Caught ${sc2} of ${S.length}. The habit: check important facts with a trusted source.</p>`}

/* quiz */
const Q=[["AI always tells the truth.",0,"AI predicts likely words. It can sound sure and still be wrong."],["AI understands meaning the way a human does.",0,"It finds patterns in huge amounts of text. That is prediction, not human understanding."],["Anything I type into a chatbot is automatically private.",0,"It depends on the tool and its settings. Never paste personal or sensitive data."],["A clearer prompt usually gives a better answer.",1,"Role, task, audience, format and limits all help, as the prompt lab showed."],["If I use AI for coursework, I should say so.",1,"Follow your university’s rules and disclose how you used it."]];
let qi=0,sc=0,ans=false,last=false;
function quiz(){const el=$("#qz");
if(qi>=Q.length){el.innerHTML=`<div class="score">${sc}/${Q.length}</div><h3 style="margin:10px 0">${sc>=4?"Target met. You can spot the myths.":"Almost there. Revisit the demos above and try again."}</h3><p class="mu">Target: 4 out of 5.</p><button class="btn solid" data-a="qr">Try again</button>`;return}
const q=Q[qi];
el.innerHTML=`<div class="prog"><i style="width:${qi/Q.length*100}%"></i></div><p class="mu">Question ${qi+1} of ${Q.length}</p><h3 class="big">“${q[0]}”</h3><div class="two"><button class="btn" data-a="ans" data-v="0"${ans?" disabled":""}>Myth</button><button class="btn" data-a="ans" data-v="1"${ans?" disabled":""}>Fact</button></div>
${ans?`<div class="fb ${last?"ok":"no"}"><b>${last?"Correct.":"Not quite."}</b> It’s a ${q[1]?"fact":"myth"}. ${q[2]}</div><button class="btn solid" data-a="qn">${qi<Q.length-1?"Next question":"See my score"}</button>`:""}`}

/* sheet */
const H={s:["Verify facts with a trusted source before you use them.","Say when you used AI, as your university requires.","Never paste personal data or private files into a chatbot.","Write clear prompts: role, task, audience, format, limits."],f:["Set clear AI rules for each assignment and explain them.","Design tasks that check understanding, not only the final output.","Keep student names, marks and records out of public AI tools.","Verify AI-generated material and watch for bias before sharing it."]};
function sheet(){$("#sn").textContent=aud=="s"?"students":"staff";
$("#sh").innerHTML=`<h3>Session outline (45 minutes)</h3><div class="t"><b>0 to 10</b><span>Short talk: three myths about AI</span><b>10 to 35</b><span>Hands-on demos: prediction, tokens, context, mistakes</span><b>35 to 42</b><span>Myth or fact quiz and score</span><b>42 to 45</b><span>Take-home sheet and one habit pledge</span></div>
<h3>Four ideas in plain words</h3><ul><li><b>Prediction:</b> AI guesses the next word, like autocomplete but far bigger.</li><li><b>Tokens:</b> it reads text in small pieces, like LEGO bricks.</li><li><b>Context:</b> its working memory is limited, like a desk that holds only a few pages.</li><li><b>Mistakes:</b> it can sound sure and still be wrong.</li></ul>
<h3>Your habits as ${aud=="s"?"a student":"staff"}</h3><ul>${H[aud].map(x=>`<li>${x}</li>`).join("")}</ul>
<h3>Limits to remember</h3><ul><li>AI can be wrong, so verify.</li><li>Private data stays private.</li><li>Say when you used AI.</li></ul>
<h3>How we check it worked</h3><p style="margin:0">A 5-question myth or fact quiz after the session (target 4 of 5), and a 3-question follow-up after one week.</p>`}
async function copySheet(){try{await navigator.clipboard.writeText($("#sh").innerText);$("#cm").textContent="Copied."}catch(e){$("#cm").textContent="Copy is blocked here. Select the text above and copy it."}}

/* events */
function sync(){document.querySelectorAll('[data-a="aud"]').forEach(b=>b.classList.toggle("on",b.dataset.v==aud));topics();sheet()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,v=b.dataset.v;
if(a=="aud"){aud=v;sync()}
else if(a=="run")renderP(true)
else if(a=="pp"){pi=+v;pk="";pred()}
else if(a=="ai")aiPick()
else if(a=="pick"){if(!sd){sd=true;sp=+v;if(sp==S[si].f)sc2++;spot()}}
else if(a=="next"){if(si<S.length-1)si++;else{si=0;sc2=0}sd=false;sp=-1;spot()}
else if(a=="ans"){if(!ans){ans=true;last=(v=="1")==!!Q[qi][1];if(last)sc++;quiz()}}
else if(a=="qn"){qi++;ans=false;quiz()}
else if(a=="qr"){qi=0;sc=0;ans=false;quiz()}
else if(a=="copy")copySheet()});
$("#pq").addEventListener("change",()=>renderP(false));
$("#ti").addEventListener("input",()=>{const t=tok($("#ti").value);$("#to").innerHTML=chips(t,false);$("#tc").textContent=`${t.length} tokens from ${$("#ti").value.length} characters.`});
$("#hero-tk").innerHTML=chips(tok("AI reads text in small pieces"),true);
$("#ti").dispatchEvent(new Event("input"));
/* neural network banner */
(function(){const c=$("#nn"),x=c.getContext("2d"),L=[3,5,6,5,3],O=["Paris","the","a"],still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let W,H,N=[],pu=[],last=0,acc=0;
const pick=l=>l==L.length-1?(Math.random()<.7?0:1+Math.floor(Math.random()*2)):Math.floor(Math.random()*L[l]);
function layout(){const d=devicePixelRatio||1,r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
N=L.map((n,i)=>Array.from({length:n},(_,j)=>({x:W*(.12+.76*i/(L.length-1)),y:H*(.5+(j-(n-1)/2)*.15),g:0})));if(still)frame(0)}
function frame(t){const dt=Math.min(50,t-last);last=t;acc+=dt;
if(!still&&acc>260){acc=0;pu.push({l:0,a:pick(0),b:pick(1),t:0})}
x.clearRect(0,0,W,H);x.lineWidth=1;x.strokeStyle="rgba(155,135,174,.2)";x.beginPath();
for(let i=0;i<L.length-1;i++)for(const p of N[i])for(const q of N[i+1]){x.moveTo(p.x,p.y);x.lineTo(q.x,q.y)}x.stroke();
pu=pu.filter(p=>{p.t+=dt/650;const A=N[p.l][p.a],B=N[p.l+1][p.b];
if(p.t>=1){B.g=1;if(p.l+2<L.length){p.l++;p.a=p.b;p.b=pick(p.l+1);p.t=0;return true}return false}
const px=A.x+(B.x-A.x)*p.t,py=A.y+(B.y-A.y)*p.t;
x.strokeStyle="rgba(230,203,136,.55)";x.lineWidth=1.5;x.beginPath();x.moveTo(A.x,A.y);x.lineTo(px,py);x.stroke();
x.fillStyle="#e6cb88";x.beginPath();x.arc(px,py,3,0,7);x.fill();return true});
N.forEach((col,i)=>col.forEach((n,j)=>{n.g=Math.max(0,n.g-dt/700);
if(n.g>0){const gr=x.createRadialGradient(n.x,n.y,0,n.x,n.y,24);gr.addColorStop(0,`rgba(230,203,136,${.55*n.g})`);gr.addColorStop(1,"rgba(230,203,136,0)");x.fillStyle=gr;x.beginPath();x.arc(n.x,n.y,24,0,7);x.fill()}
x.fillStyle="#2b2832";x.strokeStyle=n.g>.05?"#e6cb88":"#9b87ae";x.lineWidth=1.5;x.beginPath();x.arc(n.x,n.y,6,0,7);x.fill();x.stroke();
if(i==L.length-1){x.font="12px Inter,system-ui,sans-serif";x.textBaseline="middle";x.fillStyle=n.g>.05?"#e6cb88":"#a9a2b1";x.fillText(O[j],n.x+14,n.y)}}));
if(!still)requestAnimationFrame(frame)}
addEventListener("resize",layout);layout();if(!still)requestAnimationFrame(frame)})();
sync();renderP(false);pred();spot();quiz();
