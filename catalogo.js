/* Fuente compartida de platos de La Tasca y Santori.
 * Para actualizar el catálogo Take Away y la lectura fácil, editar este archivo.
 * La carta impresa completa sigue disponible en PDF, con precios oficiales. */
(function(){
'use strict';
const catalog={
 tasca:{
  name:'La Tasca',place:'Planta baja · PB',menu:'cartas.html?restaurante=tasca',
  products:[
   ['Entradas','Sopa del día','Consultar variedad'],
   ['Entradas','Langostinos con alioli',''],
   ['Entradas','Langostinos al ajillo',''],
   ['Entradas','Papas al horno','Bravas o alioli'],
   ['Entradas','Chipirones con alioli',''],
   ['Entradas','Tostón de trucha curada',''],
   ['Entradas','Provoleta al orégano',''],
   ['Entradas','Provoleta La Tasca','Cherry y aceitunas negras'],
   ['Entradas','Rabas grilladas con alioli',''],
   ['Entradas','Mix de mariscos con alioli',''],
   ['Entradas','Tortilla de papa',''],
   ['Ensaladas','Ensalada patagónica','Trucha gravlax, verdes y semillas'],
   ['Ensaladas','Ensalada César con pollo',''],
   ['Ensaladas','Ensalada César con langostinos',''],
   ['Ensaladas','Ensalada La Tasca','Rúcula, peras, queso azul y nueces'],
   ['Pescados y mariscos','Filet de trucha',''],
   ['Pescados y mariscos','Salmón rosado con aceite de coco',''],
   ['Pescados y mariscos','Arroz con mariscos',''],
   ['Pescados y mariscos','Tapeo degustación para 1','Consultar presentación'],
   ['Pescados y mariscos','Tapeo degustación para 2','Consultar presentación'],
   ['Carnes','Lomo',''],
   ['Carnes','Ojo de bife',''],
   ['Carnes','Cordero La Tasca a 120°','Desmenuzado, con papines'],
   ['Risottos','Risotto de hongos',''],
   ['Risottos','Risotto de lomo',''],
   ['Risottos','Risotto de trucha',''],
   ['Risottos','Risotto de langostinos',''],
   ['Risottos','Risotto de pollo',''],
   ['Risottos','Risotto de vegetales',''],
   ['Risottos','Risotto de frutos de mar',''],
   ['Pastas','Sorrentinos de jamón y queso','Salsa a confirmar'],
   ['Pastas','Sorrentinos de verdura','Salsa a confirmar'],
   ['Pastas','Sorrentinos de trucha','Salsa a confirmar'],
   ['Pastas','Sorrentinos de cordero','Salsa a confirmar'],
   ['Pastas','Sorrentinos de ciervo','Salsa a confirmar'],
   ['Pastas','Spaghetti','Salsa a confirmar'],
   ['Pastas','Spaghetti con crema de verdeo y langostinos',''],
   ['Pastas','Tallarines con frutos de mar',''],
   ['Pastas','Ñoquis','Salsa a confirmar'],
   ['Guarniciones','Arroz blanco',''],
   ['Guarniciones','Puré de papas',''],
   ['Guarniciones','Papas al horno',''],
   ['Guarniciones','Papines',''],
   ['Guarniciones','Vegetales grillados',''],
   ['Infantil','Menú infantil de pollo con puré','Consultar disponibilidad y guarnición'],
   ['Infantil','Menú infantil de spaghetti fileto / rosa','Consultar disponibilidad']
  ]
 },
 santori:{
  name:'Santori',place:'Arriba · En la cabaña',menu:'cartas.html?restaurante=santori',
  products:[
   ['Ceviches','Ceviche clásico','Lenguado y leche de tigre'],
   ['Ceviches','Ceviche Nikkei','Salmón, palta, salsa Nikkei'],
   ['Ceviches','Ceviche mixto','Pulpo, langostinos y lenguado'],
    ['Tiraditos · 12 piezas','Tiradito de salmón','Salmón con salsa de maracuyá y crocante de batata'],
   ['Rolls · 10 piezas','Philadelphia','Salmón, queso Philadelphia y palta'],
   ['Rolls · 10 piezas','Langostinos','Langostino, queso Philadelphia y palta'],
   ['Furai · 5 piezas','Furai de langostinos','Langostino, queso Philadelphia y palta'],
   ['Furai · 5 piezas','Furai de salmón','Salmón, queso Philadelphia y palta'],
   ['Rolls · 10 piezas','Veggie','Palta, vegetales y emulsión de almendras'],
   ['Rolls · 10 piezas','Acevichado','Langostino, palta y salsa acevichada'],
   ['Rolls · 10 piezas','Dos salmones','Tartar de salmón y salsa Nikkei'],
   ['Rolls · 10 piezas','Tropical','Langostino, mango y maracuyá'],
   ['Rolls · 10 piezas','Avocado','Langostino, Philadelphia y palta'],
   ['Rolls · 10 piezas','Parma','Langostino, pesca blanca, vieiras y parmesano'],
   ['Combinados','Combinado 30 piezas','A elección del sushiman'],
   ['Combinados','Combinado premium 35 piezas','Rolls, sashimis y nigiris'],
   ['Combinados','Combinado premium 45 piezas','Rolls, nigiris, tiraditos y sashimis'],
   ['Combinados','Combinado 50 piezas','A elección del sushiman'],
   ['Sashimis','Sashimi de langostinos',''],
   ['Sashimis','Sashimi de salmón',''],
   ['Sashimis','Sashimi de atún rojo',''],
   ['Sashimis','Sashimi de pulpo español',''],
   ['Nigiris · 2 piezas','Nigiri veggie',''],
   ['Nigiris · 2 piezas','Nigiri parma','Lenguado y parmesano'],
   ['Nigiris · 2 piezas','Nigiri argento','Lomo y manteca oriental'],
   ['Nigiris · 2 piezas','Nigiri de langostino',''],
   ['Nigiris · 2 piezas','Nigiri de salmón',''],
   ['Nigiris · 2 piezas','Nigiri gunkan','Salmón y huevo de codorniz'],
   ['Nigiris · 2 piezas','Nigiri de atún rojo',''],
   ['Nigiris · 2 piezas','Nigiri de pulpo español','']
  ]
 }
};

 // Catálogo de cocina y bebidas sin alcohol cotejado con las cartas publicadas.
 const replaceProduct=(brand,name,nextName,desc)=>{
   const p=catalog[brand].products.find(p=>p[1]===name);
   if(p){p[1]=nextName;if(desc!==undefined)p[2]=desc;}
 };
 replaceProduct('tasca','Filet de trucha','Filet de trucha','Con vegetales grillados');
 replaceProduct('tasca','Cordero La Tasca a 120°','Cordero La Tasca a 120°','Desmenuzado con papines de la chacra y salsa del cordero');
 replaceProduct('tasca','Papas al horno','Papas al horno','Bravas o alioli, a elección');
 replaceProduct('tasca','Menú infantil de pollo con puré','Menú infantil · Milanesa de pollo con puré','Incluye una bebida y una bocha de helado a elección');
 replaceProduct('tasca','Menú infantil de spaghetti fileto / rosa','Menú infantil · Spaghetti','Incluye salsa a elección, bebida y una bocha de helado');
 replaceProduct('santori','Furai de langostinos','Furai de langostinos','5 piezas. Langostinos rebozados en panko, Philadelphia y palta');
 replaceProduct('santori','Furai de salmón','Furai de salmón','5 piezas. Salmón con panko, Philadelphia y palta');
 replaceProduct('santori','Acevichado','Acevichado','Langostino rebozado, palta, pesca blanca, salsa acevichada y furikake');
 replaceProduct('santori','Tropical','Tropical','Langostino rebozado, queso Philadelphia, mango, maracuyá y crocante de batata');
 replaceProduct('santori','Avocado','Avocado','Langostino rebozado, Philadelphia, palta y teriyaki');
 const desserts=[
 ['Postres','Brownie con helado de americana',''],['Postres','Flan con dulce de leche',''],
 ['Postres','Mousse de chocolate Bien Suizo',''],['Postres','Crumble de manzana',''],
 ['Postres','Tiramisú',''],['Postres','Banana split',''],
 ['Postres','Bocha de helado','Elegí el sabor'],['Postres','Cheesecake',''],
 ['Postres','Don Pedro','Helado de americana, nueces y whisky'],
 ['Postres','Don Tasca','Chocolate, Baileys, frutos secos y whisky'],
 ['Postres','Postre de estación','Consultar'],['Postres','Crème brûlée',''],
 ['Postres','Volcán de chocolate','Con helado de americana y frutos rojos']
 ];
 const drinks=[
 ['Bebidas sin alcohol','Agua mineral sin gas',''],
 ['Bebidas sin alcohol','Agua mineral con gas',''],
 ['Bebidas sin alcohol','Agua saborizada','Consultar sabor'],
 ['Bebidas sin alcohol','Gaseosa de la carta','Indicar sabor o marca en observaciones'],
 ['Bebidas sin alcohol','Limonada con menta y jengibre','Vaso o jarra'],
 ['Bebidas sin alcohol','Limonada de frutos rojos','Vaso o jarra'],
 ['Bebidas sin alcohol','Limonada de maracuyá','Vaso o jarra']
 ];
 catalog.tasca.products.push(
 ['Especiales del salón','Langostinos rebozados','Especial informado por salón. Disponibilidad a confirmar'],
 ['Especiales del salón','Rabas panko','Especial informado por salón. Disponibilidad a confirmar'],
 ['Sugerencias del chef','Pulpo','Consultar presentación y disponibilidad'],
 ['Sugerencias del chef','Merluza negra','Consultar presentación y disponibilidad'],
 ...desserts.map(x=>x.slice()),...drinks.map(x=>x.slice())
 );
 catalog.santori.products.push(
 ...catalog.tasca.products.filter(p=>p[0]==='Infantil').map(p=>p.slice()),
 ['Tiraditos · 12 piezas','Tiradito shiromi','Lenguado con salsa nikkei y cilantro'],
 ['Tiraditos · 12 piezas','Tiradito de atún rojo','Salsa nikkei, shiso y ciboulette'],
 ['Tiraditos · 12 piezas','Tiradito de pulpo español','Emulsión de oliva, palta y chalaquita'],
 ...desserts.map(x=>x.slice()),...drinks.map(x=>x.slice())
 );
 const orders={
 tasca:['Entradas','Especiales del salón','Ensaladas','Pescados y mariscos','Carnes','Risottos','Pastas','Guarniciones','Infantil','Sugerencias del chef','Postres','Bebidas sin alcohol'],
 santori:['Entradas','Ceviches','Tiraditos · 12 piezas','Rolls · 10 piezas','Furai · 5 piezas','Combinados','Sashimis','Nigiris · 2 piezas','Infantil','Postres','Bebidas sin alcohol']
 };
 ['tasca','santori'].forEach(brand=>catalog[brand].products.sort((a,b)=>orders[brand].indexOf(a[0])-orders[brand].indexOf(b[0])));

window.tascaMenuCatalog=catalog;
})();
