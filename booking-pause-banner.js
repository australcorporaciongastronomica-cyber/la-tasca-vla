// Aviso público: solo muestra el estado anónimo del cierre del día local.
// No consulta ni expone nombres, teléfonos ni datos de reservas.
(()=>{
 "use strict";
 const endpoint="https://jtcltmnulmxvzqmlhgge.supabase.co/rest/v1/rpc/reservation_online_pause_shift_status";
 const key="sb_publishable_oNcWsBjaDpmvN3zMzNtRww_Z9HbpqGN";
 const localDay=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 // La advertencia extraordinaria corresponde únicamente a esta noche.
 const serviceNoticeDay="2026-12-17";
 const clock=new Intl.DateTimeFormat("en-GB",{timeZone:"America/Argentina/Buenos_Aires",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
 const beforeCutoff=()=>clock.format(new Date())<"22:30";
 const highDemand=()=>localDay()===serviceNoticeDay&&beforeCutoff();
 const orderPage=/\/pedidos(?:\.html)?\/?$/.test(location.pathname);
 const banner=document.createElement("aside");
 banner.id="salonCompletoAviso";banner.hidden=true;
 banner.setAttribute("role","status");banner.setAttribute("aria-live","polite");
 banner.className="salon-completo-aviso";
 const title=document.createElement("strong"),message=document.createElement("span"),link=document.createElement("a");
 link.textContent="Consultar cancelaciones por WhatsApp";
 link.rel="noopener noreferrer";link.target="_blank";

 const frame=document.createElement("div");frame.className="salon-completo-inner";
 const eyebrow=document.createElement("p");eyebrow.className="salon-completo-eyebrow";
 eyebrow.textContent="LA TASCA ✦ SANTORI  ·  VILLA LA ANGOSTURA";
 const separator=document.createElement("div");separator.className="salon-completo-line";
 separator.setAttribute("aria-hidden","true");
 const actions=document.createElement("div");actions.className="salon-completo-actions";
 const otherLink=document.createElement("a");otherLink.className="salon-completo-action salon-completo-primary";otherLink.hidden=true;
 const datesLink=document.createElement("a");datesLink.className="salon-completo-action salon-completo-primary";
 datesLink.textContent="VER PRÓXIMAS FECHAS";
 link.className="salon-completo-action salon-completo-secondary";
 link.textContent="CONSULTAR CANCELACIONES POR WHATSAPP";
 actions.append(link,otherLink,datesLink);banner.setAttribute("data-no-translate","");
 const foot=document.createElement("p");foot.className="salon-completo-foot";
 foot.textContent="Aviso actualizado automáticamente · Válido solo por hoy";
 const delay=document.createElement("p");delay.className="salon-completo-delay";delay.hidden=true;
 frame.append(eyebrow,separator,title,message,delay,actions,foot);banner.append(frame);
 const style=document.createElement("style");
 style.textContent=`
 .salon-completo-aviso[hidden],.salon-completo-aviso [hidden]{display:none!important}
 .salon-completo-aviso{position:relative;z-index:2;display:block;width:min(1120px,calc(100% - 32px));box-sizing:border-box;margin:20px auto 24px;padding:clamp(20px,3vw,34px) clamp(16px,4vw,56px);color:#fff3de;background:radial-gradient(ellipse at 50% -45%,#901414 0%,#270b0b 22%,#0c0a0a 52%,#080808 76%);border:1px solid #c6a674;border-radius:10px;box-shadow:0 8px 28px #0003;font-family:Montserrat,Arial,sans-serif}
 .salon-completo-inner{box-sizing:border-box;max-width:850px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:9px;text-align:center}
 .salon-completo-eyebrow{margin:0!important;color:#f4d39e!important;font-size:11px!important;font-weight:750!important;letter-spacing:.13em;line-height:1.4}
 .salon-completo-inner>strong{display:block;color:#fff3de!important;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600!important;font-size:clamp(29px,4vw,46px)!important;line-height:1.1!important;letter-spacing:0;margin:0!important}
 .salon-completo-inner>span{display:block;max-width:700px;color:#f4e4d1!important;font-size:clamp(14px,1.3vw,17px)!important;font-weight:500;line-height:1.55;margin:0!important}
 .salon-completo-line,.salon-completo-delay{display:none!important}
 .salon-completo-foot{display:block;margin:4px 0 0!important;color:#f2d6a5!important;font-size:clamp(12px,1.2vw,14px)!important;font-weight:650!important;line-height:1.5;max-width:650px}
 .salon-completo-actions{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 20px;width:100%;max-width:620px;margin-top:9px}
 .salon-completo-action{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;text-align:center;font-family:Montserrat,Arial,sans-serif;font-weight:700!important;font-size:13px!important;line-height:1.35;min-height:38px;color:#ffe7bd!important;text-decoration:underline!important;text-underline-offset:3px}
 .salon-completo-actions .salon-completo-secondary{width:100%;max-width:450px;min-height:58px;padding:13px 20px;gap:11px;border:2px solid #ffe0a0;border-radius:6px;background:#edcf98;color:#183025!important;text-decoration:none!important;font-size:clamp(14px,2vw,17px)!important;box-shadow:0 0 0 0 #e8c48700;animation:salon-cancelacion-pulso 2.4s ease-in-out infinite}
 .salon-completo-secondary::before{content:"";width:11px;height:11px;border-radius:50%;flex:none;background:#315e45;box-shadow:0 0 0 2px #315e4530}
 .salon-completo-actions .salon-completo-secondary:hover,.salon-completo-actions .salon-completo-secondary:focus-visible{background:#ffe6b5;border-color:#fff1d2}
 @keyframes salon-cancelacion-pulso{0%,100%{box-shadow:0 0 0 0 #efce8990,0 0 8px #efce8920;transform:scale(1)}50%{box-shadow:0 0 0 7px #efce8938,0 0 27px #efce8980;transform:scale(1.025)}}
 @media(prefers-reduced-motion:reduce){.salon-completo-actions .salon-completo-secondary{animation:none}}
 .salon-completo-action:focus-visible{outline:2px solid #fff3de;outline-offset:4px}
 @media(max-width:700px){.salon-completo-aviso{width:calc(100% - 24px);margin:15px auto 18px;padding:19px 14px}.salon-completo-inner{gap:9px}.salon-completo-inner>strong{font-size:clamp(27px,7vw,36px)!important}.salon-completo-actions{gap:6px 14px;margin-top:6px}.salon-completo-actions .salon-completo-secondary{min-height:56px;padding:12px 9px;font-size:14px!important}.salon-completo-inner>span{font-size:14px!important}}
 `;
 document.head.append(style);
 const homeAnchor=document.querySelector(".premium-dish-carousel");
 const bookingAnchor=document.querySelector("#formHeading");
 if(homeAnchor)homeAnchor.before(banner);
 else if(bookingAnchor)bookingAnchor.before(banner);
 else document.body.prepend(banner);
 let state={date:localDay(),pausedVenues:[],pausedByShift:{lunch:[],dinner:[]},loaded:false};
 const copy={
  es:{lunch:"Almuerzo",dinner:"Cena",eyebrow:"HOY · DISPONIBILIDAD DE MESAS",title:"Reservas online pausadas",both:s=>s+" · Reservas online pausadas",one:(s,v)=>v+" · "+s+" con reservas online pausadas",status:(s,v)=>(v.length===2?"La Tasca y Santori":v[0])+": reservas online pausadas para "+(s==="Cena"?"la cena":"el almuerzo"),book:(s,v)=>"Reservar "+s.toLowerCase()+(v?" en "+v:""),dates:"Ver otras fechas",cancel:"Consultar por WhatsApp · Lista de espera",hint:"Mesas para 2 a 4 personas: ¡consultanos! Pueden liberarse lugares durante el servicio. Si no hay disponibilidad, podés ingresar a la lista de espera.",foot:"Grupos de más de 4 personas: consultá por WhatsApp para confirmar disponibilidad antes de venir.",open:(s,v)=>"También podés consultar disponibilidad para "+(s==="Cena"?"la cena":"el almuerzo")+(v?" en "+v:"")+".",noOther:"",prefill:s=>"Hola, quisiera consultar si se liberó alguna mesa para hoy ("+s+") o ingresar a la lista de espera. Somos ___ personas. ¡Gracias!"},
  en:{lunch:"Lunch",dinner:"Dinner",eyebrow:"TODAY · TABLE AVAILABILITY",title:"Online bookings paused",both:s=>s+" · Online bookings paused",one:(s,v)=>v+" · "+s+" online bookings paused",status:(s,v)=>(v.length===2?"La Tasca and Santori":v[0])+": online bookings paused for "+s.toLowerCase(),book:(s,v)=>"Book "+s.toLowerCase()+(v?" at "+v:""),dates:"Other dates",cancel:"WhatsApp enquiries · Waiting list",hint:"Tables for 2–4 guests: ask us! Tables may become available during service. If none are available, you can join the waiting list.",foot:"Groups of more than 4 guests: contact us on WhatsApp to confirm availability before arriving.",open:(s,v)=>"You can also check availability for "+s.toLowerCase()+(v?" at "+v:"")+".",noOther:"",prefill:s=>"Hello, is a table available for "+s+" today? If not, may we join the waiting list? We are ___ guests. Thank you!"},
  pt:{lunch:"Almoço",dinner:"Jantar",eyebrow:"HOJE · DISPONIBILIDADE DE MESAS",title:"Reservas online pausadas",both:s=>s+" · Reservas online pausadas",one:(s,v)=>v+" · "+s+" com reservas online pausadas",status:(s,v)=>(v.length===2?"La Tasca e Santori":v[0])+": reservas online pausadas para o "+s.toLowerCase(),book:(s,v)=>"Reservar "+s.toLowerCase()+(v?" no "+v:""),dates:"Outras datas",cancel:"Consultar pelo WhatsApp · Lista de espera",hint:"Mesas para 2 a 4 pessoas: consulte-nos! Podem surgir lugares durante o serviço. Se não houver disponibilidade, você pode entrar na lista de espera.",foot:"Grupos de mais de 4 pessoas: consulte pelo WhatsApp para confirmar a disponibilidade antes de chegar.",open:(s,v)=>"Você também pode consultar a disponibilidade para o "+s.toLowerCase()+(v?" no "+v:"")+".",noOther:"",prefill:s=>"Olá, gostaria de saber se há alguma mesa disponível hoje ("+s+") ou entrar na lista de espera. Somos ___ pessoas. Obrigado!"}
 };
 const render=()=>{
  const day=localDay(),now=clock.format(new Date()),raw=document.documentElement.lang||"es",lang=raw.startsWith("pt")?"pt":raw.startsWith("en")?"en":"es",w=copy[lang];
  const shifts=(now<"15:30"?["lunch"]:[]).concat(now<"23:00"?["dinner"]:[]);
  const closed=state.date===day?state.pausedByShift:{lunch:[],dinner:[]};
  const active=shifts.filter(s=>closed[s].length>0);
  banner.hidden=orderPage||!active.length||!state.loaded;
  if(banner.hidden)return;
  banner.dataset.partial="true";banner.dataset.demand="false";delay.hidden=true;actions.hidden=false;actions.style.display="";
  title.textContent=active.length===1?(closed[active[0]].length===2?w.both(w[active[0]]):w.one(w[active[0]],closed[active[0]][0])):w.title;
  eyebrow.textContent=w.eyebrow;
  const candidate=[...shifts].reverse().find(s=>closed[s].length<2);
  const availableVenue=candidate&&closed[candidate].length===1?(closed[candidate][0]==="Santori"?"La Tasca":"Santori"):"";
  message.textContent=(active.length>1?active.map(s=>w.status(w[s],closed[s])).join(" · ")+". ":"")+w.hint+(candidate?" "+w.open(w[candidate],availableVenue):"");
  otherLink.hidden=!candidate;
  if(candidate){const other=closed[candidate].length===1?(closed[candidate][0]==="Santori"?"La Tasca":"Santori"):"";otherLink.textContent=w.book(w[candidate],other);otherLink.href="reservas.html?fecha="+day+"&turno="+(candidate==="dinner"?"cena":"almuerzo")+(other?"&restaurante="+encodeURIComponent(other):"")+"#requestForm"}
  const tomorrow=new Date(day+"T12:00:00Z");tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
  datesLink.hidden=false;datesLink.textContent=w.dates;datesLink.href="reservas.html?fecha="+tomorrow.toISOString().slice(0,10)+"#requestForm";
  link.textContent=w.cancel;link.href="https://wa.me/"+(active.length===1&&closed[active[0]].length===1&&closed[active[0]][0]==="Santori"?"5492944555129":"5492944788994")+"?text="+encodeURIComponent(w.prefill(active.map(s=>w[s]).join(" / ")));foot.textContent=w.foot;
 };
 const publish=()=>{window.reservationsPause=state;render();window.dispatchEvent(new CustomEvent("reservations:pausechange",{detail:state}))};
 const update=(rows)=>{
  const day=localDay(),by={lunch:[],dinner:[]};
  if(!Array.isArray(rows)||rows.length!==4)return;
  for(const r of rows){if(r.service_date===day&&r.paused===true&&["La Tasca","Santori"].includes(r.venue)&&["lunch","dinner"].includes(r.shift)&&!by[r.shift].includes(r.venue))by[r.shift].push(r.venue)}
  state={date:day,pausedVenues:by.lunch.filter(v=>by.dinner.includes(v)),pausedByShift:by,loaded:true};publish();
 };
 window.addEventListener("site:languagechange",render);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 const expirePreviousDay=()=>{const day=localDay();if(state.date===day)return false;state={date:day,pausedVenues:[],pausedByShift:{lunch:[],dinner:[]},loaded:false};publish();return true;};
 let busy=false;
 const refresh=async()=>{
  expirePreviousDay();if(busy)return;busy=true;const requestedDay=localDay();
  try{const resp=await fetch(endpoint,{method:"POST",headers:{"apikey":key,"authorization":"Bearer "+key,"content-type":"application/json"},body:"{}",cache:"no-store"});
   if(!resp.ok)throw new Error("Error de estado");const rows=await resp.json();
   if(!Array.isArray(rows)||rows.length!==4)throw new Error("Estado inválido");
   if(requestedDay!==localDay()){expirePreviousDay();return;}update(rows);
  }catch(e){console.warn("No se pudo consultar el estado anónimo por turno.");}
  finally{busy=false;if(requestedDay!==localDay())void refresh();}
 };
 window.refreshReservationsPause=refresh;publish();
 if(!orderPage){refresh();setInterval(refresh,10000);}
 let lastClock=clock.format(new Date());
 setInterval(()=>{if(expirePreviousDay()&&!orderPage)void refresh();const now=clock.format(new Date());if(lastClock!==now){lastClock=now;render();}},1000);
 const resume=()=>{render();if(!orderPage)refresh();};
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)resume()});
 window.addEventListener("pageshow",resume);window.addEventListener("focus",resume);
})();