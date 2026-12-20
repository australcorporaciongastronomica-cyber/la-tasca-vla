(()=>{
 "use strict";
 const title=document.getElementById("formHeading");
 if(!title)return;
 const box=document.createElement("section");
 box.id="bookingReceipt";
 box.className="booking-receipt";
 box.hidden=true;
 box.tabIndex=-1;
 box.setAttribute("role","region");
 box.setAttribute("data-no-translate","");
 const panel=title.parentElement;
 box.setAttribute("aria-label","Comprobante de reserva confirmada");
 box.innerHTML='<div class="receipt-state"><b aria-hidden="true">✓</b><span id="receiptState">CONFIRMADA EN EL SISTEMA</span></div>'+
  '<h3 id="receiptHeading">¡Tu reserva está confirmada!</h3>'+
  '<p id="receiptIntro">Este es tu comprobante. Guardalo o compartilo para tener los datos a mano.</p>'+
  '<div class="receipt-grid">'+
  '<div><small id="receiptNameLabel">A nombre de</small><strong id="receiptName"></strong></div>'+
  '<div><small id="receiptVenueLabel">Restaurante</small><strong id="receiptVenue"></strong></div>'+
  '<div><small id="receiptDateLabel">Fecha</small><strong id="receiptDate"></strong></div>'+
  '<div><small id="receiptTimeLabel">Horario</small><strong id="receiptTime"></strong></div>'+
  '<div><small id="receiptGuestsLabel">Personas</small><strong id="receiptGuests"></strong></div>'+
  '<div><small id="receiptPhoneLabel">Teléfono</small><strong id="receiptPhone"></strong></div></div>'+
  '<p id="receiptLocation"></p>'+
  '<div class="receipt-actions"><button type="button" id="receiptWhatsApp">Compartir por WhatsApp</button>'+
  '<button type="button" id="receiptCopy">Copiar comprobante</button>'+
  '<button type="button" id="receiptPrint">Guardar PDF / Imprimir</button></div>'+
  '<p class="receipt-foot" id="receiptFoot"></p><p id="receiptFeedback" role="status" aria-live="polite"></p><button type="button" id="receiptNew" class="receipt-new">Hacer otra reserva</button>';
 title.insertAdjacentElement("beforebegin",box);
 const style=document.createElement("style");
 style.textContent=
 '.booking-receipt[hidden]{display:none!important}'+
 '.panel.receipt-complete > :not(#bookingReceipt){display:none!important}'+
 '.receipt-new{display:block;margin:16px auto 0;padding:12px 18px;border:1px solid #91ad95;background:transparent;color:#fff;border-radius:8px;cursor:pointer;font-size:13px;font-weight:700}'+
 '.booking-receipt{margin:0 0 24px;padding:clamp(17px,4vw,28px);border:2px solid #88c39c;border-radius:16px;background:linear-gradient(145deg,#1e3a2a,#17271e);box-shadow:0 14px 34px #0007;outline:none;color:#fff}'+
 '.receipt-state{display:flex;gap:10px;align-items:center;color:#bdedc8;font-size:11px;font-weight:800;letter-spacing:1px}'+
 '.receipt-state b{display:grid;place-items:center;width:33px;height:33px;border-radius:50%;background:#a9e4b7;color:#16341d;font-size:23px}'+
 '.booking-receipt h3{font:600 clamp(35px,6vw,53px)/1 "Cormorant Garamond",Georgia,serif;margin:15px 0 8px;color:#fff7e6}'+
 '.booking-receipt p{font-size:12px;color:#d1e1d1;line-height:1.6;margin:8px 0 13px}'+
 '.receipt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:15px 0}'+
 '.receipt-grid div{display:flex;flex-direction:column;gap:6px;padding:12px;border:1px solid #4f795c;background:#10291d;border-radius:9px;min-width:0}'+
 '.receipt-grid small{font-size:10px;color:#bad9bc;font-weight:700}'+
 '.receipt-grid strong{font-size:15px;color:#fff;overflow-wrap:anywhere}'+
 '.receipt-actions{display:flex;gap:9px;flex-wrap:wrap;margin:17px 0 12px}'+
 '.receipt-actions button{flex:1 1 145px;min-height:46px;padding:10px;border:1px solid #aac7a4;border-radius:9px;background:#2f513a;color:#fff7e4;font-weight:800;font-size:12px;cursor:pointer}'+
 '.receipt-actions button:first-child{background:#e1bf87;color:#25190e;border-color:#f4dbb4}'+
 '.receipt-actions button:focus-visible{outline:3px solid #fff;outline-offset:3px}'+
 '.booking-receipt #receiptFoot{font-size:11px;color:#bbd4be;margin:10px 0 4px}'+
 '.booking-receipt #receiptFeedback{font-size:11px;color:#b5efc7;min-height:17px}'+
 '@media(max-width:540px){.receipt-actions{flex-direction:column}.receipt-actions button{flex-basis:auto}.receipt-grid strong{font-size:13px}}'+
 '@media print{@page{size:A4 portrait;margin:15mm}body{background:white!important}body *{visibility:hidden!important}#bookingReceipt,#bookingReceipt *{visibility:visible!important}#bookingReceipt{display:block!important;position:absolute!important;top:0!important;left:0!important;width:100%!important;background:white!important;border:2px solid #777!important;box-shadow:none!important;color:#111!important}#bookingReceipt h3,#bookingReceipt p,#bookingReceipt small,#bookingReceipt strong,#bookingReceipt span{color:#111!important}#bookingReceipt .receipt-grid div{background:#fff!important;border:1px solid #bbb!important}#bookingReceipt .receipt-actions,#bookingReceipt #receiptFeedback,#bookingReceipt #receiptNew{display:none!important}}';
 document.head.append(style);
 let saved=null;
 const dict={
  es:{status:"CONFIRMADA EN EL SISTEMA",heading:"¡Tu reserva está confirmada!",intro:"Tu mesa está reservada. No necesitás otra confirmación ni volver a reservar. Guardá este comprobante antes de salir.",name:"A nombre de",venue:"Restaurante",date:"Fecha",time:"Horario",guests:"Personas",phone:"Teléfono",location:"Av. Arrayanes 6155 · Villa La Angostura. Tolerancia de llegada: 15 minutos.",share:"Compartir por WhatsApp",copy:"Copiar comprobante",print:"Guardar PDF / Imprimir",foot:"La confirmación es inmediata. No hace falta recibir un WhatsApp. Podés guardar o compartir este comprobante.",newBooking:"Hacer otra reserva",copied:"¡Comprobante copiado!",error:"No se pudo copiar. Podés compartirlo por WhatsApp o hacer una captura de pantalla.",subject:"RESERVA CONFIRMADA"},
  en:{status:"CONFIRMED IN OUR SYSTEM",heading:"Your reservation is confirmed!",intro:"Your table is booked. No further confirmation or new booking is required. Save this receipt before leaving.",name:"Reserved under",venue:"Restaurant",date:"Date",time:"Time",guests:"Guests",phone:"Phone",location:"Av. Arrayanes 6155 · Villa La Angostura. Arrival grace period: 15 minutes.",share:"Share via WhatsApp",copy:"Copy receipt",print:"Save PDF / Print",foot:"Confirmation is immediate. You do not need a WhatsApp message. Save or share this receipt.",newBooking:"Make another reservation",copied:"Receipt copied!",error:"Could not copy. Use WhatsApp sharing or a screenshot.",subject:"CONFIRMED RESERVATION"},
  pt:{status:"CONFIRMADA NO SISTEMA",heading:"Sua reserva está confirmada!",intro:"Sua mesa está reservada. Não precisa de outra confirmação nem de uma nova reserva. Guarde este comprovante antes de sair.",name:"Em nome de",venue:"Restaurante",date:"Data",time:"Horário",guests:"Pessoas",phone:"Telefone",location:"Av. Arrayanes 6155 · Villa La Angostura. Tolerância: 15 minutos.",share:"Compartilhar no WhatsApp",copy:"Copiar comprovante",print:"Salvar PDF / Imprimir",foot:"A confirmação é imediata. Não é necessário receber um WhatsApp. Guarde ou compartilhe o comprovante.",newBooking:"Fazer outra reserva",copied:"Comprovante copiado!",error:"Não foi possível copiar. Use o WhatsApp ou uma captura.",subject:"RESERVA CONFIRMADA"}
 };
 const language=()=>{const x=window.siteI18n?.language?.()||new URLSearchParams(location.search).get("lang")||"es";return ["es","en","pt"].includes(x)?x:"es"};
 const word=()=>dict[language()];
 const el=id=>document.getElementById(id);
 const dateText=iso=>{
  const [y,m,d]=iso.split("-").map(Number);
  return new Intl.DateTimeFormat({es:"es-AR",en:"en-US",pt:"pt-BR"}[language()],
   {timeZone:"UTC",weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date(Date.UTC(y,m-1,d,12)));
 };
 const kitchenNote=r=>{
  const time=r.service_time||"",dinner=time>="17:00",close=dinner?"23:30":"15:30",late=Boolean(time&&(dinner?time>="23:00":time>="15:00"));
  return {
   es:"Horario de cocina: hasta las "+close+" hs. "+(late?"Te pedimos llegar puntualmente y realizar tu pedido antes del cierre. La tolerancia de llegada no modifica el horario de cocina.":"Realizá tu pedido antes del cierre de cocina."),
   en:"Kitchen closes at "+close+". "+(late?"Please arrive on time and place your order before closing. The arrival grace period does not extend kitchen hours.":"Please place your order before the kitchen closes."),
   pt:"A cozinha fecha às "+close+". "+(late?"Pedimos que chegue pontualmente e faça seu pedido antes do fechamento. A tolerância de chegada não altera o horário da cozinha.":"Faça seu pedido antes do fechamento da cozinha.")
  }[language()];
 };
 const message=()=>{
  if(!saved)return "";
  const w=word(),r=saved;
  return [w.subject,"",w.name+": "+r.guest_name,w.venue+": "+r.venue,w.date+": "+dateText(r.service_date),
   w.time+": "+r.service_time+" hs",w.guests+": "+r.guests,w.phone+": "+r.phone,"",w.location,kitchenNote(r)].join("\n");
 };
 const render=()=>{
  if(!saved)return;
  const w=word(),r=saved;
  for(const [id,k] of [["receiptState","status"],["receiptHeading","heading"],["receiptIntro","intro"],["receiptNameLabel","name"],
    ["receiptVenueLabel","venue"],["receiptDateLabel","date"],["receiptTimeLabel","time"],["receiptGuestsLabel","guests"],
    ["receiptPhoneLabel","phone"],["receiptLocation","location"],["receiptWhatsApp","share"],
    ["receiptCopy","copy"],["receiptPrint","print"],["receiptFoot","foot"],["receiptNew","newBooking"]])el(id).textContent=w[k];
  for(const [id,v] of [["receiptName",r.guest_name],["receiptVenue",r.venue],["receiptDate",dateText(r.service_date)],
    ["receiptTime",r.service_time+" hs"],["receiptGuests",String(r.guests)],["receiptPhone",r.phone]])el(id).textContent=v;
  el("receiptLocation").textContent=w.location+" "+kitchenNote(r);
  box.hidden=false;
  panel.classList.add("receipt-complete");
 };
 document.addEventListener("reservation:attempt",()=>{saved=null;box.hidden=true;panel.classList.remove("receipt-complete")});
 el("receiptNew").addEventListener("click",()=>{saved=null;box.hidden=true;panel.classList.remove("receipt-complete");title.scrollIntoView({block:"start",behavior:"smooth"});document.querySelector("#requestForm select[name=venue]")?.focus({preventScroll:true});});
 document.addEventListener("reservation:confirmed",event=>{
  const r=event.detail;
  if(!r||!["La Tasca","Santori"].includes(r.venue)||!/^\d{4}-\d{2}-\d{2}$/.test(r.service_date))return;
  saved={venue:r.venue,service_date:r.service_date,service_time:r.service_time,guest_name:r.guest_name,guests:r.guests,phone:r.phone};
  el("receiptFeedback").textContent="";
  render();box.scrollIntoView({behavior:"smooth",block:"start"});box.focus({preventScroll:true});
 });
 window.addEventListener("site:languagechange",render);
 el("receiptWhatsApp").addEventListener("click",()=>{
  if(saved)window.open("https://wa.me/?text="+encodeURIComponent(message()),"_blank","noopener,noreferrer");
 });
 el("receiptCopy").addEventListener("click",async()=>{
  if(!saved)return;
  try{
   if(!navigator.clipboard?.writeText)throw new Error("clipboard");
   await navigator.clipboard.writeText(message());
   el("receiptFeedback").textContent=word().copied;
  }catch{el("receiptFeedback").textContent=word().error}
 });
 el("receiptPrint").addEventListener("click",()=>{if(saved)window.print()});
})();