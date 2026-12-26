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
 actions.append(otherLink,datesLink,link);banner.setAttribute("data-no-translate","");
 const foot=document.createElement("p");foot.className="salon-completo-foot";
 foot.textContent="Aviso actualizado automáticamente · Válido solo por hoy";
 const delay=document.createElement("p");delay.className="salon-completo-delay";delay.hidden=true;
 frame.append(eyebrow,separator,title,message,delay,actions,foot);banner.append(frame);
 const style=document.createElement("style");
 style.textContent=`
 .salon-completo-aviso[hidden],.salon-completo-aviso [hidden]{display:none!important}
 .salon-completo-aviso{position:relative;z-index:2;display:block;width:100%;box-sizing:border-box;padding:12px clamp(14px,3vw,44px);color:#fff3de;background:linear-gradient(110deg,#3b2725,#302320);border-bottom:1px solid #bda06b;font-family:Montserrat,Arial,sans-serif}
 .salon-completo-inner{box-sizing:border-box;max-width:1120px;margin:0 auto;padding:13px 19px 13px 22px;border-left:4px solid #dfb879;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:24px;row-gap:5px;align-items:center;text-align:left}
 .salon-completo-eyebrow{grid-column:1;margin:0!important;color:#f4d39e!important;font-size:11px!important;font-weight:750!important;letter-spacing:.13em;line-height:1.4}
 .salon-completo-inner>strong{grid-column:1;display:block;color:#fff3de!important;font-family:Montserrat,Arial,sans-serif;font-weight:800!important;font-size:clamp(22px,2.1vw,32px)!important;line-height:1.16!important;letter-spacing:.015em;text-transform:uppercase;margin:0!important}
 .salon-completo-inner>span{grid-column:1;display:block;color:#f4e4d1!important;font-size:clamp(14px,1.2vw,16px)!important;font-weight:500;line-height:1.5;margin:0!important}
 .salon-completo-line,.salon-completo-foot,.salon-completo-delay{display:none!important}
 .salon-completo-actions{grid-column:2;grid-row:1 / span 3;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:9px 14px;max-width:320px}
 .salon-completo-action{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;text-align:center;font-family:Montserrat,Arial,sans-serif;font-weight:700!important;font-size:12px!important;line-height:1.35;min-height:32px;color:#ffe7bd!important;text-decoration:underline!important;text-underline-offset:3px}
 .salon-completo-actions .salon-completo-primary:first-child,.salon-completo-actions .salon-completo-primary:first-child[hidden]+.salon-completo-primary{width:100%;min-height:48px;padding:12px 22px;background:#edcf98!important;border:1px solid #f0d5a4;border-radius:4px;color:#182c24!important;text-decoration:none!important;font-size:14px!important;text-transform:uppercase;box-shadow:0 3px 12px #160f0b40}
 .salon-completo-actions .salon-completo-secondary{width:100%;min-height:44px;padding:9px 12px;gap:8px;border:1px solid #e3bd7a;border-radius:4px;background:#493b2b;color:#fff0d2!important;text-decoration:none!important;font-size:12px!important;box-shadow:0 0 0 0 #e8c48700;animation:salon-cancelacion-pulso 3.8s ease-in-out infinite}
 .salon-completo-secondary::before{content:"";width:7px;height:7px;border-radius:50%;flex:none;background:#edcf98;box-shadow:0 0 7px #edcf9850}
 .salon-completo-actions .salon-completo-secondary:hover,.salon-completo-actions .salon-completo-secondary:focus-visible{animation:none;background:#624c31;border-color:#ffda9c}
 @keyframes salon-cancelacion-pulso{0%,100%{box-shadow:0 0 0 0 #e8c48700;border-color:#bc985f}48%{box-shadow:0 0 0 3px #e8c48724,0 0 14px #e8c48724;border-color:#ffdb9c}}
 @media(prefers-reduced-motion:reduce){.salon-completo-actions .salon-completo-secondary{animation:none}}
 .salon-completo-action:focus-visible{outline:2px solid #fff3de;outline-offset:3px}
 @media(max-width:700px){.salon-completo-aviso{padding:10px 12px}.salon-completo-inner{grid-template-columns:minmax(0,1fr);padding:10px 10px 10px 13px;gap:8px}.salon-completo-inner>strong{font-size:clamp(20px,5.2vw,30px)!important}.salon-completo-actions{grid-column:1;grid-row:auto;max-width:none;justify-content:flex-start;gap:4px 14px;margin-top:3px}.salon-completo-action{font-size:12px!important}.salon-completo-inner>span{font-size:14px!important}}
 `;
 document.head.append(style);document.body.prepend(banner);
 let state={date:localDay(),pausedVenues:[],pausedByShift:{lunch:[],dinner:[]},loaded:false};
 const copy={
  es:{lunch:"Almuerzo",dinner:"Cena",eyebrow:"HOY · RESERVAS ONLINE",title:"Reservas completas por turno",both:s=>s+(s==="Cena"?" completa":" completo")+" · Sin disponibilidad",one:(s,v)=>v+" · "+s+(s==="Cena"?" completa":" completo"),status:(s,v)=>(v.length===2?"La Tasca y Santori":v[0])+": no quedan mesas para "+(s==="Cena"?"la cena":"el almuerzo"),book:(s,v)=>"Reservar "+s.toLowerCase()+(v?" en "+v:""),dates:"Ver otras fechas",cancel:"Consultar cancelaciones por WhatsApp",hint:"Si se libera una mesa, podés consultarnos por WhatsApp.",foot:"Solo se pausa el turno indicado · Reservas confirmadas sin cambios",open:(s,v)=>"Consultá disponibilidad para "+(s==="Cena"?"la cena":"el almuerzo")+(v?" en "+v:"")+".",noOther:"Consultá otras fechas."},
  en:{lunch:"Lunch",dinner:"Dinner",eyebrow:"TODAY · ONLINE RESERVATIONS",title:"Fully booked by service",both:s=>s+" fully booked · No availability",one:(s,v)=>v+" · "+s+" fully booked",status:(s,v)=>(v.length===2?"La Tasca and Santori":v[0])+": no tables available for "+s.toLowerCase(),book:(s,v)=>"Book "+s.toLowerCase()+(v?" at "+v:""),dates:"Other dates",cancel:"Ask about cancellations on WhatsApp",hint:"A table may become available. Ask us on WhatsApp.",foot:"Only the indicated service is paused · Confirmed bookings unchanged",open:(s,v)=>"Check availability for "+s.toLowerCase()+(v?" at "+v:"")+".",noOther:"Check other dates."},
  pt:{lunch:"Almoço",dinner:"Jantar",eyebrow:"HOJE · RESERVAS ONLINE",title:"Reservas completas por turno",both:s=>s+" lotado · Sem disponibilidade",one:(s,v)=>v+" · "+s+" lotado",status:(s,v)=>(v.length===2?"La Tasca e Santori":v[0])+": sem mesas disponíveis para o "+s.toLowerCase(),book:(s,v)=>"Reservar "+s.toLowerCase()+(v?" no "+v:""),dates:"Outras datas",cancel:"Consultar cancelamentos pelo WhatsApp",hint:"Uma mesa pode ficar disponível. Consulte pelo WhatsApp.",foot:"Apenas o turno indicado está pausado · Reservas confirmadas mantidas",open:(s,v)=>"Consulte a disponibilidade para o "+s.toLowerCase()+(v?" no "+v:"")+".",noOther:"Consulte outras datas."}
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
  message.textContent=active.map(s=>w.status(w[s],closed[s])).join(" · ")+". "+(candidate?w.open(w[candidate],availableVenue):w.noOther)+" "+w.hint;
  otherLink.hidden=!candidate;
  if(candidate){const other=closed[candidate].length===1?(closed[candidate][0]==="Santori"?"La Tasca":"Santori"):"";otherLink.textContent=w.book(w[candidate],other);otherLink.href="reservas.html?fecha="+day+"&turno="+(candidate==="dinner"?"cena":"almuerzo")+(other?"&restaurante="+encodeURIComponent(other):"")+"#requestForm"}
  const tomorrow=new Date(day+"T12:00:00Z");tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
  datesLink.hidden=false;datesLink.textContent=w.dates;datesLink.href="reservas.html?fecha="+tomorrow.toISOString().slice(0,10)+"#requestForm";
  link.textContent=w.cancel;link.href="https://wa.me/"+(active.length===1&&closed[active[0]].length===1&&closed[active[0]][0]==="Santori"?"5492944555129":"5492944788994");foot.textContent=w.foot;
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