/*
  OPINIONES DE GOOGLE
  Copia aquí las opiniones tal como están en la ficha de Google, sin cambiar el texto.
  No se actualizan solas: para agregar o quitar una, edita esta lista.
  Publica solo opiniones de pacientes que lo hayan autorizado.

  Ejemplo:
  { nombre: 'Nombre A.', estrellas: 5, idioma: 'es', texto: `Texto exacto de la opinión.`, traduccion: `Texto en inglés.` },

  estrellas: de 1 a 5, como en Google. Si no se conoce, omite el campo y no se muestran.
  idioma: idioma en que se escribió la opinión, 'es' o 'en'.
  traduccion: opcional. Se muestra en la página del otro idioma, indicando que es una traducción.
  Con la lista vacía solo se muestra el botón "Ver todas en Google".
  Después ejecuta: node herramientas/seo.cjs
*/
const REVIEWS = [
  {
    nombre: 'Frank G.', estrellas: 5, idioma: 'es',
    texto: `Tuve una experiencia excepcional en la clínica del Dr. Rodrigo Rodelo. Desde el momento en que llegué, el ambiente fue acogedor y el personal fue muy amable. El Dr. Rodelo demostró ser un profesional altamente calificado, explicando cada procedimiento de manera clara y respondiendo todas mis preguntas con paciencia.
Su atención al detalle y su enfoque en la odontología estética resultaron en una sonrisa renovada para mí. Aprecio mucho su compromiso con la técnica digital, que hizo que el tratamiento fuera más preciso y cómodo. Sin duda, recomendaría al Dr. Rodelo a cualquier persona que busque un dentista de confianza en Cartagena.
¡Definitivamente volveré para mis chequeos periódicos!`,
    traduccion: `I had an exceptional experience at Dr. Rodrigo Rodelo's clinic. From the moment I arrived, the atmosphere was welcoming and the staff were very kind. Dr. Rodelo proved to be a highly qualified professional, explaining each procedure clearly and patiently answering all my questions.
His attention to detail and his focus on cosmetic dentistry resulted in a renewed smile for me. I really appreciate his commitment to digital techniques, which made the treatment more precise and comfortable. Without a doubt, I would recommend Dr. Rodelo to anyone looking for a dentist they can trust in Cartagena.
I will definitely be back for my regular check-ups!`
  },
  {
    nombre: 'Jocelyn C.', estrellas: 5, idioma: 'es',
    texto: `Fui atendida por el dentista Rodrigo y su equipo, y la experiencia fue muy positiva. Fueron súper profesionales y amables en todo momento. Llegué con una urgencia y me atendieron de inmediato, lo que agradezco muchísimo.
Vengo de Chile y me sentía vulnerable, pero acá me hicieron sentir tranquila y acompañada desde el primer momento. Sin duda, un lugar totalmente recomendable por su calidad humana y profesionalismo.`,
    traduccion: `I was treated by the dentist Rodrigo and his team, and the experience was very positive. They were super professional and kind at all times. I arrived with an emergency and they saw me immediately, which I really appreciate.
I come from Chile and was feeling vulnerable, but here they made me feel calm and supported from the very first moment. Without a doubt, a place I would fully recommend for its human warmth and professionalism.`
  },
  {
    nombre: 'Felix C.', estrellas: 5, idioma: 'es',
    texto: `Mi experiencia en la cita odontológica fue excelente. Desde la atención en la recepción hasta el trato del odontólogo, todo fue muy profesional y amable. Me explicaron cada procedimiento con claridad, el consultorio estaba impecable`,
    traduccion: `My experience at the dental appointment was excellent. From the service at reception to the way the dentist treated me, everything was very professional and kind. They explained each procedure to me clearly, the office was spotless`
  }
];
