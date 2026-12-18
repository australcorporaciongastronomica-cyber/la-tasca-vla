// Aviso público: solo muestra el estado anónimo del cierre del día local.
// No consulta ni expone nombres, teléfonos ni datos de reservas.
(()=>{
 "use strict";
 const endpoint="https://jtcltmnulmxvzqmlhgge.supabase.co/rest/v1/rpc/reservation_online_pause_status";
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
 style.textContent=".salon-completo-aviso[hidden]{display:none!important}\n.salon-completo-aviso{position:relative;isolation:isolate;min-height:430px;padding:53px 20px 62px;display:grid;place-items:center;overflow:hidden;color:#fff4e5;background:radial-gradient(ellipse at 50% -25%,#544631 0%,transparent 50%),radial-gradient(ellipse at 100% 95%,#2b4032 0%,transparent 50%),linear-gradient(125deg,#111b16,#1b251d 50%,#141712);border-top:1px solid #b89b6a;border-bottom:2px solid #c6a977;box-shadow:0 15px 45px rgba(0,0,0,.34);font-family:Montserrat,Arial,sans-serif}\n.salon-completo-aviso:before,.salon-completo-aviso:after{content:\"\";position:absolute;pointer-events:none;width:min(64vw,640px);aspect-ratio:1;border:1px solid rgba(200,172,119,.15);border-radius:50%;transform:translate(-50%,-50%);top:50%;left:50%;z-index:-1}\n.salon-completo-aviso:after{width:min(82vw,820px);border-color:rgba(200,172,119,.07)}\n.salon-completo-inner{width:min(100%,1010px);margin:auto;text-align:center;padding:clamp(25px,4vw,43px) 20px;border:1px solid rgba(218,189,134,.35);background:linear-gradient(140deg,rgba(29,32,25,.72),rgba(19,28,22,.63));box-shadow:0 18px 60px #0005}\n.salon-completo-eyebrow{margin:0!important;color:#e1cba6!important;letter-spacing:.24em;font-size:clamp(10px,1.3vw,13px)!important;font-weight:600!important;line-height:1.8!important}\n.salon-completo-line{width:54px;height:1px;background:#c6a671;margin:18px auto 11px}\n.salon-completo-aviso strong{display:block;font-family:\"Cormorant Garamond\",Georgia,serif!important;font-size:clamp(62px,10.8vw,134px)!important;line-height:1!important;font-weight:500!important;letter-spacing:.025em;color:#f8e8cd!important;text-transform:uppercase;margin:7px 0 20px}\n.salon-completo-aviso span{display:block;font-size:clamp(15px,1.7vw,19px)!important;line-height:1.7!important;color:#eee2cb!important;font-weight:400!important;max-width:660px;margin:0 auto 28px}\n.salon-completo-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}\n.salon-completo-action{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 20px!important;font-size:11px!important;font-weight:700!important;letter-spacing:.08em;text-decoration:none!important;text-align:center;border-radius:4px;transition:transform .15s}\n.salon-completo-action:hover{transform:translateY(-2px)}\n.salon-completo-primary{background:#d9bb86!important;border:1px solid #d9bb86;color:#1b211a!important}\n.salon-completo-secondary{background:transparent!important;border:1px solid rgba(217,187,134,.65);color:#f3dbad!important}\n.salon-completo-foot{margin:20px 0 0!important;font-size:11px!important;color:#b7ad98!important;letter-spacing:.03em;line-height:1.6!important}\n@media(max-width:600px){.salon-completo-aviso{min-height:0;padding:19px 12px 25px}.salon-completo-inner{padding:30px 14px 27px}.salon-completo-aviso strong{font-size:clamp(52px,15vw,88px)!important;margin:11px 0 16px}.salon-completo-actions{display:grid;grid-template-columns:1fr}.salon-completo-foot{font-size:10px!important}}";
 style.textContent+="\n.salon-completo-aviso{min-height:0;padding:12px 14px 16px}.salon-completo-inner{padding:16px 12px;border:0;box-shadow:none;background:none}.salon-completo-line{display:none}.salon-completo-aviso strong{font-size:clamp(27px,4vw,48px)!important;margin:6px 0 9px;line-height:1.1!important}.salon-completo-aviso span{font-size:13px!important;margin:0 auto 12px;line-height:1.5!important}.salon-completo-action{min-height:44px;padding:10px 14px!important;letter-spacing:0}.salon-completo-foot{margin:10px 0 0!important}.salon-completo-action[hidden]{display:none!important}.salon-completo-aviso[data-partial=true] .salon-completo-primary:not([hidden])+ .salon-completo-primary{background:transparent!important;color:#f3dbad!important}.salon-completo-eyebrow{font-size:10px!important;letter-spacing:.12em}";
 style.textContent+="\n.salon-completo-aviso[data-partial=true]{padding:8px 12px 12px;background:#20392e;border-bottom:1px solid #b89b6a;box-shadow:none}.salon-completo-aviso[data-partial=true]:before,.salon-completo-aviso[data-partial=true]:after{display:none}.salon-completo-aviso[data-partial=true] .salon-completo-inner{padding:8px 10px}.salon-completo-aviso[data-partial=true] strong{font-size:clamp(28px,3.2vw,42px)!important;text-transform:none;letter-spacing:0;margin:4px 0 8px}.salon-completo-aviso[data-partial=true] span{font-size:13px!important;margin:0 auto 10px;max-width:740px}.salon-completo-aviso[data-partial=true] .salon-completo-actions{gap:8px;align-items:center;grid-template-columns:1fr 1fr}.salon-completo-aviso[data-partial=true] .salon-completo-primary:first-child{background:#f1d4a0!important;border:1px solid #f1d4a0;color:#192b21!important;font-size:14px!important;min-width:min(230px,100%);min-height:48px}.salon-completo-aviso[data-partial=true] .salon-completo-action:not(:first-child){border:0!important;background:transparent!important;color:#ead9ba!important;text-decoration:underline!important;min-height:35px;padding:7px 8px!important}.salon-completo-aviso[data-partial=true] .salon-completo-foot{display:none}@media(max-width:600px){.salon-completo-aviso[data-partial=true] .salon-completo-actions>a:first-child{grid-column:1/-1}.salon-completo-aviso[data-partial=true] .salon-completo-inner{padding:6px 4px}}";
 style.textContent+="\n.salon-completo-delay[hidden]{display:none!important}.salon-completo-delay{display:inline-block;max-width:100%;margin:0 auto 14px!important;padding:9px 15px;border:1px solid #c6a671;border-radius:6px;background:#403621;color:#fae5bd!important;font-size:clamp(13px,2vw,15px)!important;font-weight:700!important;line-height:1.55!important}.salon-completo-aviso[data-demand=true] strong{text-transform:none;letter-spacing:0}.salon-completo-aviso[data-demand=true] .salon-completo-foot{display:none}";
 document.head.append(style);document.body.prepend(banner);
 let state={date:localDay(),pausedVenues:[],loaded:false};
 const render=()=>{
  const closed=state.date===localDay()?state.pausedVenues:[], both=closed.length===2, open=closed[0]==="Santori"?"La Tasca":"Santori";
  const raw=document.documentElement.lang||"es",lang=raw.startsWith("pt")?"pt":raw.startsWith("en")?"en":"es";
  const copy={
   es:{all:"Reservas completas por hoy",one:v=>"Reservá hoy en "+v,partial:(v,closed)=>closed+" completó sus reservas online de hoy. "+v+" sigue recibiendo reservas, sujetas a disponibilidad.",full:"Elegí mañana u otra fecha. Gracias por elegirnos.",book:v=>"Reservar en "+v,dates:"Ver próximas fechas",cancel:"Consultar cancelaciones",foot:"Aviso actualizado automáticamente · Solo por hoy"},
   en:{all:"Fully booked today",one:v=>"Book a table at "+v+" today",partial:(v,closed)=>closed+" is fully booked online today. "+v+" is still accepting bookings, subject to availability.",full:"Choose tomorrow or another date. Thank you for choosing us.",book:v=>"Book at "+v,dates:"Other dates",cancel:"Ask about cancellations",foot:"Automatically updated · Today only"},
   pt:{all:"Reservas completas hoje",one:v=>"Reserve hoje no "+v,partial:(v,closed)=>closed+" está com as reservas online completas hoje. "+v+" continua recebendo reservas, sujeitas à disponibilidade.",full:"Escolha amanhã ou outra data. Obrigado pela preferência.",book:v=>"Reservar no "+v,dates:"Outras datas",cancel:"Consultar cancelamentos",foot:"Atualização automática · Apenas hoje"}
  }[lang];
  const demand=highDemand();
  banner.dataset.demand=String(demand);
  // Ocultamiento manual del aviso de salón del 17/12: hay mesas disponibles. El estado de reservas y el aviso exclusivo de pedidos siguen independientes.
  const salonNoticeDismissed=!orderPage&&localDay()===serviceNoticeDay;
  banner.hidden=salonNoticeDismissed||!beforeCutoff()||(!closed.length&&!demand)||(orderPage&&!demand);
  banner.dataset.partial=String(closed.length===1||demand);
  if(banner.hidden)return;
  const promo={
   es:{title:"¡Gracias por elegirnos!",general:"Esta noche estamos con alta ocupación. Consultá la disponibilidad de mesas antes de acercarte.",full:"Nuestras reservas online están completas esta noche. Consultá por posibles cancelaciones o reservá para otra fecha.",partial:(v,c)=>c+" tiene sus reservas online completas. En "+v+" estamos con alta ocupación: consultá por las últimas mesas disponibles.",delay:"Take Away · Por la alta demanda, la espera puede superar los 60 minutos.",orderTitle:"Take Away · Alta demanda",orderMessage:"Gracias por elegirnos. Consultá el tiempo de preparación antes de confirmar tu pedido.",book:"Consultar disponibilidad",contact:"Consultar por WhatsApp"},
   en:{title:"Thank you for choosing us!",general:"We are very busy tonight. Please check table availability before visiting.",full:"Our online bookings are full tonight. Ask about cancellations or book another date.",partial:(v,c)=>c+" is fully booked online. "+v+" is very busy: check availability for the remaining tables.",delay:"Takeaway · Due to high demand, waiting times may exceed 60 minutes.",orderTitle:"Takeaway · High demand",orderMessage:"Thank you for choosing us. Check preparation times before confirming your order.",book:"Check availability",contact:"Ask via WhatsApp"},
   pt:{title:"Obrigado pela preferência!",general:"Estamos com alta ocupação nesta noite. Consulte a disponibilidade de mesas antes da visita.",full:"As reservas online estão completas nesta noite. Consulte possíveis cancelamentos ou reserve outra data.",partial:(v,c)=>c+" está com as reservas online completas. "+v+" está com alta ocupação: consulte a disponibilidade das últimas mesas.",delay:"Take Away · Devido à alta demanda, a espera pode ultrapassar 60 minutos.",orderTitle:"Take Away · Alta demanda",orderMessage:"Obrigado pela preferência. Consulte o tempo de preparo antes de confirmar o pedido.",book:"Consultar disponibilidade",contact:"Consultar pelo WhatsApp"}
  }[lang];
  delay.hidden=!demand;delay.textContent=demand?promo.delay:"";
  actions.hidden=orderPage;actions.style.display=orderPage?"none":"";
  if(orderPage){title.textContent=promo.orderTitle;message.textContent=promo.orderMessage;return;}
  if(demand&&!closed.length){
   title.textContent=promo.title;message.textContent=promo.general;
   otherLink.hidden=false;otherLink.textContent=promo.book;otherLink.href="reservas.html?fecha="+state.date;
   datesLink.hidden=false;datesLink.textContent=copy.dates;
   const tomorrow=new Date(state.date+"T12:00:00Z");tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
   datesLink.href="reservas.html?fecha="+tomorrow.toISOString().slice(0,10)+"#requestForm";
   link.textContent=promo.contact;link.href="https://wa.me/5492944788994";return;
  }
  title.textContent=demand?promo.title:(both?copy.all:copy.one(open));message.textContent=demand?(both?promo.full:promo.partial(open,closed[0])):(both?copy.full:copy.partial(open,closed[0]));
  otherLink.hidden=both;otherLink.textContent=copy.book(open);
  otherLink.href="reservas.html?restaurante="+encodeURIComponent(open)+"&fecha="+state.date;
  datesLink.textContent=copy.dates;link.textContent=copy.cancel;foot.textContent=copy.foot;
  const tomorrow=new Date(state.date+"T12:00:00Z");tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
  datesLink.href="reservas.html?fecha="+tomorrow.toISOString().slice(0,10)+(both?"":"&restaurante="+encodeURIComponent(closed[0]))+"#requestForm";
  link.href=both?"https://wa.me/5492944788994":closed[0]==="Santori"?"https://wa.me/5492944555129":"https://wa.me/5492944788994";
 };
 const update=(rows)=>{
  const day=localDay();
  const closed=[...new Set(Array.isArray(rows)?rows.filter(r=>r.service_date===day&&r.paused===true).map(r=>r.venue).filter(v=>v==="La Tasca"||v==="Santori"):[])];
  state={date:day,pausedVenues:closed,loaded:true};window.reservationsPause=state;render();
  window.dispatchEvent(new CustomEvent("reservations:pausechange",{detail:state}));
 };
 window.addEventListener("site:languagechange",render);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 const expirePreviousDay=()=>{
  const day=localDay();
  if(state.date===day)return false;
  state={date:day,pausedVenues:[],loaded:false};
  window.reservationsPause=state;render();
  window.dispatchEvent(new CustomEvent("reservations:pausechange",{detail:state}));
  return true;
 };
 let busy=false;
 const refresh=async()=>{
  expirePreviousDay();
  if(busy)return;busy=true;
  const requestedDay=localDay();
  try{
   const resp=await fetch(endpoint,{method:"POST",headers:{"apikey":key,"authorization":"Bearer "+key,"content-type":"application/json"},body:"{}",cache:"no-store"});
   if(!resp.ok)throw new Error("Error de estado");
   const rows=await resp.json();
   if(!Array.isArray(rows))throw new Error("Estado inválido");
   if(requestedDay!==localDay()){expirePreviousDay();return;}
   update(rows);
  }catch(e){console.warn("No se pudo consultar el estado anónimo de reservas.");}
  finally{busy=false;if(requestedDay!==localDay())void refresh()}
 };
 window.refreshReservationsPause=refresh;
 render();
 if(!orderPage){refresh();setInterval(refresh,10000);}
 // Solo se oculta el aviso visual a las 22:30. Los bloqueos reales de reservas no cambian.
 let lastVisibleWindow=beforeCutoff();
 setInterval(()=>{
  if(expirePreviousDay()&&!orderPage)void refresh();
  const visibleWindow=beforeCutoff();
  if(lastVisibleWindow!==visibleWindow){lastVisibleWindow=visibleWindow;render();}
 },1000);
 const resume=()=>{render();if(!orderPage)refresh();};
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)resume()});
 window.addEventListener("pageshow",resume);
 window.addEventListener("focus",resume);
})();
