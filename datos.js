const $=id=>document.getElementById(id);
const S=n=>"S/ "+n.toFixed(2);
const DIAS=["","Lunes","Martes","Miércoles","Jueves","Viernes"];
const HORAS=["7:00 - 9:00 a.m.","9:00 - 11:00 a.m.","11:00 a.m. - 1:00 p.m."];
const CARRERAS=[
["Computación e Informática",195,"Desarrollo de software, bases de datos y soporte de sistemas."],
["Ciberseguridad",210,"Defensa de redes, análisis de incidentes y hacking ético."],
["Redes y Comunicaciones",185,"Diseño, instalación y administración de redes."],
["Diseño Gráfico",170,"Identidad visual, ilustración y diseño digital."],
["Administración de Empresas",160,"Gestión de organizaciones, finanzas y emprendimiento."],
["Contabilidad",155,"Registro contable, tributación y auditoría."],
["Marketing Digital",165,"Estrategia, redes sociales y analítica de campañas."],
["Electrónica y Automatización",200,"Circuitos, sensores y control de procesos industriales."],
["Gestión Logística",150,"Cadena de suministro, almacenes y distribución."]];
// [curso, créditos, día(1-5), bloque(0-2)]
const CURSOS=[[
["Introducción a la Programación",4,1,0],["Matemática Básica",3,1,1],["Comunicación Efectiva",2,2,0],
["Fundamentos de TI",3,2,1],["Lógica Computacional",4,3,0],["Inglés I",2,3,2],
["Ofimática Avanzada",3,4,1],["Ética Profesional",2,5,0],["Taller de Innovación",3,5,2]],[
["Programación Orientada a Objetos",4,1,2],["Bases de Datos",4,2,2],["Matemática Aplicada",3,3,1],
["Redes I",3,4,0],["Sistemas Operativos",3,4,2],["Inglés II",2,5,1],
["Estadística",3,1,0],["Desarrollo Web",4,2,0],["Gestión de Proyectos",2,3,0]]];
function info(id){const[c,i]=id.split("-");const x=CURSOS[c][i];return{n:x[0],cr:x[1],d:x[2],s:x[3],c:+c+1}}
const hor=x=>DIAS[x.d]+" "+HORAS[x.s];
