/* Botón A+ flotante compartido en las páginas públicas.
 * No modifica formularios, catálogo, reservas ni pagos. */
(function(){
 "use strict";
 if(document.getElementById("easyModeFloating"))return;
 if(/\/modo-facil(?:\.html)?$/.test(location.pathname))return;
 const style=document.createElement("style");
 style.id="easy-mode-floating-style";
 style.textContent="\n#easyModeFloating{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:930;display:inline-flex;align-items:center;gap:10px;min-width:153px;min-height:62px;max-width:min(260px,calc(100vw - 28px));padding:9px 15px 9px 10px;border:2px solid #f0d6a1;border-radius:999px;background:linear-gradient(135deg,#be292c 0%,#99191d 44%,#650b11 100%);color:#fff8e9;text-decoration:none;box-shadow:0 8px 24px #000b,0 0 16px #c72b354d,inset 0 1px 0 #fce0af55;font-family:system-ui,-apple-system,\"Segoe UI\",Arial,sans-serif;line-height:1.2;box-sizing:border-box}\n#easyModeFloating .easy-fab-icon{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:linear-gradient(145deg,#fff0c9,#d9ad6a);color:#370b0b;box-shadow:0 2px 8px #0004;font-size:19px;font-weight:900;letter-spacing:-.03em}\n#easyModeFloating .easy-fab-copy{display:flex;flex-direction:column;gap:3px;text-align:left;min-width:0}\n#easyModeFloating .easy-fab-title{font-size:15px;font-weight:850;letter-spacing:0}\n#easyModeFloating .easy-fab-sub{font-size:11px;font-weight:600;color:#fff0d6;letter-spacing:0}\n#easyModeFloating:hover{background:linear-gradient(135deg,#d8383b,#841117);border-color:#fff1ce}\n#easyModeFloating:focus-visible{outline:4px solid #fff;outline-offset:4px}\n#easyModeFloating.easy-fab-raised{bottom:calc(100px + env(safe-area-inset-bottom,0px))}\n@media(max-width:830px){#easyModeFloating.easy-fab-on-orders{bottom:calc(95px + env(safe-area-inset-bottom,0px))}#easyModeFloating{right:calc(10px + env(safe-area-inset-right,0px));min-height:62px;padding:9px 13px 9px 9px}}\n@media(max-width:420px){#easyModeFloating .easy-fab-title{font-size:14px}#easyModeFloating .easy-fab-sub{font-size:10px}#easyModeFloating .easy-fab-icon{width:36px;height:36px;font-size:17px}}\n@media(prefers-reduced-motion:reduce){#easyModeFloating{transition:none}}\nbody:has(dialog[open]) #easyModeFloating{display:none!important}\n";
 document.head.appendChild(style);
 const anchor=document.createElement("a");anchor.id="easyModeFloating";anchor.href="modo-facil.html";
 anchor.setAttribute("data-no-translate","");
 const glyph=document.createElement("span");glyph.className="easy-fab-icon";glyph.textContent="A+";glyph.setAttribute("aria-hidden","true");
 const copy=document.createElement("span");copy.className="easy-fab-copy";
 const title=document.createElement("span");title.className="easy-fab-title";
 const sub=document.createElement("span");sub.className="easy-fab-sub";
 copy.append(title,sub);anchor.append(glyph,copy);
 const translations={
  es:{title:"Modo fácil",sub:"Letras grandes",label:"Abrir Modo fácil para leer con letras grandes y pedir paso a paso"},
  en:{title:"Easy mode",sub:"Large text",label:"Open Easy mode to read large text and order step by step"},
  pt:{title:"Modo fácil",sub:"Letras grandes",label:"Abrir Modo fácil para ler com letras grandes e fazer pedidos passo a passo"}
 };
 function selectedLanguage(){
  const lang=window.siteI18n?.language?.()||document.documentElement.lang||new URLSearchParams(location.search).get("lang")||"es";
  return lang.toLowerCase().startsWith("pt")?"pt":lang.toLowerCase().startsWith("en")?"en":"es";
 }
 function update(){
  const lang=selectedLanguage(),t=translations[lang];
  title.textContent=t.title;sub.textContent=t.sub;anchor.setAttribute("aria-label",t.label);
  const target=new URL("modo-facil.html",location.href);
  if(lang!=="es")target.searchParams.set("lang",lang);
  const restaurant=new URLSearchParams(location.search).get("restaurante");
  if(["tasca","santori"].includes(restaurant))target.searchParams.set("restaurante",restaurant);
  anchor.href=target.pathname+target.search;
 }
 const dock=document.getElementById("cl-dock");
 function updateDock(){
  anchor.classList.toggle("easy-fab-raised",!!dock&&!dock.hidden&&dock.classList.contains("cl-dock-visible"));
 }
 if(dock){
  new MutationObserver(updateDock).observe(dock,{attributes:true,attributeFilter:["class","hidden"]});
  updateDock();
 }
 if(document.getElementById("openBasket"))anchor.classList.add("easy-fab-on-orders");
 window.addEventListener("site:languagechange",update);
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 document.body.appendChild(anchor);
 update();
})();