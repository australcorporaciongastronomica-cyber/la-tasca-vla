/* Motor de voz eSpeak NG (GPLv3), cargado desde una versión fija.
 * Fuente: https://github.com/steveseguin/espeakng.js/tree/46a04afb1425209f6d6f7e50ac389ae24f41b821
 * El texto se sintetiza en el dispositivo, no se envía al CDN.
 */
var Module={locateFile:function(name){return "https://cdn.jsdelivr.net/gh/steveseguin/espeakng.js@46a04afb1425209f6d6f7e50ac389ae24f41b821/js/"+name;}};
importScripts("https://cdn.jsdelivr.net/gh/steveseguin/espeakng.js@46a04afb1425209f6d6f7e50ac389ae24f41b821/js/espeakng.worker.js");
