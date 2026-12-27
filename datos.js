/* ============================================================
   EDITA AQUÍ: preguntas, alimentos, ejercicios y reglas.
   La lógica vive en app.js y no hace falta tocarla.
   ============================================================ */
const CONFIG={whatsapp:'',proteinaGym:[1.6,2.0],proteinaCasa:[1.2,1.6],grasa:.8};
// Meta: ajuste de energía, y ritmo sano de cambio de peso en % por semana [mínimo, máximo]
const METAS={'Subir músculo':[.08,.1,.4],'Perder grasa':[-.18,-.9,-.25],'Perder grasa y subir músculo':[-.10,-.6,-.05],'Ganar fuerza':[.04,-.05,.3],'Rendir en mi deporte':[0,-.25,.25],'Bajar de peso':[-.15,-.9,-.25],'Tener más energía':[0,-.25,.25],'Comer mejor, sin dieta rara':[0,-.25,.25],'Verme más firme':[-.05,-.5,.1]};
const SALUD_ALTO=['Corazón','Riñones','Diabetes','Trastorno alimentario','Insulina o pastillas para el azúcar','Anticoagulantes','Embarazo o lactancia','Dolor en el pecho al esforzarme','Desmayos o mareos fuertes'];
const SALUD_REVISAR=['Presión alta','Prediabetes','Tiroides','Lesión o cirugía reciente','Tomo medicamentos','Otra condición','Alergia a un alimento'];
const ALERGIAS=['Huevo','Lácteos','Pescado','Maní o nueces','Trigo o gluten','Soya','Otra'];
// t: one = un toque y pasa sola | many = varias | dias | cuerpo | salud | plato. Opción: [texto, explicación, respuesta]
const QC={
 cuerpo:{id:'cuerpo',t:'cuerpo',l:'Tus medidas'},
 dia:{id:'dia',t:'one',l:'Fuera del ejercicio, tu día es...',o:[['Sentado casi siempre'],['Camino algo'],['De pie o caminando mucho'],['Trabajo físico pesado']]},
 salud:{id:'salud',t:'salud',l:'¿Tienes algo de esto?',p:'En serio. Aquí no se juega.'},
 plato:{id:'plato',t:'plato',l:'Último disco: arma tu plato',p:'Tu menú sale solo de lo que toques aquí.'}};
const QF={id:'fallas',t:'many',l:'¿Qué te frena con la comida?',p:'Toca todas las que te pasen.'};
const GYM=[
 {id:'meta',t:'one',l:'¿Cuál es tu meta en el gym?',p:'Una sola. La más importante.',o:[['Subir músculo','','Entonces hay que comer. Sin excusas.'],['Perder grasa','','Se pierde grasa comiendo bien, no pasando hambre.'],['Perder grasa y subir músculo','','Se puede, sobre todo si estás empezando o volviendo.'],['Ganar fuerza','','Pocos ejercicios, bien hechos y anotados.'],['Rendir en mi deporte','','La fuerza va a favor de tu deporte, no en contra.']]},
 {id:'exp',t:'one',l:'¿Cuánto llevas entrenando en serio?',o:[['Todavía no empiezo','','Buen momento: al principio es cuando más rápido se avanza.'],['Menos de 3 meses','','Primero técnica y constancia. Después, peso.'],['De 3 a 12 meses','','Aquí es donde muchos se estancan. Vamos a evitarlo.'],['Más de 1 año','','A tu nivel, el detalle es lo que cuenta.']]},
 {id:'dias',t:'dias',l:'¿Cuántos días vas a cumplir?',p:'Los que puedes de verdad, hasta en una semana mala.'},
 {id:'equipo',t:'one',l:'¿Con qué vas a entrenar?',o:[['Gym completo','Barras, máquinas y poleas','Bien. Hay de dónde escoger.'],['Solo mancuernas','En casa o en un gym pequeño','Con mancuernas se construye mucho.']]},
 {id:'hora',t:'one',l:'¿A qué hora entrenas?',o:[['Temprano, sin desayunar'],['En la mañana, ya comí'],['Al mediodía'],['En la tarde'],['En la noche']]},
 QF,
 {id:'nivel',t:'one',l:'¿Qué tan estricto lo quieres?',o:[['Firme','Un día vale con 3 comidas. Una por semana puede ser libre','Firme y constante le gana a perfecto por dos semanas.'],['Estricto','Todas las comidas, con una libre por semana','Bien. Se cumple y se mide.'],['Sin excusas','Todas las comidas y dormir 7 horas. Sin comida libre','Entonces todo queda anotado.']]},
 QC.cuerpo,QC.dia,QC.salud,QC.plato];
const CASA=[
 {id:'meta',t:'one',l:'¿Qué quieres cambiar primero?',o:[['Bajar de peso','','Sin dietas de hambre.'],['Tener más energía','','Se arregla con comida, sueño y movimiento.'],['Comer mejor, sin dieta rara','','Comida normal, mejor armada.'],['Verme más firme','','Unos minutos de fuerza en casa ayudan mucho.']]},
 {id:'tiempo',t:'one',l:'¿Cuánto tiempo le das a moverte?',p:'En casa, sin máquinas.',o:[['10 minutos, 6 días','','Diez minutos cumplidos valen más que una hora imaginaria.'],['20 minutos, 3 días','','Perfecto para empezar.'],['30 minutos, 4 días','','Con eso se nota.']]},
 QF,QC.cuerpo,QC.dia,QC.salud,QC.plato];
// Falla y corrección, por importancia: la primera marcada es lo primero por corregir
const FALLAS=[
 ['Como poca proteína','Proteína en cada comida, siempre. Es lo primero que se sirve en el plato.'],
 ['Me salto comidas','Fija tus horas de comida y ponles alarma. No se negocian.'],
 ['El fin de semana lo daño todo','Una sola comida libre, elegida antes del viernes. El resto, igual que el lunes.'],
 ['Tomo refrescos, jugos o alcohol','Agua en lugar de refresco y jugo desde hoy. El alcohol, fuera de los días de semana.'],
 ['Pico o ceno demasiado','Haz la merienda completa a media tarde y cierra la cocina después de cenar.'],
 ['Casi no como vegetales','Sirve los vegetales primero, en almuerzo y cena.'],
 ['Duermo poco','Hora fija para acostarte, siete días. Dormir mal te da más hambre al día siguiente.']];
const HORAS={'Temprano, sin desayunar':['Una fruta o nada, si te sientes bien.','Desayuno completo al terminar.'],'En la mañana, ya comí':['Desayuno 1 o 2 horas antes.','Almuerzo completo.'],'Al mediodía':['Desayuno completo y una fruta 1 hora antes.','Almuerzo completo.'],'En la tarde':['Almuerzo completo y la merienda 1 hora antes.','Cena completa.'],'En la noche':['Merienda 1 hora antes.','Cena completa aunque sea tarde. No te acuestes sin comer.']};

/* ALIMENTOS. Valores por 100 g: kcal, proteína, carbohidratos, grasa (crudo, salvo que diga cocido).
   g: grupo | a: alergia | max: gramos máximos por comida | u: [gramos por unidad, singular, plural] | e: estado
   dulce: va con fruta o avena | c: cómo se prepara | sec: pasillo del mercado */
const AL={
 pollo:{n:'Pollo',g:'Proteína',v:[120,22.5,0,2.6],max:300,min:70,e:'crudo',c:'Pechuga en sartén o plancha, 6 minutos por lado. Lista cuando no queda rosada por dentro.',sec:'Carnes y pescados'},
 carne:{n:'Carne magra',g:'Proteína',v:[150,21,0,7],max:300,min:70,e:'cruda',c:'A la plancha o guisada con tomate y cebolla. La molida, bien cocida por dentro.',sec:'Carnes y pescados'},
 pescado:{n:'Pescado',g:'Proteína',v:[96,20,0,1.7],max:300,min:70,e:'crudo',a:'Pescado',c:'Plancha u horno, unos 4 minutos por lado. Listo cuando se separa en lascas.',sec:'Carnes y pescados'},
 atun:{n:'Atún',g:'Proteína',v:[116,25.5,0,.8],max:200,min:50,u:[100,'lata escurrida','latas escurridas'],a:'Pescado|Soya',c:'En agua y bien escurrido, con limón, tomate y cebolla.',sec:'Despensa'},
 huevo:{n:'Huevos',g:'Proteína',v:[143,12.6,.7,9.5],max:150,u:[50,'huevo','huevos'],a:'Huevo',c:'Revueltos en sartén antiadherente, o cocidos 10 minutos.',sec:'Huevos y lácteos'},
 cerdo:{n:'Lomo de cerdo',g:'Proteína',v:[143,21,0,6],max:300,min:70,e:'crudo',c:'En bistec, 5 minutos por lado, sin partes rosadas.',sec:'Carnes y pescados'},
 yogur:{n:'Yogur griego',g:'Proteína',v:[73,10,4,2],max:400,dulce:1,a:'Lácteos',u:[245,'taza','tazas',1],c:'Sirve frío. Compra el que diga sin azúcar.',sec:'Huevos y lácteos'},
 caraota:{n:'Caraotas',o:'frijoles negros',g:'Proteína',v:[132,8.9,23.7,.5],max:260,min:120,e:'cocidas',u:[172,'taza','tazas',1],c:'Remoja la noche antes y bota esa agua. Hierve fuerte 10 minutos y cocina hasta que ablanden. Congela en porciones.',sec:'Granos y harinas'},
 lenteja:{n:'Lentejas',g:'Proteína',v:[116,9,20,.4],max:260,min:120,e:'cocidas',u:[198,'taza','tazas',1],c:'No necesitan remojo. Hierve 25 minutos, hasta que ablanden.',sec:'Granos y harinas'},
 sardina:{n:'Sardinas',g:'Proteína',v:[185,24,0,10],max:180,u:[90,'lata escurrida','latas escurridas'],a:'Pescado|Soya',c:'En agua o tomate, escurridas, con limón y cebolla.',sec:'Despensa'},
 queso:{n:'Queso blanco',g:'Proteína',v:[290,20,3,22],max:70,e:'rallado o en trozo',a:'Lácteos',c:'Compra uno pasteurizado y bajo en sal.',sec:'Huevos y lácteos'},
 whey:{n:'Proteína en polvo',g:'Proteína',v:[400,78,8,6],max:45,dulce:1,a:'Lácteos|Soya',u:[30,'medida','medidas',1],c:'Mezcla con agua o con la avena ya cocida.',sec:'Despensa'},
 arroz:{n:'Arroz',g:'Energía',v:[360,7,79,.6],max:150,e:'crudo',u:[53,'taza cocida','tazas cocidas',1],c:'Una parte de arroz por dos de agua. Pésalo antes de cocinar.',sec:'Granos y harinas'},
 papa:{n:'Papa',g:'Energía',v:[77,2,17,.1],max:600,e:'cruda',u:[150,'mediana','medianas',1],c:'Hervida u horneada. Sin freír.',sec:'Verduras'},
 pasta:{n:'Pasta',g:'Energía',v:[360,13,72,1.5],max:160,e:'cruda',a:'Trigo o gluten',u:[60,'taza cocida','tazas cocidas',1],c:'Hierve lo que diga el paquete. Pésala antes de cocinar.',sec:'Granos y harinas'},
 arepa:{n:'Arepa',li:'Harina de maíz precocida',g:'Energía',v:[360,7,78,1.5],max:150,des:1,e:'de harina',u:[45,'arepa mediana','arepas medianas',1],c:'Harina de maíz, agua y poca sal. Al budare, sin aceite.',sec:'Granos y harinas'},
 avena:{n:'Avena',g:'Energía',v:[380,13,66,7],max:120,des:2,dulce:1,e:'cruda',a:'Trigo o gluten',u:[80,'taza','tazas',1],c:'Cocina con agua y canela, 5 minutos.',sec:'Granos y harinas'},
 batata:{n:'Batata',o:'camote',g:'Energía',v:[86,1.6,20,.1],max:550,des:1,e:'cruda',u:[130,'mediana','medianas',1],c:'Horneada o hervida con su piel, 25 minutos.',sec:'Verduras'},
 platano:{n:'Plátano',o:'de cocinar',g:'Energía',v:[122,1.3,32,.4],max:360,des:1,e:'sin cáscara',u:[180,'plátano','plátanos',1],c:'Horneado o sancochado, sin freír.',sec:'Verduras'},
 yuca:{n:'Yuca',g:'Energía',v:[160,1.4,38,.3],max:400,e:'cruda',c:'Pelada y siempre bien cocida, hasta que abra. Nunca cruda.',sec:'Verduras'},
 pan:{n:'Pan integral',g:'Energía',v:[250,10,43,3.5],max:200,des:1,a:'Trigo o gluten',u:[35,'rebanada','rebanadas'],c:'Tostado, sin mantequilla.',sec:'Granos y harinas'},
 ensalada:{n:'Ensalada',o:'lechuga y tomate',li:'Lechuga y tomate',g:'Vegetales',v:[17,1.1,3.4,.2],c:'Cruda, con limón. Lava bien las hojas.',sec:'Verduras'},
 brocoli:{n:'Brócoli',g:'Vegetales',v:[34,2.8,6.6,.4],c:'Al vapor, 5 minutos.',sec:'Verduras'},
 zanahoria:{n:'Zanahoria',g:'Vegetales',v:[41,.9,9.6,.2],c:'Rallada o al vapor.',sec:'Verduras'},
 calabacin:{n:'Calabacín',o:'zucchini',g:'Vegetales',v:[17,1.2,3.1,.3],c:'Salteado, 4 minutos.',sec:'Verduras'},
 vainitas:{n:'Vainitas',o:'ejotes',g:'Vegetales',v:[31,1.8,7,.2],c:'Hervidas, 6 minutos.',sec:'Verduras'},
 espinaca:{n:'Espinaca',g:'Vegetales',v:[23,2.9,3.6,.4],c:'Salteada, 2 minutos.',sec:'Verduras'},
 repollo:{n:'Repollo',g:'Vegetales',v:[27,1.2,6.5,.2],c:'Rallado, con limón.',sec:'Verduras'},
 auyama:{n:'Auyama',o:'calabaza',g:'Vegetales',v:[30,1,7,.1],c:'Horneada o en puré.',sec:'Verduras'},
 cambur:{n:'Cambur',o:'banana',g:'Fruta y grasas',f:1,v:[89,1.1,22.8,.3],max:200,u:[110,'cambur','cambures',1],sec:'Frutas'},
 lechosa:{n:'Lechosa',o:'papaya',g:'Fruta y grasas',f:1,v:[43,.5,11,.3],max:200,u:[145,'taza','tazas',1],sec:'Frutas'},
 mango:{n:'Mango',g:'Fruta y grasas',f:1,v:[60,.8,15,.4],max:200,u:[165,'taza','tazas',1],sec:'Frutas'},
 manzana:{n:'Manzana',g:'Fruta y grasas',f:1,v:[52,.3,13.8,.2],max:200,u:[180,'manzana','manzanas',1],sec:'Frutas'},
 pina:{n:'Piña',g:'Fruta y grasas',f:1,v:[50,.5,13,.1],max:200,u:[165,'taza','tazas',1],sec:'Frutas'},
 aguacate:{n:'Aguacate',g:'Fruta y grasas',v:[160,2,8.5,14.7],max:130,u:[200,'aguacate','aguacates',1],sec:'Verduras'},
 mani:{n:'Maní',g:'Fruta y grasas',v:[590,25,18,49],max:40,a:'Maní o nueces',u:[30,'puño','puños',1],c:'Sin sal ni azúcar.',sec:'Despensa'},
 aceite:{n:'Aceite de oliva',g:'',v:[884,0,0,100],max:13.5,u:[4.5,'cucharadita','cucharaditas',1],sec:'Despensa'}
};
const GRUPOS={'Proteína':2,'Energía':2,'Vegetales':2,'Fruta y grasas':1}; // mínimo por grupo
const PRIN=['pollo','carne','pescado','cerdo','caraota','lenteja','sardina'],LEG=['caraota','lenteja']; // proteínas de almuerzo y cena
const BASE={Proteína:['pollo','carne','huevo','caraota','yogur','atun'],Energía:['arroz','arepa','papa','avena'],Vegetales:['ensalada','brocoli','zanahoria'],'Fruta y grasas':['cambur','lechosa','aguacate']}; // botón "Elegir por mí"

/* EJERCICIOS. id: [nombre, dónde, tipo, cómo se hace, error común]
   dónde: g gym completo | m mancuernas | c casa.  tipo: b barra | d mancuernas | q máquina o polea | p peso corporal | t segundos */
const EJ={
 sentadilla:['Sentadilla con barra','g','b','Barra sobre la espalda alta. Baja con el pecho arriba hasta donde puedas sin redondear la espalda. Sube empujando el piso.','Levantar los talones o hundir las rodillas hacia adentro.'],
 prensa:['Prensa de piernas','g','q','Pies al ancho de la cadera. Baja lento hasta donde la cadera siga pegada al asiento. Empuja sin trancar las rodillas.','Despegar la cadera del asiento.'],
 goblet:['Sentadilla con mancuerna al pecho','m','d','Abraza una mancuerna contra el pecho. Siéntate entre las piernas y sube.','Inclinar el torso hacia adelante.'],
 silla:['Sentarte y pararte de una silla','c','p','Brazos cruzados. Siéntate lento, sin dejarte caer, y ponte de pie.','Usar impulso o las manos.'],
 sentlibre:['Sentadilla sin peso','c','p','Baja en 3 segundos, haz una pausa y sube.','Bajar muy rápido.'],
 rumano:['Peso muerto rumano con barra','g','b','Rodillas apenas dobladas. Lleva la cadera hacia atrás, con la barra pegada a las piernas y la espalda recta. Sube apretando los glúteos.','Redondear la espalda.'],
 rumanom:['Peso muerto rumano con mancuernas','m','d','Cadera hacia atrás, mancuernas pegadas a las piernas y espalda recta. Sube apretando los glúteos.','Doblar demasiado las rodillas.'],
 bisagra:['Bisagra con morral','c','p','Abraza un morral cargado. Lleva la cadera atrás con la espalda recta y vuelve.','Redondear la espalda.'],
 banca:['Press de banca','g','b','Omóplatos juntos y pies firmes. Baja la barra al medio del pecho y empuja. Usa los seguros o pide ayuda.','Rebotar la barra en el pecho.'],
 pechomaq:['Press de pecho en máquina','g','q','Agarres a la altura del pecho. Empuja y regresa lento.','Subir los hombros hacia las orejas.'],
 pechomanc:['Press de pecho con mancuernas','m','d','En banco o en el piso. Baja con los codos a 45 grados y empuja.','Abrir los codos en cruz.'],
 inclinm:['Press inclinado con mancuernas','m','d','Banco inclinado a 30 grados. Baja con los codos a 45 grados y empuja.','Inclinar demasiado el banco.'],
 inclinada:['Flexiones con manos en la mesa','c','p','Usa una mesa firme o la pared. Cuerpo recto como una tabla. Baja el pecho y empuja.','Dejar caer la cadera.'],
 flexion:['Flexiones en el piso','c','p','Cuerpo recto y codos a 45 grados. Baja hasta casi tocar el piso.','Hacer medio recorrido.'],
 hombromaq:['Press de hombro en máquina','g','q','Espalda apoyada. Empuja hacia arriba sin trancar los codos.','Arquear la espalda baja.'],
 hombromanc:['Press de hombro con mancuernas','m','d','Sentado, abdomen firme. Sube desde las orejas y baja lento.','Arquear la espalda para ayudarte.'],
 hombrobot:['Press de hombro con botellas','c','p','Dos botellas llenas de agua. Sube y baja controlado.','Usar impulso con las piernas.'],
 remopolea:['Remo sentado en polea','g','q','Pecho arriba. Lleva el agarre al ombligo y junta los omóplatos.','Balancear el torso.'],
 remomanc:['Remo con mancuerna','m','d','Una mano apoyada y espalda recta. Lleva el codo hacia la cadera. Los dos lados cuentan como una serie.','Girar el cuerpo para subir el peso.'],
 remodos:['Remo a dos manos con mancuernas','m','d','Torso inclinado y espalda recta. Lleva los codos hacia la cadera.','Levantarte en cada repetición.'],
 remomorral:['Remo con morral','c','p','Inclina el torso con la espalda recta. Lleva el morral cargado al ombligo.','Levantarte en cada repetición.'],
 jalon:['Jalón al pecho','g','q','Lleva la barra a la parte alta del pecho, con los codos hacia abajo.','Jalar detrás de la nuca.'],
 pullover:['Pullover con mancuerna','m','d','Acostado, mancuerna sobre el pecho. Llévala atrás con los codos casi rectos y regresa.','Bajar más de lo que tu hombro permite.'],
 remoancho:['Remo con morral, codos abiertos','c','p','Igual que el remo, pero llevando los codos hacia afuera y el morral al pecho.','Encoger los hombros.'],
 hip:['Empuje de cadera con barra','g','b','Espalda alta en el banco y barra con almohadilla sobre la cadera. Sube hasta quedar plano y aprieta un segundo.','Arquear la espalda arriba.'],
 hipm:['Empuje de cadera con mancuerna','m','d','Espalda alta apoyada y mancuerna sobre la cadera. Sube y aprieta un segundo.','Empujar con la punta del pie.'],
 puente:['Puente de glúteo','c','p','Boca arriba, rodillas dobladas. Sube la cadera y aprieta un segundo.','Subir con la espalda baja.'],
 zancadam:['Zancada hacia atrás con mancuernas','m','d','Da un paso atrás, baja la rodilla cerca del piso y vuelve. Las repeticiones son por pierna.','Dar un paso muy corto.'],
 bulgara:['Sentadilla búlgara','m','d','Pie de atrás sobre un banco. Baja recto y sube con la pierna de adelante. Por pierna.','Apoyarte en la pierna de atrás.'],
 zancada:['Zancada hacia atrás','c','p','Da un paso atrás, baja y vuelve. Apóyate en la pared si hace falta. Por pierna.','Bajar sin control.'],
 escalon:['Subir un escalón','c','p','Sube con toda la planta y baja lento. Por pierna.','Impulsarte con el pie de abajo.'],
 extension:['Extensión de pierna','g','q','Sube hasta estirar y baja en 2 segundos.','Dejar caer el peso.'],
 curlfem:['Curl femoral en máquina','g','q','Lleva los talones hacia los glúteos y regresa lento.','Levantar la cadera.'],
 deslizante:['Curl de pierna con toalla','c','p','Boca arriba, talones sobre una toalla en piso liso. Cadera arriba, desliza los pies y vuelve.','Bajar la cadera.'],
 talonmaq:['Elevación de talones en máquina','g','q','Sube lo más alto que puedas, pausa y baja completo.','Rebotar.'],
 talonm:['Elevación de talones con mancuernas','m','d','De pie en un escalón. Sube, pausa y baja completo.','Rebotar.'],
 talon:['Elevación de talones','c','p','De pie, con apoyo en la pared. Sube, pausa y baja lento.','Hacerlo rápido.'],
 crunchpolea:['Abdominal en polea','g','q','De rodillas, enrolla el torso hacia el piso con el abdomen.','Jalar con los brazos.'],
 plancha:['Plancha','c','t','Codos bajo los hombros y cuerpo recto. Respira normal.','Dejar caer la cadera.'],
 equilibrio:['Equilibrio en un pie','c','t','De pie junto a una pared o mesa firme, por si la necesitas. Mitad del tiempo con cada pie.','Hacerlo lejos de un apoyo.'],
 bicho:['Bicho muerto','c','p','Boca arriba, brazos y piernas al aire. Baja brazo y pierna contrarios sin despegar la espalda.','Arquear la espalda baja.'],
 latm:['Elevaciones laterales','m','d','Codos casi rectos. Sube hasta la altura del hombro y baja lento.','Usar demasiado peso.'],
 latpolea:['Elevación lateral en polea','g','q','Un brazo a la vez, hasta la altura del hombro.','Subir el hombro.'],
 latbot:['Elevaciones laterales con botellas','c','p','Dos botellas de agua. Sube hasta la altura del hombro y baja lento.','Balancear el cuerpo.'],
 posmaq:['Apertura inversa en máquina','g','q','Pecho apoyado. Abre los brazos y junta los omóplatos.','Encoger los hombros.'],
 posm:['Pájaros con mancuernas','m','d','Torso inclinado y espalda recta. Abre los brazos hacia los lados.','Usar impulso.'],
 posbot:['Pájaros con botellas','c','p','Torso inclinado y espalda recta. Abre los brazos con dos botellas.','Usar impulso.'],
 curlm:['Curl de bíceps con mancuernas','m','d','Codos pegados al cuerpo. Sube y baja lento.','Balancear la espalda.'],
 curlpolea:['Curl de bíceps en polea','g','q','Codos quietos. Sube y baja controlado.','Mover los codos.'],
 curlmorral:['Curl de bíceps con morral','c','p','Agarra el morral por el asa con ambas manos. Codos quietos.','Balancear la espalda.'],
 tripolea:['Extensión de tríceps en polea','g','q','Codos pegados. Estira completo y regresa lento.','Abrir los codos.'],
 trim:['Extensión de tríceps sobre la cabeza','m','d','Una mancuerna con las dos manos. Baja detrás de la cabeza y estira.','Abrir mucho los codos.'],
 tricasa:['Flexión con manos juntas en la mesa','c','p','Manos juntas en una mesa firme. Codos pegados al cuerpo.','Abrir los codos.']};
// Movimiento: alternativas en orden de preferencia
const MOV={sent:['sentadilla','prensa','goblet','bulgara','sentlibre','silla'],bis:['rumano','rumanom','bisagra'],empH:['banca','pechomaq','pechomanc','inclinm','inclinada','flexion'],empV:['hombromaq','hombromanc','hombrobot'],tirH:['remopolea','remomanc','remodos','remomorral'],tirV:['jalon','pullover','remoancho'],glu:['hip','hipm','puente'],zan:['zancadam','bulgara','zancada','escalon'],cua:['extension','goblet','escalon','sentlibre'],fem:['curlfem','rumanom','deslizante'],pan:['talonmaq','talonm','talon'],cor:['equilibrio','plancha','bicho','crunchpolea'],lat:['latm','latpolea','latbot'],pos:['posmaq','posm','posbot'],bic:['curlm','curlpolea','curlmorral'],tri:['tripolea','trim','tricasa']};
const PRINCIPAL=['sent','bis','empH','empV','tirH','tirV','glu'],PIERNA=['sent','bis','glu','zan','cua','fem','pan'];
// Sesiones por orden de importancia. El 2 al final pide la segunda alternativa, para variar.
const SES={'Completo A':['sent','empH','tirH','fem','lat','cor'],'Completo B':['bis','tirV','empV','zan','tri','pan'],'Completo C':['sent2','empH2','tirH2','glu','bic','lat2'],
 'Torso A':['empH','tirH','empV','tirV','bic','tri'],'Pierna A':['sent','bis','cua','fem','pan','cor'],'Torso B':['tirV','empH2','tirH2','lat','tri','bic2'],'Pierna B':['glu','sent2','zan','fem','pan','cor2'],'Empuje':['empH','empV','empH2','lat','tri','cor'],'Tirón':['tirV','tirH','tirH2','pos','bic','pan'],
 'Casa A':['sent','empH','tirH','cor','glu'],'Casa B':['bis','empV','tirV','zan','pan'],'Casa C':['glu','zan','tirH2','empH2','cor2']};
const PLAN={1:['Completo A'],2:['Completo A','Completo B'],3:['Completo A','Completo B','Completo C'],4:['Torso A','Pierna A','Torso B','Pierna B'],5:['Torso A','Pierna A','Empuje','Tirón','Pierna B'],6:['Empuje','Tirón','Pierna A','Torso B','Pierna B','Torso A']};
const TIEMPOS={'10 minutos, 6 días':[6,3,2],'20 minutos, 3 días':[3,5,2],'30 minutos, 4 días':[4,5,3]}; // días, ejercicios, series
const SEMANA={1:[2],2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,4,5],6:[0,1,2,3,4,5]}; // 0 = lunes
const FUENTES=[['28698222','49 estudios: pasar de 1,6 g de proteína por kilo no dio más músculo.'],['27433992','15 estudios: más series por semana se asocian con más músculo.'],['22215165','Al comer de más, la grasa subió parecido con poca o mucha proteína: mandan las calorías.'],['35215506','49 estudios: los carbohidratos influyen poco en la fuerza si ya comiste y el entrenamiento no es muy largo.']];
