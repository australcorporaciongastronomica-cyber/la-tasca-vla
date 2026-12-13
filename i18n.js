/* Trilingual navigation for La Tasca & Santori. Original menu PDFs are preserved. */
(function () {
  "use strict";
  const PAIRS = [
    // Take Away 2026: productos y opciones
    ["Elegí un restaurante o buscá por nombre. Cada plato indica de qué cocina sale.","Choose a restaurant or search by name. Every dish indicates which kitchen prepares it."],
    ["Elegí tus platos y sus opciones. Recibimos el pedido por WhatsApp; disponibilidad y precios a confirmar. No se cobra online.","Choose your dishes and options. We receive your order via WhatsApp; availability and prices are confirmed by the restaurant. No online payment."],
    ["Ambos restaurantes","Both restaurants"],
    ["¿Necesitás palitos y salsa de soja?","Would you like chopsticks and soy sauce?"],
    ["Opcional y solo para sushi de Santori. Si no los pedís, no se agregan.","Optional, only for Santori sushi. Nothing is included unless requested."],
    ["¿Para cuántas personas?","For how many people?"],
    ["Especiales del salón","Today's specials"],
    ["Rabas panko","Panko calamari"],
    ["Langostinos rebozados","Crispy breaded prawns"],
    ["Especial informado por salón. Disponibilidad a confirmar","Special item, subject to availability"],
    ["Sugerencias del chef","Chef's specials"],
    ["Pulpo","Octopus"],
    ["Merluza negra","Patagonian toothfish"],
    ["Consultar presentación y disponibilidad","Ask about preparation and availability"],
    ["Entradas","Starters"],
    ["Vieiras","Scallops"],
    ["Mariscos al fuego","Hot seafood"],
    ["Manteca oriental y parmesano gratinado","Oriental butter and gratinated Parmesan"],
    ["Calamar, langostinos y pulpo con manteca oriental","Squid, prawns and octopus with oriental butter"],
    ["Tiradito shiromi","Whitefish tiradito"],
    ["Tiradito de atún rojo","Red tuna tiradito"],
    ["Tiradito de pulpo español","Spanish octopus tiradito"],
    ["Salsa nikkei, shiso y ciboulette","Nikkei sauce, shiso and chives"],
    ["Emulsión de oliva, palta y chalaquita","Olive emulsion, avocado and chalaquita"],
    ["Menú infantil · Milanesa de pollo con puré","Kids' breaded chicken with mashed potato"],
    ["Menú infantil · Spaghetti","Kids' spaghetti"],
    ["Incluye una bebida y una bocha de helado a elección","Includes one drink and one scoop of ice cream"],
    ["Incluye salsa a elección, bebida y una bocha de helado","Includes sauce of your choice, a drink and ice cream"],
    ["Bebida incluida","Included drink"],
    ["Bocha de helado incluida","Included scoop of ice cream"],
    ["Guarnición","Side dish"],
    ["Preparación","Preparation"],
    ["Salsa a elección","Choose your sauce"],
    ["Salsa","Sauce"],
    ["Sabor del helado","Ice cream flavour"],
    ["Presentación","Serving size"],
    ["Elegir opción…","Choose an option…"],
    ["Arroz blanco","White rice"],
    ["Puré de papas","Mashed potatoes"],
    ["Papas al horno","Roasted potatoes"],
    ["Papines","Baby potatoes"],
    ["Vegetales grillados","Grilled vegetables"],
    ["Agua sin gas","Still water"],
    ["Agua con gas","Sparkling water"],
    ["Gaseosa de la carta","Soft drink from the menu"],
    ["Americana","Vanilla cream"],
    ["Chocolate","Chocolate"],
    ["Dulce de leche","Dulce de leche"],
    ["Frutilla","Strawberry"],
    ["Fileto","Tomato sauce"],
    ["Rosa","Pink sauce"],
    ["Crema","Cream sauce"],
    ["Crema de hongos","Mushroom cream"],
    ["Crema de queso azul","Blue cheese cream"],
    ["Crema de verdeo","Spring onion cream"],
    ["Bolognesa","Bolognese"],
    ["Bravas","Spicy bravas"],
    ["Alioli","Aioli"],
    ["Bebidas sin alcohol","Non-alcoholic drinks"],
    ["Agua mineral sin gas","Still mineral water"],
    ["Agua mineral con gas","Sparkling mineral water"],
    ["Agua saborizada","Flavoured water"],
    ["Limonada con menta y jengibre","Lemonade with mint and ginger"],
    ["Limonada de frutos rojos","Red berry lemonade"],
    ["Limonada de maracuyá","Passion fruit lemonade"],
    ["Vaso","Glass"],
    ["Jarra","Pitcher"],
    ["Postres","Desserts"],
    ["Brownie con helado de americana","Brownie with vanilla ice cream"],
    ["Flan con dulce de leche","Flan with dulce de leche"],
    ["Mousse de chocolate Bien Suizo","Swiss-style chocolate mousse"],
    ["Crumble de manzana","Apple crumble"],
    ["Tiramisú","Tiramisu"],
    ["Banana split","Banana split"],
    ["Bocha de helado","Scoop of ice cream"],
    ["Cheesecake","Cheesecake"],
    ["Postre de estación","Seasonal dessert"],
    ["Crème brûlée","Crème brûlée"],
    ["Volcán de chocolate","Chocolate lava cake"],
    ["Precio a confirmar","Price to be confirmed"],
    ["Todas las categorías","All categories"],

    // Métodos de pago y tarjetas
    ["MEDIOS DE PAGO · LA TASCA & SANTORI","PAYMENT METHODS · LA TASCA & SANTORI"],
    ["Pagá como","Pay however"],
    ["prefieras.","you prefer."],
    ["Tarjetas de crédito y débito · QR · Transferencias · Efectivo","Credit and debit cards · QR · Bank transfers · Cash"],
    ["Medios de pago disponibles en ambos restaurantes","Payment methods available at both restaurants"],

    // Anuncio musical de La Tasca, sábado 21/11
    ["LA TASCA · UNA NOCHE ESPECIAL","LA TASCA · A SPECIAL EVENING"],
    ["Música en vivo","Live music"],
    ["Una noche para encontrarnos, brindar y disfrutar de buena música en el salón de La Tasca. Te esperamos para compartir la mesa y el show.","An evening to meet, raise a glass and enjoy live music at La Tasca. Join us for dinner and the show."],
    ["SÁBADO 21 DE NOVIEMBRE","SATURDAY, NOVEMBER 21"],
    ["22:00 HS","10:00 PM"],
    ["RESERVAR MESA","BOOK A TABLE"],
    ["Maru La Rusa y El Ruso, los músicos de la noche en La Tasca","Maru La Rusa and El Ruso, our live performers at La Tasca"],
    ["Reservar mesa en La Tasca para el sábado 21 de noviembre","Book a table at La Tasca for Saturday, November 21"],
    // Bodegas y vinos
    ["LA TASCA · NUESTRA SELECCIÓN DE VINOS","LA TASCA · OUR WINE SELECTION"],
    ["Bodegas para","Wineries to"],
    ["descubrir.","discover."],
    ["Etiquetas de la Patagonia, Mendoza y otras regiones argentinas que forman parte de nuestra carta.","Wines from Patagonia, Mendoza and other Argentine regions featured on our menu."],
    ["Bodegas y etiquetas presentes en nuestra carta","Wineries and labels featured on our menu"],
    ["Explorá nuestra carta","Explore our menu"],
    ["Ver carta completa de La Tasca, incluidos los vinos","View La Tasca's full menu, including wines"],
    ["© 2026 La Tasca & Santori · Todos los derechos reservados.","© 2026 La Tasca & Santori · All rights reserved."],
    ["Diseño y desarrollo web","Web design and development"],
    ["Créditos del sitio","Website credits"],
    // Verano, pedidos y mapa
    ["Acceso principal por Ruta 40","Main entrance from Route 40"],
    ["ACCESO PRINCIPAL","MAIN ENTRANCE"],
    ["Ingresá por la Ruta 40 (Av. Arrayanes)","Enter from Route 40 (Av. Arrayanes)"],
    ["No ingreses por la calle trasera. El GPS puede indicar ese acceso por error.","Do not enter from the back street. GPS may incorrectly direct you there."],
    ["Ver ubicación y mapa ↓","See location and map ↓"],
    ["Entrada por Ruta 40 · No por la calle trasera","Entrance from Route 40 · Not from the back street"],
    ["La entrada principal está sobre la Ruta 40 (Av. Arrayanes), no por la calle trasera. Si el GPS te lleva atrás, seguí hasta el frente sobre la ruta.","The main entrance is on Route 40 (Av. Arrayanes), not on the back street. If GPS sends you behind the building, continue to the front along the main road."],
    ["IMPORTANTE · ENTRADA POR RUTA 40","IMPORTANT · ENTRANCE FROM ROUTE 40"],
    ["El ingreso es sobre Av. Arrayanes, no por la calle trasera. Si el GPS te indica otro acceso, buscá el frente sobre la ruta.","Enter from Av. Arrayanes, not the back street. If GPS suggests another entrance, look for the front facing the main road."],
    ["Cómo llegar a La Tasca y Santori con Google Maps","Get directions to La Tasca and Santori with Google Maps"],
    ["Ver mapa y horarios más abajo ↓","See map and opening hours below ↓"],
    ["LA TASCA + SANTORI · TAKE AWAY","LA TASCA + SANTORI · TAKEAWAY"],
    ["Tus favoritos,","Your favourites,"],
    ["a tu manera.","your way."],
    ["Explorá las propuestas de ambos restaurantes, elegí tus platos y armá tu pedido para enviarlo por WhatsApp.","Explore both restaurants, choose your dishes and build an order to send via WhatsApp."],
    ["ARMÁ TU PEDIDO","BUILD YOUR ORDER"],
    ["Armá tu pedido Take Away de La Tasca y Santori","Build your takeaway order from La Tasca and Santori"],
    ["TEMPORADA DE VERANO · NOVIEMBRE 2026 — FEBRERO 2027","SUMMER SEASON · NOVEMBER 2026 — FEBRUARY 2027"],
    ["El verano se vive","Summer is best enjoyed"],
    ["al aire libre.","outdoors."],
    ["Nos estamos preparando para una nueva temporada en Villa La Angostura. Vení a disfrutar de nuestro deck, el paisaje patagónico y una buena mesa para compartir.","We're preparing for a new season in Villa La Angostura. Come enjoy our outdoor deck, Patagonian scenery and a great meal together."],
    ["Consultá por el deck","Ask about our deck"],
    ["Imagen ilustrativa inspirada en el entorno patagónico.","Illustrative image inspired by the Patagonian landscape."],
    ["Encontranos en el mapa","Find us on the map"],
    ["Mapa de ubicación de La Tasca y Santori","Location map for La Tasca and Santori"],
    ["Mapa de La Tasca y Santori, Av. Arrayanes 6155, Villa La Angostura","Map of La Tasca and Santori, Av. Arrayanes 6155, Villa La Angostura"],



    // Homepage photo-first redesign and authentic salon gallery
    ["ARMAR PEDIDO TAKE AWAY ↗","BUILD A TAKEAWAY ORDER ↗"],
    ["La calidez de nuestros espacios","The warmth of our spaces"],
    ["Descubrí el salón de La Tasca y la atmósfera de Santori: madera, luz cálida y sabores de la Patagonia.","Discover La Tasca's dining room and Santori's atmosphere: natural wood, warm lights and Patagonian flavours."],
    ["Un salón para quedarse","A dining room to savour"],
    ["La calidez de la madera y el espíritu de Villa La Angostura.","Warm timber interiors and the spirit of Villa La Angostura."],
    ["Un ambiente diferente","A distinctive atmosphere"],
    ["La experiencia Nikkei, arriba en la cabaña.","The Nikkei experience, upstairs in the cabin."],
    ["Nuestra cocina, en cada detalle.","Our cuisine, down to every detail."],
    ["Vinos y encuentros","Wine and good company"],
    ["Una mesa para compartir.","A table worth sharing."],
    ["Sabor y presentación.","Flavour and presentation."],
    ["Más fotografías de nuestros espacios:","More photos of our restaurants:"],
    ["Más fotografías en Instagram","More photographs on Instagram"],
    ["Instagram La Tasca ↗","La Tasca on Instagram ↗"],
    ["Instagram Santori ↗","Santori on Instagram ↗"],
    ["Opiniones resumidas · Google Maps y Tripadvisor · Junio–septiembre 2026","Review summaries · Google Maps and Tripadvisor · June–September 2026"],
    // Reviews carousel: static headers, labels and methodology disclaimer
    ["La experiencia, contada por quienes nos visitan","What our guests are saying"],
    ["Sabores que se recuerdan, momentos para compartir y personas que nos eligen. Conocé algunas experiencias de nuestros visitantes.","Memorable flavours, moments to share and guests who choose us. Explore some of their experiences."],
    ["Resúmenes de opiniones, no citas textuales. Relevamiento del 15/06 al 15/09/2026. Las reseñas de Google Maps fueron consultadas mediante un índice público; las de Tripadvisor, en la plataforma. Solo se muestran estrellas individuales documentadas.","Review summaries, not verbatim quotations. Research period: June 15 to September 15, 2026. Google Maps reviews were checked via a public index; Tripadvisor reviews on its platform. Individual star ratings are displayed only when documented."],
    ["Opinión de un visitante","Guest review"],
    ["Controles de opiniones","Review controls"],
    ["Seleccionar opinión","Select a review"],
    ["Opinión anterior","Previous review"],["Siguiente opinión","Next review"],
    ["VER MÁS OPINIONES ↗","MORE REVIEWS ↗"],
    ["5 de 5 estrellas","5 out of 5 stars"],
    ["Un reconocimiento a nuestra experiencia","An award for our guest experience"],
    // Accessibility labels and interaction feedback
    ["Acceso directo a las cartas completas","Quick access to full menus"],
    ["Carrito único Take Away para La Tasca y Santori","One takeaway cart for La Tasca and Santori"],
    ["Dónde se encuentra cada restaurante","Where to find each restaurant"],
    ["Santori arriba y La Tasca en planta baja","Santori upstairs and La Tasca on the ground floor"],
    ["Ver carta de La Tasca","View La Tasca menu"],["Ver carta de Santori","View Santori menu"],
    ["Armar pedido Take Away de La Tasca","Build a La Tasca takeaway order"],
    ["Armar pedido Take Away de Santori","Build a Santori takeaway order"],
    ["Contactar La Tasca por WhatsApp","Contact La Tasca via WhatsApp"],
    ["Contactar Santori por WhatsApp","Contact Santori via WhatsApp"],
    ["Ver Instagram de La Tasca","View La Tasca Instagram"],["Ver Instagram de Santori","View Santori Instagram"],
    ["Cómo llegar a La Tasca y Santori","Directions to La Tasca and Santori"],
    ["Reservas y pedidos de La Tasca por WhatsApp","La Tasca reservations and orders via WhatsApp"],
    ["Reservas y pedidos de Santori por WhatsApp","Santori reservations and orders via WhatsApp"],
    ["Presentación de las cartas","Introducing the menus"],
    ["Seleccionar restaurante","Select a restaurant"],
    ["Carta digital tipo libro","Digital book-style menu"],
    ["Mostrar el libro abierto","Show open-book view"],
    ["Mostrar una página grande","Show one larger page"],
    ["Ver carta en pantalla completa","View menu in full screen"],
    ["Páginas de la carta","Menu pages"],
    ["Platos disponibles para solicitar","Dishes available to order"],
    ["Ver cartas completas de La Tasca y Santori","View full La Tasca and Santori menus"],
    ["Resumen del pedido","Order summary"],
    ["Ej.: 2","e.g. 2"],
    ["Tu pedido está vacío. Agregá platos de La Tasca, Santori o ambos.","Your cart is empty. Add dishes from La Tasca, Santori or both."],
    ["Preparando las páginas…","Preparing pages…"],["Preparando la página…","Preparing page…"],
    ["La vista tipo libro no está disponible.","The book-style viewer is unavailable."],
    ["La vista tipo libro no está disponible. Abrir el PDF original ↗","The book-style viewer is unavailable. Open the original PDF ↗"],
    ["Página","Page"],["Hoja","Page"],
    // Shared navigation
    ["← Volver al inicio","← Back to home"],["← VOLVER AL INICIO","← BACK TO HOME"],
    ["VER CARTAS COMPLETAS ↗","VIEW FULL MENUS ↗"],["Ver carta","View menu"],["Ver carta completa","View full menu"],
    ["Ver carta tipo libro ↗","View digital menu ↗"],["Ver PDF ↗","View PDF ↗"],
    ["VER CARTA ↗","VIEW MENU ↗"],["VER CARTA LA TASCA","VIEW LA TASCA MENU"],["VER CARTA SANTORI","VIEW SANTORI MENU"],
    ["ARMAR PEDIDO TAKE AWAY · LA TASCA + SANTORI ↗","ORDER TAKEAWAY · LA TASCA + SANTORI ↗"],
    ["Armar pedido Take Away","Build a takeaway order"],["🛍 Armar pedido Take Away ↗","Build a takeaway order ↗"],
    ["Elegí tus platos y envialos por WhatsApp","Choose your dishes and send them via WhatsApp"],
    ["Reservas y pedidos","Reservations and orders"],["Reservas y pedidos por WhatsApp","Reservations and orders via WhatsApp"],
    ["Reservas · Take Away","Reservations · Takeaway"],["WhatsApp","WhatsApp"],
    ["Consultas y reservas ↗","Enquiries and reservations ↗"],["Consultar reserva ↗","Enquire about reservations ↗"],["Reservar ↗","Reserve ↗"],
    ["Contactanos","Contact us"],["Visitanos","Visit us"],["Cómo llegar","Get directions"],
    ["Ubicación · Horarios","Location · Opening hours"],["Horarios","Opening hours"],["Todos los días","Every day"],
    ["Planta baja","Ground floor"],["Planta baja · PB","Ground floor"],["PB · Planta baja","Ground floor"],
    ["Arriba · En la cabaña","Upstairs · In the cabin"],["Arriba, en la cabaña","Upstairs, in the cabin"],
    ["· Arriba, en la cabaña","· Upstairs, in the cabin"],["· Planta baja","· Ground floor"],
    ["La Tasca · Planta baja","La Tasca · Ground floor"],
    ["Santori · Arriba, en la cabaña","Santori · Upstairs, in the cabin"],
    ["Planta baja · Villa La Angostura","Ground floor · Villa La Angostura"],
    ["Arriba, en la cabaña · Villa La Angostura","Upstairs in the cabin · Villa La Angostura"],
    ["La Tasca · planta baja | Santori · arriba, en la cabaña · Av. Arrayanes 6155, Villa La Angostura","La Tasca · ground floor | Santori · upstairs in the cabin · Av. Arrayanes 6155, Villa La Angostura"],
    ["La Tasca · Planta baja | Santori · Arriba, en la cabaña · Av. Arrayanes 6155","La Tasca · ground floor | Santori · upstairs in the cabin · Av. Arrayanes 6155"],
    ["Todos los pedidos se retiran en La Tasca.","All orders are collected at La Tasca."],
    ["Retiro de todos los pedidos: La Tasca.","Collect all orders at La Tasca."],
    ["La Tasca + Santori","La Tasca + Santori"],

    // Home page
    ["Gastronomía y encuentros en la Patagonia","Food and unforgettable moments in Patagonia"],
    ["Descubrí nuestras propuestas ↓","Discover our restaurants ↓"],
    ["Un mismo lugar · Dos experiencias","One location · Two experiences"],
    ["¿Dónde está cada uno?","Where can you find each restaurant?"],
    ["Nos encontrás en la misma dirección.","You'll find us at the same address."],
    ["Santori está arriba, en la cabaña.","Santori is upstairs, in the cabin."],
    ["La Tasca está abajo, en planta baja.","La Tasca is downstairs, on the ground floor."],
    ["Elegí el restaurante que buscás y descubrí su carta.","Choose your restaurant and explore its menu."],
    ["ARRIBA","UPSTAIRS"],["ABAJO","DOWNSTAIRS"],
    ["En la cabaña · Nivel superior","In the cabin · Upper level"],
    ["Sushi Nikkei. Para disfrutar de Santori, subí a la cabaña.","Nikkei sushi. Head up to the cabin to enjoy Santori."],
    ["MISMO EDIFICIO · AV. ARRAYANES 6155","SAME BUILDING · AV. ARRAYANES 6155"],
    ["Cocina, vinos y Patagonia. La Tasca te recibe en planta baja.","Cuisine, wine and Patagonia. Find La Tasca on the ground floor."],
    ["Dos experiencias","Two dining experiences"],
    ["Cocina, producto y experiencia gastronómica en Villa La Angostura. Descubrí nuestras cartas y contactanos directamente para reservas, pedidos y consultas.","Great ingredients, delicious food and memorable dining in Villa La Angostura. Explore our menus and contact us for reservations, orders and enquiries."],
    ["Cocina · Vinos · Patagonia","Cuisine · Wine · Patagonia"],
    ["Una propuesta gastronómica para disfrutar, compartir y descubrir sabores en un entorno cálido, con identidad patagónica y una vista única.","A welcoming dining experience where you can share meals and discover Patagonian flavours in a unique setting."],
    ["Menú completo de La Tasca","Full La Tasca menu"],["Menú completo de Santori","Full Santori menu"],
    ["Sushi Nikkei en una propuesta donde producto, técnica y presentación se encuentran para ofrecer una experiencia fresca, atractiva y con identidad.","A fresh and distinctive Nikkei sushi experience bringing together outstanding ingredients, technique and presentation."],
    ["Seguinos en @latascavla","Follow us @latascavla"],
    ["Seguinos en @santoriangostura","Follow us @santoriangostura"],
    ["Sabores patagónicos","Patagonian flavours"],
    ["Producto, sabor e identidad patagónica en una propuesta pensada para disfrutar Villa La Angostura desde la mesa.","Discover the flavours and character of Patagonia through La Tasca's cuisine."],
    ["Salón & paisaje","Dining room & scenery"],
    ["Madera, nieve y el espíritu de Villa La Angostura.","Wood, snow and the spirit of Villa La Angostura."],
    ["Producto, técnica, detalle y presentación.","Ingredients, technique, detail and presentation."],
    ["Reconocimiento","Recognition"],
    ["La experiencia también se comparte","Experiences worth sharing"],
    ["El reconocimiento de quienes nos visitan forma parte de la historia de La Tasca.","Guest appreciation is part of La Tasca's story."],
    ["Un reconocimiento que celebra las experiencias y opiniones compartidas por nuestros visitantes.","An award celebrating the experiences and reviews shared by our guests."],
    ["La Tasca y Santori comparten dirección.","La Tasca and Santori share the same address."],
    ["La Tasca está en planta baja","La Tasca is on the ground floor"],
    ["y","and"],["Santori, arriba en la cabaña.","Santori is upstairs in the cabin."],
    ["Consultanos por WhatsApp para tu reserva.","Message us on WhatsApp to make a reservation."],
    ["Entre lagos, bosques y sabores","Among lakes, forests and flavours"],
    ["Entre paisaje, producto y encuentros, La Tasca y Santori proponen una experiencia para disfrutar Villa La Angostura desde la mesa.","Enjoy the scenery, local ingredients and welcoming atmosphere of Villa La Angostura at La Tasca and Santori."],
    ["Elegí La Tasca o Santori y escribinos directamente para reservas, disponibilidad, pedidos y consultas.","Choose La Tasca or Santori and contact us directly for reservations, availability, orders and enquiries."],

    // Digital menu reader
    ["Villa La Angostura · Dos restaurantes · Un mismo lugar","Villa La Angostura · Two restaurants · One location"],
    ["Elegí tu experiencia.","Choose your dining experience."],
    ["Recorré nuestra carta como un libro: pasá las páginas con las flechas o deslizá el dedo. Dos espacios diferentes en el mismo edificio.","Browse our menus like a book: use the arrows or swipe to turn pages. Two distinct dining spaces in the same building."],
    ["¿Dónde vas a comer?","Where would you like to eat?"],
    ["La Tasca está abajo, en planta baja. Para encontrar Santori, subí a la cabaña. Ambas propuestas comparten dirección.","La Tasca is downstairs on the ground floor. To find Santori, head upstairs to the cabin. Both restaurants share the same address."],
    ["Libro abierto","Open book"],["Una página","Single page"],
    ["⛶ Pantalla completa","⛶ Full screen"],["✕ Salir de pantalla completa","✕ Exit full screen"],
    ["Abriendo la carta…","Opening menu…"],["← Anterior","← Previous"],["Siguiente →","Next →"],
    ["Preparando páginas…","Preparing pages…"],["Deslizá para pasar","Swipe to turn pages"],
    ["Deslizá para pasar de página","Swipe to turn pages"],
    ["Para leer la carta sin JavaScript:","To read the menu without JavaScript:"],
    ["Carta La Tasca","La Tasca menu"],["Carta Santori","Santori menu"],
    ["Consultar reserva ↗","Enquire about a reservation ↗"],
    ["Villa La Angostura · Gastronomía","Villa La Angostura · Dining"],
    ["Preparando carta…","Preparing menu…"],
    ["Abrir el PDF original ↗","Open original PDF ↗"],
    ["No pudimos mostrar la carta en este momento.","We couldn't display the menu right now."],

    // Shopping
    ["Villa La Angostura · Pedidos Take Away","Villa La Angostura · Takeaway orders"],
    ["Armá tu pedido.","Build your order."],
    ["Encontrá platos de los dos restaurantes con un solo buscador y agregalos a tu pedido.","Find dishes from both restaurants in one search and add them to your order."],
    ["Buscá","Search"],["juntos. Todos los pedidos se retiran en La Tasca.","together. All orders are collected at La Tasca."],
    ["Elegí tus platos","Choose your dishes"],
    ["La Tasca + Santori · Catálogo unificado","La Tasca + Santori · Combined menu"],
    ["Platos y precios sujetos a confirmación por WhatsApp. Sin cobros online.","Dishes, availability and prices are confirmed via WhatsApp. No online payments."],
    ["Buscá en ambas cartas. Cada plato indica su restaurante.","Search both menus. Each dish shows its restaurant."],
    ["Ver mi pedido (","View my order ("],
    ["Tu pedido","Your order"],["Un solo carrito · La Tasca + Santori","One cart · La Tasca + Santori"],
    ["La Tasca + Santori · Pedido único","La Tasca + Santori · One order"],
    ["Unidades seleccionadas","Selected items"],
    ["Completar pedido","Complete your order"],
    ["Tu nombre *","Your name *"],["Horario de retiro deseado","Preferred collection time"],
    ["Palitos y salsas: ¿para cuántas personas? *","Chopsticks and sauces: for how many people? *"],
    ["Indicá 0 si no necesitás palitos ni salsas.","Enter 0 if you don't need chopsticks or sauces."],
    ["Observaciones del pedido","Order notes"],
    ["ENVIAR PEDIDO A WHATSAPP","SEND ORDER VIA WHATSAPP"],
    ["Se abrirá WhatsApp con tu pedido preparado. Revisalo y tocá enviar. Retirá en La Tasca; el local confirma disponibilidad y precio. Avisá si tenés alergias.","WhatsApp will open with your order ready. Review it and tap Send. Collect at La Tasca; the restaurant will confirm availability and prices. Let us know about allergies."],
    ["Completar pedido ·","Complete order ·"],
    ["Todas las categorías","All categories"],
    ["Precio a confirmar","Price to be confirmed"],
    ["Plato a consultar con el restaurante","Ask the restaurant for details"],
    ["No encontramos platos con ese término en las dos cartas. Podés indicarnos tu consulta en observaciones.","No matching dishes were found on either menu. You can include your enquiry in the order notes."],
    ["Tu carrito está vacío. Agregá platos de La Tasca, Santori o ambos.","Your cart is empty. Add dishes from La Tasca, Santori or both."],
    ["Primero elegí al menos un plato.","Please select at least one dish."],
    ["Escribí tu nombre.","Please enter your name."],
    ["Indicá para cuántas personas querés palitos y salsas (0 si no necesitás).","Enter how many people need chopsticks and sauces (0 if none)."],
    ["Buscar en ambos restaurantes (ej.: acevichado)","Search both restaurants (e.g. acevichado)"],
    ["Ej.: 21:00 / A coordinar","e.g. 9:00 pm / To be arranged"],
    ["Nombre para el pedido","Name for your order"],
    ["Ej.: sin picante, indicaciones de preparación, alergias (confirmar con el local)","e.g. no spice, preparation notes, allergies (check with the restaurant)"],
    ["Buscar platos de La Tasca y Santori","Search La Tasca and Santori dishes"],
    ["Filtrar por categoría","Filter by category"],["Todos","All"],

    // Category names (ES original is used internally for filtering and WhatsApp)
    ["Entradas","Starters"],["Ensaladas","Salads"],
    ["Pescados y mariscos","Fish & seafood"],["Carnes","Meat"],
    ["Risottos","Risottos"],["Pastas","Pasta"],["Guarniciones","Side dishes"],["Infantil","Kids' menu"],
    ["Ceviches","Ceviches"],["Rolls · 10 piezas","Rolls · 10 pieces"],
    ["Combinados","Assorted sushi"],["Sashimis","Sashimi"],["Nigiris · 2 piezas","Nigiri · 2 pieces"],

    // Product names from the two actual shopping catalogues
    ["Sopa del día","Soup of the day"],["Langostinos con alioli","Prawns with aioli"],
    ["Langostinos al ajillo","Garlic prawns"],["Papas al horno","Roasted potatoes"],
    ["Chipirones con alioli","Baby squid with aioli"],["Tostón de trucha curada","Cured trout toast"],
    ["Provoleta al orégano","Grilled provolone with oregano"],["Provoleta La Tasca","La Tasca grilled provolone"],
    ["Rabas grilladas con alioli","Grilled squid rings with aioli"],
    ["Mix de mariscos con alioli","Mixed seafood with aioli"],["Tortilla de papa","Spanish-style potato omelette"],
    ["Ensalada patagónica","Patagonian salad"],["Ensalada César con pollo","Chicken Caesar salad"],
    ["Ensalada César con langostinos","Prawn Caesar salad"],["Ensalada La Tasca","La Tasca salad"],
    ["Filet de trucha","Trout fillet"],["Salmón rosado con aceite de coco","Pink salmon with coconut oil"],
    ["Arroz con mariscos","Seafood rice"],["Tapeo degustación para 1","Tapas tasting for one"],
    ["Tapeo degustación para 2","Tapas tasting for two"],["Lomo","Beef tenderloin"],
    ["Ojo de bife","Ribeye steak"],["Cordero La Tasca a 120°","Slow-cooked La Tasca lamb"],
    ["Risotto de hongos","Mushroom risotto"],["Risotto de lomo","Beef tenderloin risotto"],
    ["Risotto de trucha","Trout risotto"],["Risotto de langostinos","Prawn risotto"],
    ["Risotto de pollo","Chicken risotto"],["Risotto de vegetales","Vegetable risotto"],
    ["Risotto de frutos de mar","Seafood risotto"],["Sorrentinos de jamón y queso","Ham & cheese stuffed pasta"],
    ["Sorrentinos de verdura","Vegetable stuffed pasta"],["Sorrentinos de trucha","Trout stuffed pasta"],
    ["Sorrentinos de cordero","Lamb stuffed pasta"],["Sorrentinos de ciervo","Venison stuffed pasta"],
    ["Spaghetti","Spaghetti"],["Spaghetti con crema de verdeo y langostinos","Spaghetti with spring onion cream and prawns"],
    ["Tallarines con frutos de mar","Seafood tagliatelle"],["Ñoquis","Gnocchi"],
    ["Arroz blanco","White rice"],["Puré de papas","Mashed potatoes"],
    ["Papines","Baby potatoes"],["Vegetales grillados","Grilled vegetables"],
    ["Menú infantil de pollo con puré","Kids' chicken with mash"],
    ["Menú infantil de spaghetti fileto / rosa","Kids' spaghetti with tomato or pink sauce"],
    ["Ceviche clásico","Classic ceviche"],["Ceviche Nikkei","Nikkei ceviche"],
    ["Ceviche mixto","Mixed seafood ceviche"],
    ["Tiraditos · 12 piezas","Tiraditos · 12 pieces"],["Furai · 5 piezas","Furai · 5 pieces"],
    ["Tiradito de salmón","Salmon tiradito"],["Salmón con salsa de maracuyá y crocante de batata","Salmon with passion fruit sauce and crispy sweet potato"],
    ["Philadelphia","Philadelphia"],["Langostinos","Prawns"],["Furai de langostinos","Crispy prawn roll"],
    ["Furai de salmón","Crispy salmon roll"],["Veggie","Veggie"],
    ["Acevichado","Acevichado"],["Dos salmones","Double salmon"],
    ["Tropical","Tropical"],["Avocado","Avocado"],["Parma","Parma"],
    ["Combinado 30 piezas","30-piece sushi assortment"],
    ["Combinado premium 35 piezas","35-piece premium sushi assortment"],
    ["Combinado premium 45 piezas","45-piece premium sushi assortment"],
    ["Combinado 50 piezas","50-piece sushi assortment"],
    ["Sashimi de langostinos","Prawn sashimi"],["Sashimi de salmón","Salmon sashimi"],
    ["Sashimi de atún rojo","Bluefin tuna sashimi"],["Sashimi de pulpo español","Spanish octopus sashimi"],
    ["Nigiri veggie","Vegetarian nigiri"],["Nigiri parma","Parma nigiri"],
    ["Nigiri argento","Argento nigiri"],["Nigiri de langostino","Prawn nigiri"],
    ["Nigiri de salmón","Salmon nigiri"],["Nigiri gunkan","Gunkan nigiri"],
    ["Nigiri de atún rojo","Bluefin tuna nigiri"],["Nigiri de pulpo español","Spanish octopus nigiri"],

    // Product descriptions / customisation
    ["Consultar variedad","Ask about today's variety"],["Bravas o alioli","Spicy bravas sauce or aioli"],
    ["Cherry y aceitunas negras","Cherry tomatoes and black olives"],
    ["Trucha gravlax, verdes y semillas","Cured trout, mixed greens and seeds"],
    ["Rúcula, peras, queso azul y nueces","Rocket, pears, blue cheese and walnuts"],
    ["Consultar presentación","Ask about the selection"],["Desmenuzado, con papines","Pulled lamb with baby potatoes"],
    ["Salsa a confirmar","Choose your sauce"],["Consultar disponibilidad y guarnición","Check availability and side dish"],
    ["Consultar disponibilidad","Check availability"],["Lenguado y leche de tigre","Sole and tiger's milk"],
    ["Salmón, palta, salsa Nikkei","Salmon, avocado and Nikkei sauce"],
    ["Pulpo, langostinos y lenguado","Octopus, prawns and sole"],
    ["Salmón, queso Philadelphia y palta","Salmon, cream cheese and avocado"],
    ["Langostino, queso Philadelphia y palta","Prawn, cream cheese and avocado"],
    ["Palta, vegetales y emulsión de almendras","Avocado, vegetables and almond emulsion"],
    ["Langostino, palta y salsa acevichada","Prawn, avocado and ceviche-style sauce"],
    ["Tartar de salmón y salsa Nikkei","Salmon tartare and Nikkei sauce"],
    ["Langostino, mango y maracuyá","Prawn, mango and passion fruit"],
    ["Langostino, Philadelphia y palta","Prawn, cream cheese and avocado"],
    ["Langostino, pesca blanca, vieiras y parmesano","Prawn, white fish, scallops and Parmesan"],
    ["A elección del sushiman","Chef's selection"],
    ["Rolls, sashimis y nigiris","Rolls, sashimi and nigiri"],
    ["Rolls, nigiris, tiraditos y sashimis","Rolls, nigiri, tiradito and sashimi"],
    ["Lenguado y parmesano","Sole and Parmesan"],
    ["Lomo y manteca oriental","Beef tenderloin and oriental butter"],
    ["Salmón y huevo de codorniz","Salmon and quail egg"]
  ];

  const dictionary = new Map(PAIRS.map(([es,en])=>[normalize(es),en]));
  const DICTIONARY_PT = new Map([
    // Take Away 2026: produtos e opções
    ["Elegí un restaurante o buscá por nombre. Cada plato indica de qué cocina sale.","Escolha um restaurante ou pesquise pelo nome. Cada prato indica sua cozinha."],
    ["Elegí tus platos y sus opciones. Recibimos el pedido por WhatsApp; disponibilidad y precios a confirmar. No se cobra online.","Escolha seus pratos e opções. Recebemos pedidos pelo WhatsApp; disponibilidade e preços sujeitos à confirmação. Sem pagamento online."],
    ["Ambos restaurantes","Ambos os restaurantes"],
    ["¿Necesitás palitos y salsa de soja?","Precisa de hashis e molho de soja?"],
    ["Opcional y solo para sushi de Santori. Si no los pedís, no se agregan.","Opcional, somente para sushi do Santori. Nada é incluído sem solicitação."],
    ["¿Para cuántas personas?","Para quantas pessoas?"],
    ["Especiales del salón","Especiais da casa"],
    ["Rabas panko","Lulas empanadas no panko"],
    ["Langostinos rebozados","Camarões empanados"],
    ["Especial informado por salón. Disponibilidad a confirmar","Especial sujeito à disponibilidade"],
    ["Sugerencias del chef","Sugestões do chef"],
    ["Pulpo","Polvo"],
    ["Merluza negra","Merluza-negra"],
    ["Consultar presentación y disponibilidad","Consultar preparo e disponibilidade"],
    ["Vieiras","Vieiras"],
    ["Mariscos al fuego","Frutos do mar na manteiga"],
    ["Manteca oriental y parmesano gratinado","Manteiga oriental e parmesão gratinado"],
    ["Calamar, langostinos y pulpo con manteca oriental","Lula, camarão e polvo com manteiga oriental"],
    ["Tiradito shiromi","Tiradito de peixe branco"],
    ["Tiradito de atún rojo","Tiradito de atum vermelho"],
    ["Tiradito de pulpo español","Tiradito de polvo espanhol"],
    ["Menú infantil · Milanesa de pollo con puré","Menu infantil · Frango à milanesa com purê"],
    ["Menú infantil · Spaghetti","Menu infantil · Espaguete"],
    ["Incluye una bebida y una bocha de helado a elección","Inclui uma bebida e uma bola de sorvete"],
    ["Incluye salsa a elección, bebida y una bocha de helado","Inclui molho à escolha, bebida e uma bola de sorvete"],
    ["Bebida incluida","Bebida incluída"],
    ["Bocha de helado incluida","Bola de sorvete incluída"],
    ["Guarnición","Acompanhamento"],
    ["Preparación","Preparo"],
    ["Salsa a elección","Molho à escolha"],
    ["Salsa","Molho"],
    ["Sabor del helado","Sabor do sorvete"],
    ["Presentación","Apresentação"],
    ["Elegir opción…","Escolha uma opção…"],
    ["Arroz blanco","Arroz branco"],
    ["Puré de papas","Purê de batatas"],
    ["Papas al horno","Batatas assadas"],
    ["Papines","Batatinhas"],
    ["Vegetales grillados","Legumes grelhados"],
    ["Agua sin gas","Água sem gás"],
    ["Agua con gas","Água com gás"],
    ["Gaseosa de la carta","Refrigerante do cardápio"],
    ["Americana","Creme"],
    ["Chocolate","Chocolate"],
    ["Dulce de leche","Doce de leite"],
    ["Frutilla","Morango"],
    ["Fileto","Molho de tomate"],
    ["Rosa","Molho rosé"],
    ["Crema","Creme"],
    ["Crema de hongos","Creme de cogumelos"],
    ["Crema de queso azul","Creme de queijo azul"],
    ["Crema de verdeo","Creme de cebolinha"],
    ["Bolognesa","Bolonhesa"],
    ["Bravas","Picantes"],
    ["Alioli","Aioli"],
    ["Bebidas sin alcohol","Bebidas sem álcool"],
    ["Agua mineral sin gas","Água mineral sem gás"],
    ["Agua mineral con gas","Água mineral com gás"],
    ["Agua saborizada","Água saborizada"],
    ["Limonada con menta y jengibre","Limonada com hortelã e gengibre"],
    ["Limonada de frutos rojos","Limonada de frutas vermelhas"],
    ["Limonada de maracuyá","Limonada de maracujá"],
    ["Vaso","Copo"],
    ["Jarra","Jarra"],
    ["Postres","Sobremesas"],
    ["Brownie con helado de americana","Brownie com sorvete de creme"],
    ["Flan con dulce de leche","Pudim com doce de leite"],
    ["Mousse de chocolate Bien Suizo","Mousse de chocolate estilo suíço"],
    ["Crumble de manzana","Crumble de maçã"],
    ["Tiramisú","Tiramisù"],
    ["Banana split","Banana split"],
    ["Bocha de helado","Bola de sorvete"],
    ["Cheesecake","Cheesecake"],
    ["Postre de estación","Sobremesa da estação"],
    ["Crème brûlée","Crème brûlée"],
    ["Volcán de chocolate","Petit gâteau"],
    ["Precio a confirmar","Preço a confirmar"],
    ["Todas las categorías","Todas as categorias"],

    // Métodos de pagamento
    ["MEDIOS DE PAGO · LA TASCA & SANTORI","FORMAS DE PAGAMENTO · LA TASCA & SANTORI"],
    ["Pagá como","Pague como"],
    ["prefieras.","preferir."],
    ["Tarjetas de crédito y débito · QR · Transferencias · Efectivo","Cartões de crédito e débito · QR · Transferências · Dinheiro"],
    ["Medios de pago disponibles en ambos restaurantes","Formas de pagamento disponíveis nos dois restaurantes"],

    // Música ao vivo no La Tasca, sábado 21/11
    ["LA TASCA · UNA NOCHE ESPECIAL","LA TASCA · UMA NOITE ESPECIAL"],
    ["Música en vivo","Música ao vivo"],
    ["Una noche para encontrarnos, brindar y disfrutar de buena música en el salón de La Tasca. Te esperamos para compartir la mesa y el show.","Uma noite para nos encontrar, brindar e aproveitar boa música no salão do La Tasca. Esperamos você para jantar e curtir o show."],
    ["SÁBADO 21 DE NOVIEMBRE","SÁBADO, 21 DE NOVEMBRO"],
    ["22:00 HS","22H"],
    ["RESERVAR MESA","RESERVAR MESA"],
    ["Maru La Rusa y El Ruso, los músicos de la noche en La Tasca","Maru La Rusa e El Ruso, os músicos da noite no La Tasca"],
    ["Reservar mesa en La Tasca para el sábado 21 de noviembre","Reservar mesa no La Tasca para sábado, 21 de novembro"],
    // Bodegas y vinos
    ["LA TASCA · NUESTRA SELECCIÓN DE VINOS","LA TASCA · NOSSA SELEÇÃO DE VINHOS"],
    ["Bodegas para","Vinícolas para"],
    ["descubrir.","descobrir."],
    ["Etiquetas de la Patagonia, Mendoza y otras regiones argentinas que forman parte de nuestra carta.","Vinhos da Patagônia, Mendoza e outras regiões argentinas presentes em nossa carta."],
    ["Bodegas y etiquetas presentes en nuestra carta","Vinícolas e rótulos presentes em nossa carta"],
    ["Explorá nuestra carta","Explore nosso cardápio"],
    ["Ver carta completa de La Tasca, incluidos los vinos","Ver cardápio completo do La Tasca, incluindo os vinhos"],
    ["© 2026 La Tasca & Santori · Todos los derechos reservados.","© 2026 La Tasca & Santori · Todos os direitos reservados."],
    ["Diseño y desarrollo web","Design e desenvolvimento web"],
    ["Créditos del sitio","Créditos do site"],
    // Verão, pedidos e mapa
    ["Acceso principal por Ruta 40","Entrada principal pela Ruta 40"],
    ["ACCESO PRINCIPAL","ENTRADA PRINCIPAL"],
    ["Ingresá por la Ruta 40 (Av. Arrayanes)","Entre pela Ruta 40 (Av. Arrayanes)"],
    ["No ingreses por la calle trasera. El GPS puede indicar ese acceso por error.","Não entre pela rua dos fundos. O GPS pode indicar esse acesso por engano."],
    ["Ver ubicación y mapa ↓","Ver localização e mapa ↓"],
    ["Entrada por Ruta 40 · No por la calle trasera","Entrada pela Ruta 40 · Não pela rua dos fundos"],
    ["La entrada principal está sobre la Ruta 40 (Av. Arrayanes), no por la calle trasera. Si el GPS te lleva atrás, seguí hasta el frente sobre la ruta.","A entrada principal fica na Ruta 40 (Av. Arrayanes), não na rua dos fundos. Se o GPS levar você para trás, continue até a frente pela rodovia."],
    ["IMPORTANTE · ENTRADA POR RUTA 40","IMPORTANTE · ENTRADA PELA RUTA 40"],
    ["El ingreso es sobre Av. Arrayanes, no por la calle trasera. Si el GPS te indica otro acceso, buscá el frente sobre la ruta.","A entrada fica na Av. Arrayanes, não na rua dos fundos. Se o GPS indicar outro acesso, procure a fachada voltada para a rodovia."],
    ["Cómo llegar a La Tasca y Santori con Google Maps","Como chegar ao La Tasca e Santori pelo Google Maps"],
    ["Ver mapa y horarios más abajo ↓","Veja o mapa e os horários abaixo ↓"],
    ["LA TASCA + SANTORI · TAKE AWAY","LA TASCA + SANTORI · PARA RETIRADA"],
    ["Tus favoritos,","Seus favoritos,"],
    ["a tu manera.","do seu jeito."],
    ["Explorá las propuestas de ambos restaurantes, elegí tus platos y armá tu pedido para enviarlo por WhatsApp.","Explore os dois restaurantes, escolha seus pratos e monte seu pedido para enviar pelo WhatsApp."],
    ["ARMÁ TU PEDIDO","FAÇA SEU PEDIDO"],
    ["Armá tu pedido Take Away de La Tasca y Santori","Faça seu pedido para retirada do La Tasca e Santori"],
    ["TEMPORADA DE VERANO · NOVIEMBRE 2026 — FEBRERO 2027","TEMPORADA DE VERÃO · NOVEMBRO 2026 — FEVEREIRO 2027"],
    ["El verano se vive","O verão é melhor"],
    ["al aire libre.","ao ar livre."],
    ["Nos estamos preparando para una nueva temporada en Villa La Angostura. Vení a disfrutar de nuestro deck, el paisaje patagónico y una buena mesa para compartir.","Estamos nos preparando para uma nova temporada em Villa La Angostura. Venha aproveitar nosso deck ao ar livre, a paisagem patagônica e uma ótima refeição."],
    ["Consultá por el deck","Consulte sobre nosso deck"],
    ["Imagen ilustrativa inspirada en el entorno patagónico.","Imagem ilustrativa inspirada na paisagem patagônica."],
    ["Encontranos en el mapa","Encontre-nos no mapa"],
    ["Mapa de ubicación de La Tasca y Santori","Mapa de localização de La Tasca e Santori"],
    ["Mapa de La Tasca y Santori, Av. Arrayanes 6155, Villa La Angostura","Mapa do La Tasca e Santori, Av. Arrayanes 6155, Villa La Angostura"],

// Navegação, localização, galeria e opiniões
    ["ARMAR PEDIDO TAKE AWAY ↗","FAZER PEDIDO PARA RETIRADA ↗"],
    ["ARMAR PEDIDO TAKE AWAY · LA TASCA + SANTORI ↗","FAZER PEDIDO PARA RETIRADA · LA TASCA + SANTORI ↗"],
    ["La calidez de nuestros espacios","O aconchego dos nossos ambientes"],
    ["Descubrí el salón de La Tasca y la atmósfera de Santori: madera, luz cálida y sabores de la Patagonia.","Conheça o salão do La Tasca e a atmosfera do Santori: madeira, luz acolhedora e sabores da Patagônia."],
    ["Un salón para quedarse","Um salão para aproveitar sem pressa"],
    ["La calidez de la madera y el espíritu de Villa La Angostura.","O aconchego da madeira e o espírito de Villa La Angostura."],
    ["Un ambiente diferente","Um ambiente diferente"],
    ["La experiencia Nikkei, arriba en la cabaña.","A experiência Nikkei, no andar de cima, na cabana."],
    ["Nuestra cocina, en cada detalle.","Nossa cozinha em cada detalhe."],
    ["Vinos y encuentros","Vinhos e encontros"],
    ["Una mesa para compartir.","Uma mesa para compartilhar."],
    ["Sabor y presentación.","Sabor e apresentação."],
    ["Más fotografías de nuestros espacios:","Mais fotos dos nossos ambientes:"],
    ["Más fotografías en Instagram","Mais fotos no Instagram"],
    ["Opiniones resumidas · Google Maps y Tripadvisor · Junio–septiembre 2026","Resumos de avaliações · Google Maps e Tripadvisor · Junho a setembro de 2026"],
    ["La experiencia, contada por quienes nos visitan","A experiência contada por quem nos visita"],
    ["Sabores que se recuerdan, momentos para compartir y personas que nos eligen. Conocé algunas experiencias de nuestros visitantes.","Sabores inesquecíveis, momentos para compartilhar e pessoas que nos escolhem. Conheça algumas experiências dos nossos visitantes."],
    ["Resúmenes de opiniones, no citas textuales. Relevamiento del 15/06 al 15/09/2026. Las reseñas de Google Maps fueron consultadas mediante un índice público; las de Tripadvisor, en la plataforma. Solo se muestran estrellas individuales documentadas.","Resumos de avaliações, não citações literais. Período: 15/06 a 15/09/2026. As avaliações do Google Maps foram consultadas por meio de um índice público; as do Tripadvisor, na própria plataforma. Exibimos estrelas individuais somente quando documentadas."],
    ["Opinión de un visitante","Avaliação de um visitante"],
    ["Controles de opiniones","Controles das avaliações"],
    ["Seleccionar opinión","Selecionar avaliação"],
    ["Opinión anterior","Avaliação anterior"],
    ["Siguiente opinión","Próxima avaliação"],
    ["VER MÁS OPINIONES ↗","VER MAIS AVALIAÇÕES ↗"],
    ["5 de 5 estrellas","5 de 5 estrelas"],
    ["Un reconocimiento a nuestra experiencia","Um reconhecimento à nossa experiência"],
    ["Reconocimiento","Reconhecimento"],
    ["La experiencia también se comparte","A experiência também merece ser compartilhada"],
    ["El reconocimiento de quienes nos visitan forma parte de la historia de La Tasca.","O reconhecimento dos nossos visitantes faz parte da história do La Tasca."],
    ["Un reconocimiento que celebra las experiencias y opiniones compartidas por nuestros visitantes.","Um reconhecimento que celebra as experiências e opiniões compartilhadas pelos nossos visitantes."],
    ["Acceso directo a las cartas completas","Acesso direto aos cardápios completos"],
    ["Carrito único Take Away para La Tasca y Santori","Carrinho único para pedidos do La Tasca e do Santori"],
    ["Dónde se encuentra cada restaurante","Onde fica cada restaurante"],
    ["Santori arriba y La Tasca en planta baja","Santori no andar de cima e La Tasca no térreo"],
    ["Ver carta de La Tasca","Ver cardápio do La Tasca"],
    ["Ver carta de Santori","Ver cardápio do Santori"],
    ["Armar pedido Take Away de La Tasca","Fazer pedido para retirada no La Tasca"],
    ["Armar pedido Take Away de Santori","Fazer pedido para retirada no Santori"],
    ["Contactar La Tasca por WhatsApp","Falar com o La Tasca pelo WhatsApp"],
    ["Contactar Santori por WhatsApp","Falar com o Santori pelo WhatsApp"],
    ["Ver Instagram de La Tasca","Ver Instagram do La Tasca"],
    ["Ver Instagram de Santori","Ver Instagram do Santori"],
    ["Cómo llegar a La Tasca y Santori","Como chegar ao La Tasca e ao Santori"],
    ["Reservas y pedidos de La Tasca por WhatsApp","Reservas e pedidos do La Tasca pelo WhatsApp"],
    ["Reservas y pedidos de Santori por WhatsApp","Reservas e pedidos do Santori pelo WhatsApp"],
    ["Presentación de las cartas","Apresentação dos cardápios"],
    ["Seleccionar restaurante","Selecionar restaurante"],
    ["Carta digital tipo libro","Cardápio digital em formato de livro"],
    ["Mostrar el libro abierto","Mostrar livro aberto"],
    ["Mostrar una página grande","Mostrar uma página ampliada"],
    ["Ver carta en pantalla completa","Ver cardápio em tela cheia"],
    ["Páginas de la carta","Páginas do cardápio"],
    ["Platos disponibles para solicitar","Pratos disponíveis para pedir"],
    ["Ver cartas completas de La Tasca y Santori","Ver cardápios completos do La Tasca e do Santori"],
    ["Resumen del pedido","Resumo do pedido"],
    ["Tu pedido está vacío. Agregá platos de La Tasca, Santori o ambos.","Seu carrinho está vazio. Adicione pratos do La Tasca, do Santori ou dos dois."],
    ["Preparando las páginas…","Preparando as páginas…"],
    ["Preparando la página…","Preparando a página…"],
    ["La vista tipo libro no está disponible.","A visualização em formato de livro não está disponível."],
    ["La vista tipo libro no está disponible. Abrir el PDF original ↗","A visualização em formato de livro não está disponível. Abrir PDF original ↗"],
    ["Página","Página"],["Hoja","Folha"],
    ["← Volver al inicio","← Voltar ao início"],
    ["← VOLVER AL INICIO","← VOLTAR AO INÍCIO"],
    ["VER CARTAS COMPLETAS ↗","VER CARDÁPIOS COMPLETOS ↗"],
    ["Ver carta","Ver cardápio"],["Ver carta completa","Ver cardápio completo"],
    ["Ver carta tipo libro ↗","Ver cardápio digital ↗"],["Ver PDF ↗","Ver PDF ↗"],
    ["VER CARTA ↗","VER CARDÁPIO ↗"],
    ["VER CARTA LA TASCA","VER CARDÁPIO LA TASCA"],
    ["VER CARTA SANTORI","VER CARDÁPIO SANTORI"],
    ["Armar pedido Take Away","Fazer pedido para retirada"],
    ["🛍 Armar pedido Take Away ↗","Fazer pedido para retirada ↗"],
    ["Elegí tus platos y envialos por WhatsApp","Escolha seus pratos e envie pelo WhatsApp"],
    ["Reservas y pedidos","Reservas e pedidos"],
    ["Reservas y pedidos por WhatsApp","Reservas e pedidos pelo WhatsApp"],
    ["Reservas · Take Away","Reservas · Para retirada"],
    ["Consultas y reservas ↗","Dúvidas e reservas ↗"],
    ["Consultar reserva ↗","Consultar reserva ↗"],
    ["Reservar ↗","Reservar ↗"],
    ["Contactanos","Fale conosco"],["Visitanos","Visite-nos"],
    ["Cómo llegar","Como chegar"],["Ubicación · Horarios","Localização · Horários"],
    ["Horarios","Horários"],["Todos los días","Todos os dias"],
    ["Planta baja","Térreo"],["Planta baja · PB","Térreo"],
    ["PB · Planta baja","Térreo"],
    ["Arriba · En la cabaña","Em cima · Na cabana"],
    ["Arriba, en la cabaña","Em cima, na cabana"],
    ["· Arriba, en la cabaña","· Em cima, na cabana"],
    ["· Planta baja","· Térreo"],
    ["La Tasca · Planta baja","La Tasca · Térreo"],
    ["Santori · Arriba, en la cabaña","Santori · Em cima, na cabana"],
    ["Planta baja · Villa La Angostura","Térreo · Villa La Angostura"],
    ["Arriba, en la cabaña · Villa La Angostura","Em cima, na cabana · Villa La Angostura"],
    ["La Tasca · planta baja | Santori · arriba, en la cabaña · Av. Arrayanes 6155, Villa La Angostura","La Tasca · térreo | Santori · em cima, na cabana · Av. Arrayanes 6155, Villa La Angostura"],
    ["La Tasca · Planta baja | Santori · Arriba, en la cabaña · Av. Arrayanes 6155","La Tasca · térreo | Santori · em cima, na cabana · Av. Arrayanes 6155"],
    ["Todos los pedidos se retiran en La Tasca.","Todos os pedidos são retirados no La Tasca."],
    ["Retiro de todos los pedidos: La Tasca.","Retirada de todos os pedidos: La Tasca."],
    ["Gastronomía y encuentros en la Patagonia","Gastronomia e encontros na Patagônia"],
    ["Descubrí nuestras propuestas ↓","Descubra nossas experiências ↓"],
    ["Un mismo lugar · Dos experiencias","Um lugar · Duas experiências"],
    ["¿Dónde está cada uno?","Onde fica cada um?"],
    ["Nos encontrás en la misma dirección.","Estamos no mesmo endereço."],
    ["Santori está arriba, en la cabaña.","O Santori fica em cima, na cabana."],
    ["La Tasca está abajo, en planta baja.","O La Tasca fica embaixo, no térreo."],
    ["Elegí el restaurante que buscás y descubrí su carta.","Escolha o restaurante e descubra seu cardápio."],
    ["ARRIBA","EM CIMA"],["ABAJO","EMBAIXO"],
    ["En la cabaña · Nivel superior","Na cabana · Andar superior"],
    ["Sushi Nikkei. Para disfrutar de Santori, subí a la cabaña.","Sushi Nikkei. Para conhecer o Santori, suba até a cabana."],
    ["MISMO EDIFICIO · AV. ARRAYANES 6155","MESMO PRÉDIO · AV. ARRAYANES 6155"],
    ["Cocina, vinos y Patagonia. La Tasca te recibe en planta baja.","Cozinha, vinhos e Patagônia. O La Tasca recebe você no térreo."],
    ["Dos experiencias","Duas experiências"],
    ["Cocina, producto y experiencia gastronómica en Villa La Angostura. Descubrí nuestras cartas y contactanos directamente para reservas, pedidos y consultas.","Cozinha, ingredientes e uma experiência gastronômica em Villa La Angostura. Explore nossos cardápios e fale conosco para reservas, pedidos e informações."],
    ["Cocina · Vinos · Patagonia","Cozinha · Vinhos · Patagônia"],
    ["Una propuesta gastronómica para disfrutar, compartir y descubrir sabores en un entorno cálido, con identidad patagónica y una vista única.","Uma experiência gastronômica para saborear, compartilhar e descobrir sabores em um ambiente acolhedor, com identidade patagônica e uma vista única."],
    ["Menú completo de La Tasca","Cardápio completo do La Tasca"],
    ["Menú completo de Santori","Cardápio completo do Santori"],
    ["Sushi Nikkei en una propuesta donde producto, técnica y presentación se encuentran para ofrecer una experiencia fresca, atractiva y con identidad.","Sushi Nikkei em uma experiência que reúne ingredientes, técnica e apresentação, com frescor e personalidade."],
    ["Seguinos en @latascavla","Siga-nos em @latascavla"],
    ["Seguinos en @santoriangostura","Siga-nos em @santoriangostura"],
    ["Sabores patagónicos","Sabores da Patagônia"],
    ["Producto, sabor e identidad patagónica en una propuesta pensada para disfrutar Villa La Angostura desde la mesa.","Ingredientes, sabor e identidade patagônica em uma experiência para apreciar Villa La Angostura à mesa."],
    ["Salón & paisaje","Salão e paisagem"],
    ["Madera, nieve y el espíritu de Villa La Angostura.","Madeira, neve e o espírito de Villa La Angostura."],
    ["Producto, técnica, detalle y presentación.","Ingredientes, técnica, detalhes e apresentação."],
    ["La Tasca y Santori comparten dirección.","La Tasca e Santori compartilham o mesmo endereço."],
    ["La Tasca está en planta baja","O La Tasca fica no térreo"],
    ["y","e"],["Santori, arriba en la cabaña.","O Santori fica em cima, na cabana."],
    ["Consultanos por WhatsApp para tu reserva.","Entre em contato pelo WhatsApp para fazer sua reserva."],
    ["Entre lagos, bosques y sabores","Entre lagos, bosques e sabores"],
    ["Entre paisaje, producto y encuentros, La Tasca y Santori proponen una experiencia para disfrutar Villa La Angostura desde la mesa.","Em meio à paisagem, aos sabores e aos encontros, La Tasca e Santori oferecem uma experiência para aproveitar Villa La Angostura à mesa."],
    ["Elegí La Tasca o Santori y escribinos directamente para reservas, disponibilidad, pedidos y consultas.","Escolha La Tasca ou Santori e fale diretamente conosco sobre reservas, disponibilidade, pedidos e dúvidas."],
    ["Villa La Angostura · Dos restaurantes · Un mismo lugar","Villa La Angostura · Dois restaurantes · Um mesmo lugar"],
    ["Elegí tu experiencia.","Escolha sua experiência."],
    ["Recorré nuestra carta como un libro: pasá las páginas con las flechas o deslizá el dedo. Dos espacios diferentes en el mismo edificio.","Explore nosso cardápio como um livro: vire as páginas com as setas ou deslize o dedo. Dois ambientes diferentes no mesmo prédio."],
    ["¿Dónde vas a comer?","Onde você vai comer?"],
    ["La Tasca está abajo, en planta baja. Para encontrar Santori, subí a la cabaña. Ambas propuestas comparten dirección.","O La Tasca fica embaixo, no térreo. Para encontrar o Santori, suba até a cabana. Os dois ficam no mesmo endereço."],
    ["Libro abierto","Livro aberto"],["Una página","Uma página"],
    ["⛶ Pantalla completa","⛶ Tela cheia"],
    ["✕ Salir de pantalla completa","✕ Sair da tela cheia"],
    ["Abriendo la carta…","Abrindo o cardápio…"],
    ["← Anterior","← Anterior"],["Siguiente →","Próxima →"],
    ["Preparando páginas…","Preparando páginas…"],
    ["Deslizá para pasar","Deslize para virar"],
    ["Deslizá para pasar de página","Deslize para virar a página"],
    ["Para leer la carta sin JavaScript:","Para ler o cardápio sem JavaScript:"],
    ["Carta La Tasca","Cardápio La Tasca"],["Carta Santori","Cardápio Santori"],
    ["Villa La Angostura · Gastronomía","Villa La Angostura · Gastronomia"],
    ["Preparando carta…","Preparando cardápio…"],
    ["Abrir el PDF original ↗","Abrir PDF original ↗"],
    ["No pudimos mostrar la carta en este momento.","Não foi possível mostrar o cardápio agora."],
  ].map(([es,pt])=>[normalize(es),pt]));

  function normalize(value){return String(value).replace(/\u00a0/g," ").replace(/\s+/g," ").trim()}
  for(const [es,pt] of [

    // Carrinho: formulários, estados, filtros e pratos
    ["Villa La Angostura · Pedidos Take Away","Villa La Angostura · Pedidos para retirada"],
    ["Armá tu pedido.","Faça seu pedido."],
    ["Encontrá platos de los dos restaurantes con un solo buscador y agregalos a tu pedido.","Encontre pratos dos dois restaurantes em uma única busca e adicione ao seu pedido."],
    ["Buscá","Busque"],
    ["juntos. Todos los pedidos se retiran en La Tasca.","juntos. Todos os pedidos são retirados no La Tasca."],
    ["Elegí tus platos","Escolha seus pratos"],
    ["La Tasca + Santori · Catálogo unificado","La Tasca + Santori · Cardápio unificado"],
    ["Platos y precios sujetos a confirmación por WhatsApp. Sin cobros online.","Pratos e preços sujeitos a confirmação pelo WhatsApp. Sem pagamentos on-line."],
    ["Buscá en ambas cartas. Cada plato indica su restaurante.","Busque nos dois cardápios. Cada prato indica de qual restaurante é."],
    ["Ver mi pedido (","Ver meu pedido ("],
    ["Tu pedido","Seu pedido"],
    ["Un solo carrito · La Tasca + Santori","Um único carrinho · La Tasca + Santori"],
    ["La Tasca + Santori · Pedido único","La Tasca + Santori · Pedido único"],
    ["Unidades seleccionadas","Itens selecionados"],
    ["Completar pedido","Finalizar pedido"],
    ["Tu nombre *","Seu nome *"],
    ["Horario de retiro deseado","Horário desejado para retirada"],
    ["Palitos y salsas: ¿para cuántas personas? *","Hashis e molhos: para quantas pessoas? *"],
    ["Indicá 0 si no necesitás palitos ni salsas.","Digite 0 se não precisar de hashis nem molhos."],
    ["Observaciones del pedido","Observações do pedido"],
    ["ENVIAR PEDIDO A WHATSAPP","ENVIAR PEDIDO PELO WHATSAPP"],
    ["Se abrirá WhatsApp con tu pedido preparado. Revisalo y tocá enviar. Retirá en La Tasca; el local confirma disponibilidad y precio. Avisá si tenés alergias.","O WhatsApp abrirá com seu pedido pronto. Confira e toque em enviar. A retirada é no La Tasca; o restaurante confirma disponibilidade e preços. Informe se houver alergias."],
    ["Completar pedido ·","Finalizar pedido ·"],
    ["Todas las categorías","Todas as categorias"],
    ["Precio a confirmar","Preço a confirmar"],
    ["Plato a consultar con el restaurante","Consulte o restaurante sobre este prato"],
    ["No encontramos platos con ese término en las dos cartas. Podés indicarnos tu consulta en observaciones.","Não encontramos pratos com esse termo nos dois cardápios. Você pode deixar sua dúvida nas observações."],
    ["Tu carrito está vacío. Agregá platos de La Tasca, Santori o ambos.","Seu carrinho está vazio. Adicione pratos do La Tasca, do Santori ou dos dois."],
    ["Primero elegí al menos un plato.","Escolha pelo menos um prato."],
    ["Escribí tu nombre.","Informe seu nome."],
    ["Indicá para cuántas personas querés palitos y salsas (0 si no necesitás).","Informe para quantas pessoas você quer hashis e molhos (0 se não precisar)."],
    ["Buscar en ambos restaurantes (ej.: acevichado)","Buscar nos dois restaurantes (ex.: acevichado)"],
    ["Ej.: 21:00 / A coordinar","Ex.: 21h / A combinar"],
    ["Nombre para el pedido","Nome para o pedido"],
    ["Ej.: sin picante, indicaciones de preparación, alergias (confirmar con el local)","Ex.: sem pimenta, preparo especial, alergias (confirme com o restaurante)"],
    ["Buscar platos de La Tasca y Santori","Buscar pratos do La Tasca e do Santori"],
    ["Filtrar por categoría","Filtrar por categoria"],
    ["Todos","Todos"],["Entradas","Entradas"],["Ensaladas","Saladas"],
    ["Pescados y mariscos","Peixes e frutos do mar"],["Carnes","Carnes"],
    ["Risottos","Risotos"],["Pastas","Massas"],["Guarniciones","Acompanhamentos"],
    ["Infantil","Infantil"],["Ceviches","Ceviches"],
    ["Rolls · 10 piezas","Rolls · 10 peças"],["Combinados","Combinados"],
    ["Sashimis","Sashimis"],["Nigiris · 2 piezas","Niguiris · 2 peças"],
    ["Sopa del día","Sopa do dia"],
    ["Langostinos con alioli","Camarões com aioli"],
    ["Langostinos al ajillo","Camarões ao alho"],
    ["Papas al horno","Batatas assadas"],
    ["Chipirones con alioli","Lulinhas com aioli"],
    ["Tostón de trucha curada","Torrada com truta curada"],
    ["Provoleta al orégano","Provolone grelhado com orégano"],
    ["Provoleta La Tasca","Provolone grelhado à moda La Tasca"],
    ["Rabas grilladas con alioli","Anéis de lula grelhados com aioli"],
    ["Mix de mariscos con alioli","Mix de frutos do mar com aioli"],
    ["Tortilla de papa","Tortilha de batata"],
    ["Ensalada patagónica","Salada patagônica"],
    ["Ensalada César con pollo","Salada Caesar com frango"],
    ["Ensalada César con langostinos","Salada Caesar com camarões"],
    ["Ensalada La Tasca","Salada La Tasca"],
    ["Filet de trucha","Filé de truta"],
    ["Salmón rosado con aceite de coco","Salmão-rosa com óleo de coco"],
    ["Arroz con mariscos","Arroz com frutos do mar"],
    ["Tapeo degustación para 1","Degustação de petiscos para 1 pessoa"],
    ["Tapeo degustación para 2","Degustação de petiscos para 2 pessoas"],
    ["Lomo","Filé-mignon"],
    ["Ojo de bife","Bife ancho"],
    ["Cordero La Tasca a 120°","Cordeiro La Tasca cozido lentamente"],
    ["Risotto de hongos","Risoto de cogumelos"],
    ["Risotto de lomo","Risoto de filé-mignon"],
    ["Risotto de trucha","Risoto de truta"],
    ["Risotto de langostinos","Risoto de camarões"],
    ["Risotto de pollo","Risoto de frango"],
    ["Risotto de vegetales","Risoto de legumes"],
    ["Risotto de frutos de mar","Risoto de frutos do mar"],
    ["Sorrentinos de jamón y queso","Sorrentinos de presunto e queijo"],
    ["Sorrentinos de verdura","Sorrentinos de legumes"],
    ["Sorrentinos de trucha","Sorrentinos de truta"],
    ["Sorrentinos de cordero","Sorrentinos de cordeiro"],
    ["Sorrentinos de ciervo","Sorrentinos de carne de cervo"],
    ["Spaghetti","Espaguete"],
    ["Spaghetti con crema de verdeo y langostinos","Espaguete com creme de cebolinha e camarões"],
    ["Tallarines con frutos de mar","Talharim com frutos do mar"],
    ["Ñoquis","Nhoque"],
    ["Arroz blanco","Arroz branco"],
    ["Puré de papas","Purê de batatas"],
    ["Papines","Batatas pequenas"],
    ["Vegetales grillados","Legumes grelhados"],
    ["Menú infantil de pollo con puré","Menu infantil de frango com purê"],
    ["Menú infantil de spaghetti fileto / rosa","Menu infantil de espaguete ao molho de tomate ou rosé"],
    ["Ceviche clásico","Ceviche clássico"],["Ceviche Nikkei","Ceviche Nikkei"],
    ["Ceviche mixto","Ceviche misto"],
    ["Tiraditos · 12 piezas","Tiraditos · 12 peças"],["Furai · 5 piezas","Furai · 5 peças"],
    ["Tiradito de salmón","Tiradito de salmão"],["Salmón con salsa de maracuyá y crocante de batata","Salmão com molho de maracujá e batata-doce crocante"],
    ["Philadelphia","Philadelphia"],
    ["Langostinos","Camarões"],["Furai de langostinos","Roll crocante de camarões"],
    ["Furai de salmón","Roll crocante de salmão"],["Veggie","Veggie"],
    ["Acevichado","Acevichado"],["Dos salmones","Dois salmões"],
    ["Tropical","Tropical"],["Avocado","Avocado"],["Parma","Parma"],
    ["Combinado 30 piezas","Combinado de 30 peças"],
    ["Combinado premium 35 piezas","Combinado premium de 35 peças"],
    ["Combinado premium 45 piezas","Combinado premium de 45 peças"],
    ["Combinado 50 piezas","Combinado de 50 peças"],
    ["Sashimi de langostinos","Sashimi de camarão"],
    ["Sashimi de salmón","Sashimi de salmão"],
    ["Sashimi de atún rojo","Sashimi de atum-azul"],
    ["Sashimi de pulpo español","Sashimi de polvo espanhol"],
    ["Nigiri veggie","Niguiri vegetariano"],["Nigiri parma","Niguiri parma"],
    ["Nigiri argento","Niguiri argento"],["Nigiri de langostino","Niguiri de camarão"],
    ["Nigiri de salmón","Niguiri de salmão"],["Nigiri gunkan","Niguiri gunkan"],
    ["Nigiri de atún rojo","Niguiri de atum-azul"],
    ["Nigiri de pulpo español","Niguiri de polvo espanhol"],
    ["Consultar variedad","Consultar opções"],["Bravas o alioli","Molho bravas ou aioli"],
    ["Cherry y aceitunas negras","Tomates-cereja e azeitonas pretas"],
    ["Trucha gravlax, verdes y semillas","Truta curada, folhas verdes e sementes"],
    ["Rúcula, peras, queso azul y nueces","Rúcula, peras, queijo azul e nozes"],
    ["Consultar presentación","Consulte a apresentação"],
    ["Desmenuzado, con papines","Cordeiro desfiado com batatas pequenas"],
    ["Salsa a confirmar","Molho a confirmar"],
    ["Consultar disponibilidad y guarnición","Consultar disponibilidade e acompanhamento"],
    ["Consultar disponibilidad","Consultar disponibilidade"],
    ["Lenguado y leche de tigre","Linguado e leite de tigre"],
    ["Salmón, palta, salsa Nikkei","Salmão, abacate e molho Nikkei"],
    ["Pulpo, langostinos y lenguado","Polvo, camarões e linguado"],
    ["Salmón, queso Philadelphia y palta","Salmão, cream cheese e abacate"],
    ["Langostino, queso Philadelphia y palta","Camarão, cream cheese e abacate"],
    ["Palta, vegetales y emulsión de almendras","Abacate, legumes e emulsão de amêndoas"],
    ["Langostino, palta y salsa acevichada","Camarão, abacate e molho acevichado"],
    ["Tartar de salmón y salsa Nikkei","Tartar de salmão e molho Nikkei"],
    ["Langostino, mango y maracuyá","Camarão, manga e maracujá"],
    ["Langostino, Philadelphia y palta","Camarão, cream cheese e abacate"],
    ["Langostino, pesca blanca, vieiras y parmesano","Camarão, peixe branco, vieiras e parmesão"],
    ["A elección del sushiman","À escolha do sushiman"],
    ["Rolls, sashimis y nigiris","Rolls, sashimis e niguiris"],
    ["Rolls, nigiris, tiraditos y sashimis","Rolls, niguiris, tiraditos e sashimis"],
    ["Lenguado y parmesano","Linguado e parmesão"],
    ["Lomo y manteca oriental","Filé-mignon e manteiga oriental"],
    ["Salmón y huevo de codorniz","Salmão e ovo de codorna"],

  ])DICTIONARY_PT.set(normalize(es),pt);

  // Reservations, live availability and the remaining standalone public pages.
  // Keep Spanish source strings as dictionary keys for the shared ES / EN / PT switcher.
  for(const [es,en,pt] of [
  [
    "¿Reservamos tu mesa?",
    "Ready to book a table?",
    "Vamos reservar sua mesa?"
  ],
  [
    "Elegí fecha y horario. Si hay lugar, tu reserva se confirma online; si no, podés entrar a lista de espera.",
    "Choose your date and time. If there's availability, your booking is confirmed online; otherwise, you can join the waiting list.",
    "Escolha a data e o horário. Se houver disponibilidade, sua reserva será confirmada on-line; caso contrário, você poderá entrar na lista de espera."
  ],
  [
    "RESERVÁ TU MESA ↗",
    "BOOK A TABLE ↗",
    "RESERVE SUA MESA ↗"
  ],
  [
    "Reservar una mesa en La Tasca o Santori",
    "Book a table at La Tasca or Santori",
    "Reservar uma mesa no La Tasca ou Santori"
  ],
  [
    "SOLICITAR RESERVA EN LA WEB ↗",
    "BOOK A TABLE ONLINE ↗",
    "RESERVE UMA MESA ON-LINE ↗"
  ],
  [
    "← Volver a La Tasca y Santori",
    "← Back to La Tasca and Santori",
    "← Voltar ao La Tasca e Santori"
  ],
  [
    "VILLA LA ANGOSTURA · LA TASCA & SANTORI",
    "VILLA LA ANGOSTURA · LA TASCA & SANTORI",
    "VILLA LA ANGOSTURA · LA TASCA & SANTORI"
  ],
  [
    "Tu próxima mesa,",
    "Your next table,",
    "Sua próxima mesa,"
  ],
  [
    "nosotros la preparamos.",
    "we'll make it special.",
    "nós preparamos para você."
  ],
  [
    "Elegí restaurante, fecha y horario. Si hay disponibilidad, tu mesa se confirma al instante. Si está completo, podés anotarte en nuestra lista de espera.",
    "Choose your restaurant, date and time. If a table is available, your booking is confirmed instantly. If we're full, you can join our waiting list.",
    "Escolha o restaurante, a data e o horário. Se houver disponibilidade, sua reserva será confirmada na hora. Se estivermos lotados, você poderá entrar na lista de espera."
  ],
  [
    "Reservá tu mesa",
    "Book your table",
    "Reserve sua mesa"
  ],
  [
    "Consultá la disponibilidad en tiempo real. Al finalizar te informamos si tu mesa está confirmada o si ingresaste a lista de espera.",
    "Check live availability. When you finish, we'll tell you whether your table is confirmed or you've joined the waiting list.",
    "Consulte a disponibilidade em tempo real. Ao finalizar, informaremos se sua mesa está confirmada ou se você entrou na lista de espera."
  ],
  [
    "Restaurante",
    "Restaurant",
    "Restaurante"
  ],
  [
    "Fecha",
    "Date",
    "Data"
  ],
  [
    "Horario",
    "Time",
    "Horário"
  ],
  [
    "Elegí el horario",
    "Choose a time",
    "Escolha o horário"
  ],
  [
    "Almuerzo: 12:00 a 15:15 · Cena: 20:00 a 23:00",
    "Lunch: 12:00–15:15 · Dinner: 20:00–23:00",
    "Almoço: 12:00–15:15 · Jantar: 20:00–23:00"
  ],
  [
    "Personas",
    "Guests",
    "Pessoas"
  ],
  [
    "Disponibilidad en tiempo real",
    "Live availability",
    "Disponibilidade em tempo real"
  ],
  [
    "Elegí restaurante, fecha, horario y personas para consultar lugares disponibles.",
    "Choose a restaurant, date, time and party size to check availability.",
    "Escolha o restaurante, a data, o horário e o número de pessoas para consultar a disponibilidade."
  ],
  [
    "Nombre y apellido",
    "Full name",
    "Nome e sobrenome"
  ],
  [
    "Tu nombre",
    "Your name",
    "Seu nome"
  ],
  [
    "WhatsApp o teléfono con código de país",
    "WhatsApp or phone with country code",
    "WhatsApp ou telefone com código do país"
  ],
  [
    "Observaciones (opcional)",
    "Special requests (optional)",
    "Observações (opcional)"
  ],
  [
    "Alergias, celebración o detalles importantes",
    "Allergies, celebration or important details",
    "Alergias, comemorações ou informações importantes"
  ],
  [
    "Sitio web",
    "Website",
    "Site"
  ],
  [
    "Acepto que La Tasca y Santori utilicen estos datos únicamente para gestionar mi reserva o solicitud de lista de espera.",
    "I agree that La Tasca and Santori may use these details only to manage my booking or waiting-list request.",
    "Concordo que La Tasca e Santori utilizem estes dados apenas para gerenciar minha reserva ou solicitação de lista de espera."
  ],
  [
    "Confirmar mi reserva",
    "Confirm my booking",
    "Confirmar minha reserva"
  ],
  [
    "Anotarme en la lista de espera",
    "Join the waiting list",
    "Entrar na lista de espera"
  ],
  [
    "¿Necesitás una respuesta inmediata?",
    "Need an immediate response?",
    "Precisa de uma resposta imediata?"
  ],
  [
    "Contactá directamente al restaurante por WhatsApp, especialmente para grupos de más de 12 personas.",
    "Contact the restaurant directly on WhatsApp, especially for groups of more than 12.",
    "Entre em contato diretamente com o restaurante pelo WhatsApp, especialmente para grupos com mais de 12 pessoas."
  ],
  [
    "WhatsApp La Tasca ↗",
    "La Tasca on WhatsApp ↗",
    "WhatsApp do La Tasca ↗"
  ],
  [
    "WhatsApp Santori ↗",
    "Santori on WhatsApp ↗",
    "WhatsApp do Santori ↗"
  ],
  [
    "La Tasca y Santori · Av. Arrayanes 6155, Villa La Angostura · Ante cualquier cambio, nos comunicaremos por WhatsApp.",
    "La Tasca and Santori · Av. Arrayanes 6155, Villa La Angostura · We'll contact you on WhatsApp if anything changes.",
    "La Tasca e Santori · Av. Arrayanes 6155, Villa La Angostura · Entraremos em contato pelo WhatsApp se houver alguma alteração."
  ],
  [
    "El almuerzo de hoy ya pasó. Elegí otra fecha para reservar al mediodía.",
    "Today's lunch service has ended. Choose another date for lunch.",
    "O horário de almoço de hoje já passou. Escolha outra data para almoçar."
  ],
  [
    "Los horarios que ya pasaron hoy aparecen deshabilitados.",
    "Past time slots are unavailable today.",
    "Os horários que já passaram hoje estão indisponíveis."
  ],
  [
    "Consultando disponibilidad…",
    "Checking availability…",
    "Consultando disponibilidade…"
  ],
  [
    "Estamos comprobando los lugares para el turno seleccionado.",
    "We're checking seats for the selected time.",
    "Estamos verificando as vagas para o horário selecionado."
  ],
  [
    "Hay lugar para tu grupo",
    "A table is available for your group",
    "Há lugar para seu grupo"
  ],
  [
    "Sin disponibilidad · Lista de espera",
    "Fully booked · Waiting list",
    "Sem disponibilidade · Lista de espera"
  ],
  [
    "No pudimos consultar el cupo",
    "Couldn't check availability",
    "Não foi possível consultar a disponibilidade"
  ],
  [
    "Podés continuar. Al enviar, el sistema verificará si queda lugar y te informará si tu reserva está confirmada o pasa a lista de espera.",
    "You can continue. When you submit, we'll check availability and tell you whether your booking is confirmed or on the waiting list.",
    "Você pode continuar. Ao enviar, verificaremos a disponibilidade e informaremos se sua reserva foi confirmada ou se entrou na lista de espera."
  ],
  [
    "Verificando disponibilidad y registrando tus datos...",
    "Checking availability and saving your details…",
    "Verificando a disponibilidade e registrando seus dados…"
  ],
  [
    "No se pudo registrar la reserva. Contactanos por WhatsApp.",
    "We couldn't save your booking. Please contact us on WhatsApp.",
    "Não foi possível registrar sua reserva. Entre em contato pelo WhatsApp."
  ],
  [
    "No pudimos comunicarnos con el sistema. Por favor, contactanos por WhatsApp.",
    "Couldn't reach our booking system. Please contact us on WhatsApp.",
    "Não foi possível acessar o sistema de reservas. Entre em contato pelo WhatsApp."
  ],
  [
    "Tus datos quedaron registrados.",
    "Your details have been saved.",
    "Seus dados foram registrados."
  ],
  [
    "Día de la Madre",
    "Mother's Day",
    "Dia das Mães"
  ],
  [
    "← VOLVER AL INICIO",
    "← BACK TO HOME",
    "← VOLTAR AO INÍCIO"
  ],
  [
    "Domingo 18 de octubre · Villa La Angostura",
    "Sunday, October 18 · Villa La Angostura",
    "Domingo, 18 de outubro · Villa La Angostura"
  ],
  [
    "Día de",
    "Mother's",
    "Dia das"
  ],
  [
    "la Madre",
    "Day",
    "Mães"
  ],
  [
    "Dos menús especiales. Una ocasión para compartir.",
    "Two special menus. An occasion to share.",
    "Dois cardápios especiais. Uma ocasião para compartilhar."
  ],
  [
    "Conocé las propuestas completas de La Tasca y Santori. Elegí la experiencia que más te guste y reservá directamente por WhatsApp.",
    "Explore the special menus at La Tasca and Santori. Choose your favourite and book directly via WhatsApp.",
    "Conheça os cardápios especiais do La Tasca e Santori. Escolha sua experiência favorita e reserve diretamente pelo WhatsApp."
  ],
  [
    "$80.000 por persona · Agua o gaseosa incluida",
    "ARS 80,000 per person · Water or soft drink included",
    "ARS 80.000 por pessoa · Água ou refrigerante incluído"
  ],
  [
    "Almuerzo y cena",
    "Lunch and dinner",
    "Almoço e jantar"
  ],
  [
    "La Tasca: música en vivo · 13:30 a 14:30 hs",
    "La Tasca: live music · 13:30–14:30",
    "La Tasca: música ao vivo · 13h30 às 14h30"
  ],
  [
    "Tocá el menú para verlo más grande. Música en vivo durante el almuerzo.",
    "Tap the menu to enlarge it. Live music at lunchtime.",
    "Toque no cardápio para ampliar. Música ao vivo durante o almoço."
  ],
  [
    "RESERVAR MENÚ LA TASCA ↗",
    "BOOK LA TASCA MENU ↗",
    "RESERVAR CARDÁPIO LA TASCA ↗"
  ],
  [
    "Tocá el menú para verlo más grande. Propuesta especial de cocina Nikkei.",
    "Tap the menu to enlarge it. Special Nikkei cuisine.",
    "Toque no cardápio para ampliar. Cozinha Nikkei especial."
  ],
  [
    "RESERVAR MENÚ SANTORI ↗",
    "BOOK SANTORI MENU ↗",
    "RESERVAR CARDÁPIO SANTORI ↗"
  ],
  [
    "Para confirmar el",
    "To confirm the",
    "Para confirmar o"
  ],
  [
    "menú especial",
    "special menu",
    "cardápio especial"
  ],
  [
    ", se solicita una",
    ", a",
    ", é solicitado um"
  ],
  [
    "seña del 50% ($40.000 por persona)",
    "50% deposit (ARS 40,000 per person)",
    "sinal de 50% (ARS 40.000 por pessoa)"
  ],
  [
    ", descontable del valor final. Nuestra",
    ", deducted from the final bill. Our",
    ", descontado do valor final. Nosso"
  ],
  [
    "carta habitual",
    "regular menu",
    "cardápio habitual"
  ],
  [
    "también está disponible.",
    "is also available.",
    "também está disponível."
  ],
  [
    "Menú ampliado",
    "Enlarged menu",
    "Cardápio ampliado"
  ],
  [
    "Cerrar menú ampliado",
    "Close enlarged menu",
    "Fechar cardápio ampliado"
  ],
  [
    "Esc o × para cerrar",
    "Press Esc or × to close",
    "Pressione Esc ou × para fechar"
  ]
]){
    dictionary.set(normalize(es),en);
    DICTIONARY_PT.set(normalize(es),pt);
  }

  // Final public-page wording and accessible language switcher label.
  for(const [es,en,pt] of [["Reservá online en La Tasca o Santori. También podés escribirnos para consultas y pedidos Take Away.","Book online at La Tasca or Santori. You can also message us about enquiries and takeaway orders.","Reserve on-line no La Tasca ou Santori. Você também pode nos escrever para tirar dúvidas e fazer pedidos para retirada."],["Idioma","Language","Idioma"],["Septiembre de 2026","September 2026","Setembro de 2026"],["12:00 a 16:00 hs","12:00–16:00","12:00–16:00"],["20:00 a 00:00 hs","20:00–00:00","20:00–00:00"]]){
    dictionary.set(normalize(es),en);
    DICTIONARY_PT.set(normalize(es),pt);
  }
  // Reserva pública exprés: controles nuevos también traducidos a EN y PT.
  for(const [es,en,pt] of [
   ["Reservá tu mesa en pocos toques","Book your table in a few taps","Reserve sua mesa com poucos toques"],
   ["Elegí dónde, cuándo y para cuántas personas. Comprobamos disponibilidad antes de confirmar.","Choose where, when and for how many guests. We check availability before confirming.","Escolha onde, quando e para quantas pessoas. Conferimos a disponibilidade antes de confirmar."],
   ["¿Alergias, cumpleaños o algún pedido especial?","Allergies, birthdays or any special requests?","Alergias, aniversários ou algum pedido especial?"],
   ["Opcional","Optional","Opcional"],
   ["Elegí restaurante","Choose restaurant","Escolha o restaurante"],
   ["Elegí día","Choose day","Escolha o dia"],
   ["Elegí turno","Choose service","Escolha o turno"],
   ["Horarios del turno","Available service times","Horários do turno"],
   ["Cambiar cantidad de personas","Change party size","Alterar número de pessoas"],
   ["Una persona más","Add one guest","Adicionar uma pessoa"],
   ["Una persona menos","Remove one guest","Remover uma pessoa"]
  ]){
   dictionary.set(normalize(es),en);
   DICTIONARY_PT.set(normalize(es),pt);
  }
  // Recover the canonical Spanish source if a browser/plugin or another dynamic

  // Modo fácil: traducciones completas y compatibles con el menú compartido.
  for(const [es,en,pt] of [["UNA FORMA MÁS SIMPLE DE EXPLORAR","AN EASIER WAY TO EXPLORE","UMA FORMA MAIS SIMPLES DE EXPLORAR"],["Modo fácil · Letras grandes","Easy mode · Large text","Modo fácil · Letras grandes"],["Podés leer con tranquilidad, agrandar las letras y pedir ayuda cuando la necesites.","Take your time to read, enlarge the text and ask for help whenever you need it.","Leia com calma, aumente as letras e peça ajuda quando precisar."],["Volver a la página habitual","Return to the standard website","Voltar ao site normal"],["Tamaño de letra","Text size","Tamanho da letra"],["Elegir tamaño de letra","Choose text size","Escolher tamanho da letra"],["A Normal","A Standard","A Normal"],["A+ Grande","A+ Large","A+ Grande"],["A++ Muy grande","A++ Extra large","A++ Muito grande"],["Alto contraste","High contrast","Alto contraste"],["Contraste normal","Standard contrast","Contraste normal"],["¿Qué querés hacer?","What would you like to do?","O que você gostaria de fazer?"],["1. Leer la carta","1. Read the menu","1. Ler o cardápio"],["Ver platos en letras grandes, por restaurante y categoría.","Browse dishes in large text, by restaurant and category.","Veja pratos com letras grandes, por restaurante e categoria."],["Ver platos grandes","View large-text menu","Ver pratos com letras grandes"],["2. Armar un pedido","2. Build an order","2. Montar um pedido"],["Elegí platos, cantidades y opciones. Después enviá el pedido por WhatsApp.","Choose dishes, quantities and options. Then send your order via WhatsApp.","Escolha pratos, quantidades e opções. Depois envie o pedido pelo WhatsApp."],["Armar mi pedido","Build my order","Montar meu pedido"],["3. Reservar mesa","3. Book a table","3. Reservar uma mesa"],["Para almuerzo o cena, elegí fecha y horario. Si preferís, consultanos por teléfono o WhatsApp.","For lunch or dinner, choose a date and time. You can also contact us by phone or WhatsApp.","Para almoço ou jantar, escolha a data e o horário. Se preferir, fale conosco por telefone ou WhatsApp."],["Reservar mesa","Book a table","Reservar uma mesa"],["4. Hablar con alguien","4. Talk to our team","4. Falar com alguém"],["Si no sabés cómo seguir, escribinos directamente. Te ayudamos a elegir.","Not sure what to do next? Message us directly and we'll help you choose.","Não sabe como continuar? Escreva para nós e ajudaremos você a escolher."],["Necesito ayuda","I need help","Preciso de ajuda"],["Leer los platos en letras grandes","Read dishes in large text","Ler os pratos com letras grandes"],["Elegí un restaurante y una categoría. También podés escuchar cada plato.","Choose a restaurant and category. You can also listen to each dish.","Escolha um restaurante e uma categoria. Você também pode ouvir cada prato."],["Importante:","Important:","Importante:"],["esta lista es el catálogo del Take Away, sin precios publicados. Para ver la","this is the Take Away catalogue, without displayed prices. To view the","esta lista é o catálogo para retirada, sem preços publicados. Para ver o"],["carta completa con sus precios","full menu with prices","cardápio completo com preços"],["abrí el PDF original que está debajo. Los precios y la disponibilidad del pedido se confirman con el restaurante.","open the original PDF below. The restaurant confirms order prices and availability.","abra o PDF original abaixo. O restaurante confirma preços e disponibilidade do pedido."],["La Tasca · Planta baja","La Tasca · Ground floor","La Tasca · Térreo"],["Santori · Arriba","Santori · Upstairs","Santori · Piso superior"],["Abrir carta completa en PDF","Open full menu PDF","Abrir cardápio completo em PDF"],["Ver carta original como libro","View original menu as a book","Ver cardápio original como livro"],["¿Qué tipo de platos querés ver?","What type of dishes would you like?","Que tipo de pratos você quer ver?"],["Todos los platos","All dishes","Todos os pratos"],["O escribí el nombre de un plato","Or type the name of a dish","Ou digite o nome de um prato"],["Por ejemplo: trucha, sushi, pasta…","For example: trout, sushi, pasta…","Por exemplo: truta, sushi, massa…"],["Ir a armar mi pedido","Go to build my order","Ir montar meu pedido"],["Detener lectura en voz alta","Stop reading aloud","Parar a leitura em voz alta"],["¿Necesitás que te ayudemos?","Would you like our help?","Precisa de ajuda?"],["Elegí el restaurante y abrí WhatsApp. Te responderá nuestro equipo.","Choose the restaurant and open WhatsApp. Our team will help you.","Escolha o restaurante e abra o WhatsApp. Nossa equipe vai ajudar."],["WhatsApp · La Tasca","WhatsApp · La Tasca","WhatsApp · La Tasca"],["WhatsApp · Santori","WhatsApp · Santori","WhatsApp · Santori"],["Ambos restaurantes están en Av. Arrayanes 6155, Villa La Angostura. Santori está arriba; La Tasca, en planta baja.","Both restaurants are at Av. Arrayanes 6155, Villa La Angostura. Santori is upstairs; La Tasca is on the ground floor.","Os dois restaurantes ficam na Av. Arrayanes 6155, Villa La Angostura. O Santori fica em cima; La Tasca fica no térreo."],["La Tasca & Santori · Modo fácil de lectura y pedidos ·","La Tasca & Santori · Easy menu and ordering mode ·","La Tasca & Santori · Modo fácil para cardápio e pedidos ·"],["Volver a la página habitual","Return to standard website","Voltar ao site normal"],["platos encontrados en","dishes found at","pratos encontrados em"],["Consultá los detalles con nuestro equipo.","Ask our team for details.","Consulte os detalhes com nossa equipe."],["Elegir este plato para mi pedido","Choose this dish for my order","Escolher este prato para o meu pedido"],["Escuchar plato","Listen to dish","Ouvir prato"],["No encontramos ese plato. Probá otra categoría o consultanos por WhatsApp.","We couldn't find that dish. Try another category or contact us on WhatsApp.","Não encontramos esse prato. Tente outra categoria ou fale conosco pelo WhatsApp."],["En este momento no pudimos cargar la lista en letras grandes. Podés usar la carta completa en PDF o consultar por WhatsApp.","We couldn't load the large-text list right now. You can read the full PDF menu or contact us on WhatsApp.","Não foi possível carregar a lista com letras grandes agora. Você pode ler o cardápio em PDF ou falar conosco pelo WhatsApp."],["Catálogo no disponible.","Catalogue unavailable.","Catálogo indisponível."],["Elegir restaurante","Choose a restaurant","Escolher restaurante"],["Elegí una opción","Choose an option","Escolha uma opção"],["Escuchar","Listen","Ouvir"]]){
    dictionary.set(normalize(es),en);
    DICTIONARY_PT.set(normalize(es),pt);
  }

  // Complete menu narration translations.
  for(const [es,en,pt] of [
  [
    "Entradas",
    "Starters",
    "Entradas"
  ],
  [
    "Carnes",
    "Meat dishes",
    "Carnes"
  ],
  [
    "Infantil",
    "Kids' menu",
    "Menu infantil"
  ],
  [
    "Bravas o alioli, a elección",
    "Choice of spicy bravas sauce or aioli",
    "Molho bravas ou aioli, à escolha"
  ],
  [
    "Con vegetales grillados",
    "With grilled vegetables",
    "Com legumes grelhados"
  ],
  [
    "Desmenuzado con papines de la chacra y salsa del cordero",
    "Shredded lamb with farm baby potatoes and lamb sauce",
    "Cordeiro desfiado com batatinhas da fazenda e molho de cordeiro"
  ],
  [
    "Elegí el sabor",
    "Choose your flavour",
    "Escolha o sabor"
  ],
  [
    "Helado de americana, nueces y whisky",
    "Vanilla cream ice cream, walnuts and whisky",
    "Sorvete de creme, nozes e uísque"
  ],
  [
    "Chocolate, Baileys, frutos secos y whisky",
    "Chocolate, Baileys, nuts and whisky",
    "Chocolate, Baileys, frutas secas e uísque"
  ],
  [
    "Consultar",
    "Ask our team",
    "Consulte nossa equipe"
  ],
  [
    "Con helado de americana y frutos rojos",
    "With vanilla cream ice cream and red berries",
    "Com sorvete de creme e frutas vermelhas"
  ],
  [
    "Consultar sabor",
    "Ask about available flavours",
    "Consulte os sabores disponíveis"
  ],
  [
    "Indicar sabor o marca en observaciones",
    "Specify flavour or brand in the notes",
    "Indique o sabor ou a marca nas observações"
  ],
  [
    "Vaso o jarra",
    "Glass or pitcher",
    "Copo ou jarra"
  ],
  [
    "Lenguado con salsa nikkei y cilantro",
    "Flounder with Nikkei sauce and coriander",
    "Linguado com molho nikkei e coentro"
  ],
  [
    "Salsa nikkei, shiso y ciboulette",
    "Nikkei sauce, shiso and chives",
    "Molho nikkei, shiso e cebolinha"
  ],
  [
    "Emulsión de oliva, palta y chalaquita",
    "Olive emulsion, avocado and chalaquita",
    "Emulsão de azeite, abacate e chalaquita"
  ],
  [
    "Langostino rebozado, palta, pesca blanca, salsa acevichada y furikake",
    "Breaded prawn, avocado, white fish, ceviche-style sauce and furikake",
    "Camarão empanado, abacate, peixe branco, molho acevichado e furikake"
  ],
  [
    "Langostino rebozado, queso Philadelphia, mango, maracuyá y crocante de batata",
    "Breaded prawn, Philadelphia cream cheese, mango, passion fruit and crispy sweet potato",
    "Camarão empanado, cream cheese Philadelphia, manga, maracujá e crocante de batata-doce"
  ],
  [
    "Langostino rebozado, Philadelphia, palta y teriyaki",
    "Breaded prawn, Philadelphia cream cheese, avocado and teriyaki",
    "Camarão empanado, cream cheese Philadelphia, abacate e teriyaki"
  ],
  [
    "5 piezas. Langostinos rebozados en panko, Philadelphia y palta",
    "5 pieces. Panko-breaded prawns, Philadelphia cream cheese and avocado",
    "5 peças. Camarões empanados em panko, cream cheese Philadelphia e abacate"
  ],
  [
    "5 piezas. Salmón con panko, Philadelphia y palta",
    "5 pieces. Salmon with panko, Philadelphia cream cheese and avocado",
    "5 peças. Salmão com panko, cream cheese Philadelphia e abacate"
  ],
  [
    "Combinados",
    "Sushi platters",
    "Combinados"
  ],
  [
    "Sashimis",
    "Sashimi",
    "Sashimis"
  ]
]){
    dictionary.set(normalize(es),en); DICTIONARY_PT.set(normalize(es),pt);
  }
  // Galería: títulos editoriales sin inventar nombres de platos.
  for(const [es,en,pt] of [["La pesca, con sello propio","Our signature fish dishes","A pesca com nosso toque"],["Sushi Nikkei, sello Santori","Nikkei sushi, Santori style","Sushi Nikkei, estilo Santori"],["Carnes con el sello de La Tasca","La Tasca's signature meat dishes","Carnes com o estilo La Tasca"],["Palta, frescura y texturas","Avocado, freshness and texture","Abacate, frescor e texturas"],["Pesca blanca, en su punto","White fish, perfectly prepared","Peixe branco no ponto certo"],["Frutos rojos, dulce final","Red berries, a sweet finale","Frutas vermelhas, um final doce"],["Historias alrededor de la mesa","Stories around the table","Histórias ao redor da mesa"],["Noches con música en vivo","Evenings with live music","Noites com música ao vivo"],["Flan mixto, un clásico","Mixed flan, a classic","Pudim misto, um clássico"]]){
    dictionary.set(normalize(es),en);
    DICTIONARY_PT.set(normalize(es),pt);
  }
  // update replaces a translated node. This makes PT → EN → ES switching reliable.
  const spanishByTranslatedText=new Map();
  for(const [es,en] of dictionary){
    if(en&&normalize(en))spanishByTranslatedText.set(normalize(en),es);
  }
  for(const [es,pt] of DICTIONARY_PT){
    if(pt&&normalize(pt))spanishByTranslatedText.set(normalize(pt),es);
  }
  function recoverSpanish(value){
    const raw=String(value);
    const spanish=spanishByTranslatedText.get(normalize(raw));
    if(!spanish)return raw;
    const leading=(raw.match(/^\\s*/)||[""])[0];
    const trailing=(raw.match(/\\s*$/)||[""])[0];
    return leading+spanish+trailing;
  }
  // Required restaurant choice: retain explicit venue selection in all three languages.
  dictionary.set(normalize("Elegí La Tasca o Santori"),"Choose La Tasca or Santori");
  DICTIONARY_PT.set(normalize("Elegí La Tasca o Santori"),"Escolha La Tasca ou Santori");
  function translateFor(value,language) {
    const input=normalize(value);
    const dict=language==="pt"?DICTIONARY_PT:dictionary;
    if(dict.has(input))return dict.get(input);
    let m=input.match(/^(\d+) resultados? en ambas cartas\.$/);
    if(m)return language==="pt"?m[1]+" resultado"+(Number(m[1])===1?"":"s")+" nos dois cardápios.":m[1]+" result"+(Number(m[1])===1?"":"s")+" across both menus.";
    m=input.match(/^Página (\d+) de (\d+)$/);
    if(m)return (language==="pt"?"Página ":"Page ")+m[1]+(language==="pt"?" de ":" of ")+m[2];
    m=input.match(/^Páginas (\d+)[–-](\d+) de (\d+)$/);
    if(m)return (language==="pt"?"Páginas ":"Pages ")+m[1]+"–"+m[2]+(language==="pt"?" de ":" of ")+m[3];
    m=input.match(/^Portada · Página 1 de (\d+)$/);
    if(m)return language==="pt"?"Capa · Página 1 de "+m[1]:"Cover · Page 1 of "+m[1];
    m=input.match(/^Abriendo la carta de (.+)…$/);
    if(m)return language==="pt"?"Abrindo o cardápio de "+m[1]+"…":"Opening "+m[1]+" menu…";
    m=input.match(/^Preparando (las páginas|la página)…$/);
    if(m)return language==="pt"?"Preparando "+(m[1]==="las páginas"?"as páginas":"a página")+"…":"Preparing "+(m[1]==="las páginas"?"pages":"page")+"…";
    m=input.match(/^(.+) · (Planta baja · PB|Arriba · En la cabaña)$/);
    if(m)return m[1]+" · "+(dict.get(normalize(m[2]))||m[2]);
    return null;
  }
  function translate(value){return translateFor(value,locale);}
  const originals=new WeakMap();
  const attrOriginals=new WeakMap();
  const exclusions="script,style,noscript,[data-no-translate]";
  let locale="es";
  const storageKey="tasca_santori_lang";

  function updateTextNode(node){
    const parent=node.parentElement;
    if(!parent||parent.closest(exclusions))return;
    let state=originals.get(node);
    if(!state||node.nodeValue!==state.last){
      state={raw:recoverSpanish(node.nodeValue),last:node.nodeValue};
      originals.set(node,state);
    }
    const translated=translate(state.raw);
    if(!translated)return;
    const raw=state.raw;
    const left=(raw.match(/^\s*/)||[""])[0],right=(raw.match(/\s*$/)||[""])[0];
    const next=locale!=="es"?(left+translated+right):raw;
    if(node.nodeValue!==next)node.nodeValue=next;
    state.last=next;
  }
  function updateAttributes(element){
    if(element.matches(exclusions)||element.closest(exclusions))return;
    let originalsForElement=attrOriginals.get(element);
    if(!originalsForElement){originalsForElement={};attrOriginals.set(element,originalsForElement)}
    for(const name of ["placeholder","aria-label","title"]){
      if(!element.hasAttribute(name))continue;
      const current=element.getAttribute(name);
      const currentState=originalsForElement[name];
      if(!currentState||current!==currentState.last)originalsForElement[name]={raw:recoverSpanish(current),last:current};
      const item=originalsForElement[name];
      const next=locale!=="es"?(translate(item.raw)||item.raw):item.raw;
      if(current!==next)element.setAttribute(name,next);
      item.last=next;
    }
  }
  function applyTranslations(){
    document.documentElement.lang=locale==="pt"?"pt-BR":locale;
    document.querySelectorAll("[data-lang-button]").forEach(btn=>{
      const selected=String(btn.dataset.langButton===locale);
      if(btn.getAttribute("aria-pressed")!==selected)btn.setAttribute("aria-pressed",selected);
      const title={es:"Español",en:"English",pt:"Português (Brasil)"}[btn.dataset.langButton];
      if(btn.getAttribute("title")!==title)btn.setAttribute("title",title);
    });
    const root=document.body;
    if(!root)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode()))updateTextNode(node);
    root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(updateAttributes);
    // Keep the selected language while navigating between public pages.
    root.querySelectorAll('a[href]').forEach(a=>{
      const raw=a.getAttribute("href");
      if(!raw||raw.startsWith("#")||raw.startsWith("mailto:")||raw.startsWith("tel:"))return;
      let url;
      try{url=new URL(raw,location.href)}catch{return}
      if(url.origin!==location.origin||!/(?:\/|\.html)$/.test(url.pathname))return;
      if(locale==="es")url.searchParams.delete("lang");
      else url.searchParams.set("lang",locale);
      a.setAttribute("href",url.pathname+url.search+url.hash);
    });
    const meta=document.querySelector('meta[name="description"]');
    if(meta&&document.body?.querySelector("#requestForm")){
      const descriptions={
        es:"Reservá online en La Tasca o Santori, Villa La Angostura. Consultá disponibilidad y lista de espera en tiempo real.",
        en:"Book online at La Tasca or Santori in Villa La Angostura. Check live availability and waiting-list options.",
        pt:"Reserve on-line no La Tasca ou Santori, em Villa La Angostura. Consulte a disponibilidade e a lista de espera em tempo real."
      };
      if(meta.content!==descriptions[locale])meta.content=descriptions[locale];
    }
    const originalTitle="La Tasca & Santori | Villa La Angostura";
    const title=document.title;
    if(title.includes("Armá tu pedido")||title.includes("Build your order")||title.includes("Faça seu pedido")){
      document.title=locale==="pt"?"Faça seu pedido | La Tasca & Santori":locale==="en"?"Build your order | La Tasca & Santori":"Armá tu pedido | La Tasca & Santori";
    }else if(title.includes("Nuestras cartas")||title.includes("Our menus")||title.includes("Nossos cardápios")){
      document.title=locale==="pt"?"Nossos cardápios | La Tasca & Santori":locale==="en"?"Our menus | La Tasca & Santori":"Nuestras cartas | La Tasca & Santori";
    }else if(title.includes("Reservar mesa")||title.includes("Book a table")||title.includes("Reservar uma mesa")){
      document.title=locale==="pt"?"Reservar uma mesa | La Tasca & Santori":locale==="en"?"Book a table | La Tasca & Santori":"Reservar mesa | La Tasca & Santori";
    }else if(title.includes("Día de la Madre")||title.includes("Mother's Day")||title.includes("Dia das Mães")){
      document.title=locale==="pt"?"Dia das Mães | La Tasca & Santori":locale==="en"?"Mother's Day | La Tasca & Santori":"Día de la Madre | La Tasca & Santori";
    }
  }
  function updateLocale(next){
    if(!["es","en","pt"].includes(next))return;
    locale=next;
    try{localStorage.setItem(storageKey,next)}catch(_){}
    const url=new URL(location.href);
    if(next!=="es")url.searchParams.set("lang",next);
    else url.searchParams.delete("lang");
    history.replaceState(history.state,"",url.pathname+url.search+url.hash);
    applyTranslations();
    window.dispatchEvent(new CustomEvent("site:languagechange",{detail:{lang:next}}));
  }
  function insertSwitcher(){
    const style=document.createElement("style");
    style.textContent=[
      ".site-language{display:inline-flex;gap:3px;align-items:center;justify-content:center;padding:4px;border:1px solid rgba(222,190,132,.65);border-radius:99px;background:rgba(14,14,13,.89);box-shadow:0 8px 20px #0007;isolation:isolate;z-index:30}",
      ".site-language button{cursor:pointer;min-width:39px;min-height:34px;padding:7px 7px;border:0;border-radius:99px;background:transparent;color:#edd6b1;font-size:12px;font-weight:700;letter-spacing:1px;font-family:Montserrat,Arial,sans-serif}",
      ".site-language button[aria-pressed=true]{background:#e4c58e;color:#18130c}",
      ".site-language button:focus-visible{outline:3px solid #fff;outline-offset:3px}",
      ".hero .site-language{position:absolute;top:15px;right:14px}",
      ".topbar .site-language{flex:none}",
      "@media(max-width:660px){.topbar{flex-wrap:wrap}.topbar .site-language{margin-left:auto}.topbar .back{font-size:10px}.hero .site-language{top:13px;right:14px}.site-language button{min-width:33px;min-height:32px;padding:6px 5px}}"
    ].join("\n");
    document.head.appendChild(style);
    const div=document.createElement("div");
    div.className="site-language";
    div.setAttribute("role","group");
    div.setAttribute("aria-label","Idioma");
    for(const option of [{value:"es",label:"ES"},{value:"en",label:"EN"},{value:"pt",label:"PT"}]){
      const btn=document.createElement("button");
      btn.type="button";
      btn.textContent=option.label;
      btn.dataset.langButton=option.value;
      btn.setAttribute("aria-pressed",String(option.value===locale));
      btn.setAttribute("aria-label",{es:"Español",en:"English",pt:"Português (Brasil)"}[option.value]);
      btn.addEventListener("click",()=>updateLocale(option.value));
      div.appendChild(btn);
    }
    // Explicit hosts keep the selector visible above complex hero overlays.
    const host=document.querySelector("[data-language-host]");
    if(host)host.appendChild(div);
    else {
      const toolbar=document.querySelector(".topbar");
      if(toolbar){const back=toolbar.querySelector(".back");back?toolbar.insertBefore(div,back):toolbar.appendChild(div)}
      else{const hero=document.querySelector(".hero");if(hero)hero.appendChild(div);else document.body.prepend(div)}
    }
  }
  function applySavedLocale(){
    const param=new URLSearchParams(location.search).get("lang");
    if(["en","es","pt"].includes(param))return param;
    try{const saved=localStorage.getItem(storageKey);if(["en","es","pt"].includes(saved))return saved}catch(_){}
    return "es";
  }
  locale=applySavedLocale();
  try{localStorage.setItem(storageKey,locale)}catch(_){}
  window.siteI18n={
    language:()=>locale,
    toEnglish:value=>translateFor(value,"en")||value,
    toPortuguese:value=>translateFor(value,"pt")||value,
    translateText:value=>locale==="es"?value:(translate(value)||value),
    refresh:applyTranslations
  };
  function init(){
    insertSwitcher();
    applyTranslations();
    const observer=new MutationObserver(records=>{
      if(records.every(r=>r.target.closest&&r.target.closest("[data-no-translate]")))return;
      if(observer.pending)return;
      observer.pending=true;
      requestAnimationFrame(()=>{observer.pending=false;applyTranslations()});
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();