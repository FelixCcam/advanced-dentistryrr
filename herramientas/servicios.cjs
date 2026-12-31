/*
  Textos de las páginas de servicios, en español (es) e inglés (en).
  Después de cambiar algo, ejecuta: node herramientas/seo.cjs
  Los textos clínicos debe revisarlos el odontólogo.

  slug: carpeta de la página. No la cambies después de publicar: Google perdería la dirección.
  grupo: tarjeta de la portada donde aparece el enlace (estetica, implantes, ortodoncia, general).
  relacionados: ids de otros servicios de esta lista.
*/
module.exports = [
  {
    id: 'diseno', grupo: 'estetica', relacionados: ['carillas', 'blanqueamiento', 'coronas'],
    es: {
      slug: 'diseno-de-sonrisa', nombre: 'Diseño de sonrisa',
      titulo: 'Diseño de sonrisa en Cartagena | Dr. Rodrigo Rodelo',
      descripcion: 'Diseño de sonrisa en Cartagena: valoración, plan a tu medida y presupuesto antes de empezar. Atención en español e inglés. Agenda por WhatsApp.',
      intro: 'Un plan para mejorar el color, la forma y la proporción de tus dientes, pensado para tu rostro y tu mordida.',
      secciones: [
        ['¿Qué es un diseño de sonrisa?', 'No es un solo procedimiento. Es un plan que puede combinar blanqueamiento, resinas, carillas, coronas u ortodoncia, según lo que necesite cada persona.', 'La meta es que la sonrisa se vea armónica y que los dientes sigan cumpliendo bien su función al morder y al hablar.'],
        ['¿Para quién es?', 'Puede ayudarte si te incomodan manchas, dientes desgastados o fracturados, espacios, diferencias de tamaño o restauraciones antiguas que ya no combinan.', 'Si hay caries o enfermedad de las encías, eso se trata primero.']
      ],
      pasos: ['Conversamos sobre lo que quieres cambiar y revisamos dientes, encías y mordida.', 'Recibes las opciones de tratamiento con su presupuesto.', 'Se tratan primero los problemas de salud oral, si los hay.', 'Se realizan los procedimientos acordados y se controla el resultado.'],
      preguntas: [
        ['¿Cuánto cuesta un diseño de sonrisa en Cartagena?', 'Depende de los procedimientos, los materiales y el número de dientes. El presupuesto se entrega en la valoración.'],
        ['¿Siempre hay que poner carillas?', 'No. En algunos casos basta con un blanqueamiento o con resinas. Se define al revisar tus dientes.'],
        ['¿Hay que desgastar los dientes?', 'Depende del tratamiento. Algunas opciones necesitan poco o ningún desgaste y otras sí lo requieren. Pregúntalo antes de decidir.']
      ]
    },
    en: {
      slug: 'smile-design', nombre: 'Smile design',
      titulo: 'Smile Design in Cartagena, Colombia | Dr. Rodrigo Rodelo',
      descripcion: 'Smile design in Cartagena, Colombia. Get an assessment, a personal treatment plan and a quote before you start. English spoken. Book on WhatsApp.',
      intro: 'A plan to improve the color, shape and proportion of your teeth, built around your face and your bite.',
      secciones: [
        ['What is a smile design?', 'Smile design, also called a smile makeover, is a plan rather than a single procedure. It may combine whitening, bonding, veneers, crowns or orthodontics.', 'The aim is a balanced smile that also works well when you bite and speak.'],
        ['Visiting Cartagena for a smile makeover?', 'Message us before you book flights. Tell us your travel dates and what you would like to change, and send any recent X-rays you have.', 'The number of visits depends on the treatment, so the final plan is confirmed only after an in-person assessment.']
      ],
      pasos: ['We talk about what you want to change and check your teeth, gums and bite.', 'You receive your treatment options with a quote.', 'Any oral health problem is treated first.', 'The agreed procedures are carried out and the result is checked.'],
      preguntas: [
        ['How much does a smile makeover cost in Cartagena?', 'It depends on the procedures, materials and number of teeth. You receive your quote at the assessment.'],
        ['Do I need veneers?', 'Not always. Whitening or bonding is enough in some cases. This is decided after your teeth are examined.'],
        ['Can it be finished in one trip?', 'It depends on your plan. Share your dates before traveling so the visits can be discussed in advance.']
      ]
    }
  },
  {
    id: 'carillas', grupo: 'estetica', relacionados: ['diseno', 'blanqueamiento', 'coronas'],
    es: {
      slug: 'carillas-dentales', nombre: 'Carillas dentales',
      titulo: 'Carillas dentales en Cartagena | Dr. Rodrigo Rodelo',
      descripcion: 'Carillas dentales en Cartagena para mejorar forma, color y espacios. Conoce los materiales, los cuidados y el proceso. Valoración con presupuesto.',
      intro: 'Láminas delgadas que cubren la cara visible del diente para mejorar su color, forma o tamaño.',
      secciones: [
        ['Carillas de resina y de cerámica', 'Las de resina se modelan sobre el diente y suelen ser más fáciles de reparar. Las de cerámica se elaboran a la medida y luego se adhieren; resisten mejor las manchas.', 'La mejor opción depende del esmalte, la mordida, el cambio que buscas y tu presupuesto.'],
        ['¿Cuándo conviene esperar?', 'Las caries y la inflamación de las encías se tratan antes. Si aprietas o rechinas los dientes, dilo en la valoración: ese hábito puede fracturar las carillas.']
      ],
      pasos: ['Se revisan esmalte, encías y mordida.', 'Se eligen material, forma y color.', 'Se prepara el diente cuando el caso lo requiere.', 'Se adhieren o modelan las carillas y se ajusta la mordida.'],
      preguntas: [
        ['¿Cuánto duran las carillas dentales?', 'Varía según el material, la mordida, los hábitos y la higiene. Con el tiempo pueden necesitar reparación o cambio.'],
        ['¿Las carillas se pueden blanquear?', 'No. El blanqueamiento actúa sobre el diente natural. Si quieres dientes más claros, conviene blanquear antes de elegir el color.'],
        ['¿Cómo se cuidan?', 'Con cepillado, hilo dental y controles. Evita morder hielo, uñas u objetos duros.']
      ]
    },
    en: {
      slug: 'dental-veneers', nombre: 'Dental veneers',
      titulo: 'Dental Veneers in Cartagena, Colombia | Dr. Rodelo',
      descripcion: 'Dental veneers in Cartagena, Colombia. Compare porcelain and composite, learn what to ask and get a quote at your assessment. English spoken.',
      intro: 'Thin layers that cover the visible side of a tooth to improve its color, shape or size.',
      secciones: [
        ['Porcelain or composite veneers?', 'Composite is shaped directly on the tooth and is usually easier to repair. Porcelain veneers are custom made, then bonded, and resist staining better.', 'The right choice depends on your enamel, your bite, the change you want and your budget.'],
        ['What to ask before getting veneers abroad', 'Ask for the price per tooth, the exact material, how much enamel will be removed and how many visits are needed. Ask as well what happens if a veneer chips once you are home.', 'Tooth preparation can be irreversible, so take the time to understand your plan.']
      ],
      pasos: ['Your enamel, gums and bite are examined.', 'Material, shape and shade are chosen.', 'The tooth is prepared when the case requires it.', 'The veneers are bonded or shaped, and your bite is adjusted.'],
      preguntas: [
        ['How much do veneers cost in Cartagena?', 'The price depends on the material and the number of teeth. You receive a quote at your assessment.'],
        ['How long do veneers last?', 'It varies with the material, your bite, habits and hygiene. They may need repair or replacement over time.'],
        ['Can veneers be whitened?', 'No. Whitening works on natural teeth. If you want a lighter smile, whiten before choosing the veneer shade.']
      ]
    }
  },
  {
    id: 'blanqueamiento', grupo: 'estetica', relacionados: ['diseno', 'carillas', 'limpieza'],
    es: {
      slug: 'blanqueamiento-dental', nombre: 'Blanqueamiento dental',
      titulo: 'Blanqueamiento dental en Cartagena | Dr. Rodrigo Rodelo',
      descripcion: 'Blanqueamiento dental en Cartagena con valoración previa. Conoce qué manchas mejora, la sensibilidad y los cuidados posteriores. Agenda tu cita.',
      intro: 'Un tratamiento para aclarar el tono de los dientes naturales, siempre después de revisar que estén sanos.',
      secciones: [
        ['¿Qué manchas puede mejorar?', 'Suele responder mejor en dientes amarillentos por la edad o por café, té, vino y tabaco. Las manchas internas, como las causadas por algunos medicamentos o golpes, son más difíciles.', 'El resultado cambia de una persona a otra y no se puede garantizar un tono exacto.'],
        ['¿Por qué revisar los dientes primero?', 'Caries, encías inflamadas o dientes fisurados pueden aumentar las molestias. Además, las resinas, coronas y carillas no cambian de color y podrían quedar distintas.']
      ],
      pasos: ['Se identifica el origen de las manchas.', 'Se hace una limpieza si es necesaria.', 'Se protegen las encías y se aplica el producto indicado.', 'Recibes instrucciones para cuidar el resultado.'],
      preguntas: [
        ['¿El blanqueamiento duele?', 'Puede causar sensibilidad pasajera. Avisa si ya tienes dientes sensibles para tenerlo en cuenta.'],
        ['¿Cuánto dura el resultado?', 'Depende de tu alimentación, el tabaco y la higiene. El tono puede oscurecerse poco a poco.'],
        ['¿Puedo hacerlo durante el embarazo?', 'Lo habitual es aplazarlo. Informa siempre si estás embarazada o en lactancia.']
      ]
    },
    en: {
      slug: 'teeth-whitening', nombre: 'Teeth whitening',
      titulo: 'Teeth Whitening in Cartagena, Colombia | Dr. Rodelo',
      descripcion: 'Teeth whitening in Cartagena, Colombia, with a dental check first. Learn which stains respond, about sensitivity and aftercare. Book on WhatsApp.',
      intro: 'A treatment to lighten the shade of natural teeth, always after checking that they are healthy.',
      secciones: [
        ['Which stains respond best?', 'Yellowing from age, coffee, tea, wine or tobacco usually responds better. Stains inside the tooth, such as those caused by some medicines or an injury, are harder to lighten.', 'Results vary and no exact shade can be guaranteed.'],
        ['Whitening during a vacation', 'Leave time for a check-up before whitening, and tell us your travel dates. Your teeth may be sensitive for a short time, and you may be asked to avoid strongly colored food and drinks such as coffee and red wine.']
      ],
      pasos: ['The cause of the stains is identified.', 'Your teeth are cleaned if needed.', 'Your gums are protected and the product is applied.', 'You receive aftercare instructions.'],
      preguntas: [
        ['Does teeth whitening hurt?', 'It can cause temporary sensitivity. Let us know if your teeth are already sensitive.'],
        ['Will it change my crowns or veneers?', 'No. Crowns, veneers and fillings keep their color, so they may no longer match lighter teeth.'],
        ['How long does it last?', 'It depends on your diet, tobacco use and hygiene. The shade can darken gradually.']
      ]
    }
  },
  {
    id: 'implantes', grupo: 'implantes', relacionados: ['coronas', 'extracciones', 'diseno'],
    es: {
      slug: 'implantes-dentales', nombre: 'Implantes dentales',
      titulo: 'Implantes dentales en Cartagena | Dr. Rodrigo Rodelo',
      descripcion: 'Implantes dentales en Cartagena para reemplazar uno o varios dientes. Conoce las etapas, los requisitos y los cuidados. Valoración con presupuesto.',
      intro: 'Una raíz artificial que se coloca en el hueso y sostiene una corona, un puente o una prótesis.',
      secciones: [
        ['¿Cuándo se usa un implante?', 'Puede reemplazar un diente perdido sin tallar los vecinos. También puede dar soporte a un puente o ayudar a sujetar una prótesis cuando faltan varios dientes.'],
        ['¿Todas las personas son candidatas?', 'No siempre. Se revisan la cantidad de hueso, las encías, la mordida, el tabaco, las enfermedades y los medicamentos. La diabetes no controlada o ciertos tratamientos para los huesos requieren atención especial.', 'Lleva una lista de tus medicamentos a la valoración.']
      ],
      pasos: ['Se examina la boca y se estudian las imágenes necesarias.', 'Se planea el tratamiento y se entrega el presupuesto.', 'Se coloca el implante y se espera a que el hueso se una a él.', 'Se instala la corona, el puente o la prótesis y se programan controles.'],
      preguntas: [
        ['¿Cuánto cuesta un implante dental en Cartagena?', 'Depende del caso, los componentes y si se necesita injerto de hueso. Verifica si el presupuesto incluye implante, pilar y corona.'],
        ['¿Cuánto tarda el tratamiento?', 'La unión con el hueso suele tomar varios meses. Algunos casos permiten un diente provisional antes.'],
        ['¿Un implante puede fallar?', 'Sí. Puede haber infección o falta de unión con el hueso. Higiene, controles y no fumar ayudan a reducir el riesgo.']
      ]
    },
    en: {
      slug: 'dental-implants', nombre: 'Dental implants',
      titulo: 'Dental Implants in Cartagena, Colombia | Dr. Rodelo',
      descripcion: 'Dental implants in Cartagena, Colombia: stages, candidacy, travel planning and what your quote should include. English spoken. Book on WhatsApp.',
      intro: 'An artificial root placed in the bone to support a crown, a bridge or a denture.',
      secciones: [
        ['When is an implant used?', 'An implant can replace a missing tooth without trimming the teeth beside it. Implants can also support a bridge or help hold a denture when several teeth are missing.', 'Bone, gums, bite, smoking, medical conditions and medicines all affect whether you are a candidate.'],
        ['Planning implant treatment from abroad', 'Implants are often completed in stages because the bone usually needs several months to heal around them. You may need more than one trip.', 'Before traveling, send recent X-rays and a list of your medicines. Ask who will handle follow-up care at home.']
      ],
      pasos: ['Your mouth and the necessary images are examined.', 'Treatment is planned and you receive a quote.', 'The implant is placed and the bone is given time to heal.', 'The crown, bridge or denture is fitted and check-ups are scheduled.'],
      preguntas: [
        ['How much does a dental implant cost in Cartagena?', 'It depends on your case, the components and whether you need a bone graft. Check that your quote states whether the implant, abutment and crown are included.'],
        ['Can I get an implant in one trip?', 'Sometimes a first stage can be done in one trip, but the final tooth often comes later. It must be assessed case by case.'],
        ['Can implants fail?', 'Yes. Infection or poor bonding with the bone can occur. Good hygiene, check-ups and not smoking help reduce the risk.']
      ]
    }
  },
  {
    id: 'coronas', grupo: 'implantes', relacionados: ['implantes', 'endodoncia', 'carillas'],
    es: {
      slug: 'coronas-puentes-y-protesis', nombre: 'Coronas, puentes y prótesis',
      titulo: 'Coronas, puentes y prótesis dentales en Cartagena',
      descripcion: 'Coronas, puentes y prótesis dentales en Cartagena para restaurar o reemplazar dientes. Compara las opciones y recibe tu presupuesto en la valoración.',
      intro: 'Opciones de rehabilitación oral para proteger dientes debilitados o reemplazar los que faltan.',
      secciones: [
        ['¿En qué se diferencian?', 'La corona cubre un diente dañado o un implante. El puente reemplaza uno o más dientes apoyándose en los vecinos o en implantes. La prótesis removible reemplaza varios dientes, o todos, y se retira para limpiarla.'],
        ['¿Cómo se elige?', 'Influyen el estado de los dientes que quedan, el hueso, las encías, la facilidad de limpieza y el presupuesto. Si ya usas una prótesis que se mueve o lastima, conviene revisarla.']
      ],
      pasos: ['Se evalúan dientes, encías, hueso y mordida.', 'Se comparan las opciones y los materiales.', 'Se preparan los dientes y se toman registros.', 'Se prueba, ajusta e instala la restauración.'],
      preguntas: [
        ['¿Corona o resina?', 'Una resina puede bastar en daños pequeños. La corona se considera cuando el diente perdió mucha estructura.'],
        ['¿Cómo se limpia un puente?', 'Con cepillo y con hilo especial o cepillos interdentales para limpiar por debajo.'],
        ['¿Cuánto tarda acostumbrarse a una prótesis?', 'Varía. Al principio puede costar hablar o masticar, y suelen necesitarse ajustes.']
      ]
    },
    en: {
      slug: 'crowns-bridges-dentures', nombre: 'Crowns, bridges and dentures',
      titulo: 'Dental Crowns, Bridges and Dentures in Cartagena, Colombia',
      descripcion: 'Dental crowns, bridges and dentures in Cartagena, Colombia. Compare ways to restore or replace teeth and get a quote. English spoken.',
      intro: 'Ways to protect weakened teeth or replace the ones you are missing.',
      secciones: [
        ['What is the difference?', 'A crown covers a damaged tooth or an implant. A bridge replaces one or more teeth and is held by neighboring teeth or implants. A removable denture replaces several teeth, or all of them, and comes out for cleaning.'],
        ['How many visits will I need?', 'Crowns and bridges usually involve preparation, fitting and adjustment. Dentures may need several fittings. Share your travel dates early, and leave room for adjustments before you fly home.']
      ],
      pasos: ['Your teeth, gums, bone and bite are assessed.', 'You compare options and materials.', 'Teeth are prepared and records are taken.', 'The restoration is tried in, adjusted and fitted.'],
      preguntas: [
        ['Do I need a crown or a filling?', 'A filling may be enough for minor damage. A crown is considered when a tooth has lost much of its structure.'],
        ['Bridge or implant?', 'A bridge can be faster but may involve trimming nearby teeth. An implant avoids that but needs surgery and healing time.'],
        ['Can a loose denture be fixed?', 'Sometimes it can be adjusted or relined. In other cases, a new one is needed.']
      ]
    }
  },
  {
    id: 'ortodoncia', grupo: 'ortodoncia', relacionados: ['alineadores', 'limpieza', 'diseno'],
    es: {
      slug: 'ortodoncia', nombre: 'Ortodoncia con brackets',
      titulo: 'Ortodoncia y brackets en Cartagena | Dr. Rodrigo Rodelo',
      descripcion: 'Ortodoncia y brackets en Cartagena para corregir dientes apiñados, espacios y problemas de mordida. Conoce el proceso y agenda tu valoración.',
      intro: 'Tratamiento con brackets para mover los dientes poco a poco y mejorar su posición y la mordida.',
      secciones: [
        ['¿Qué puede corregir?', 'Dientes apiñados, girados o separados, y problemas de mordida como la cruzada, la abierta o la profunda. Los casos complejos pueden necesitar otros tratamientos.'],
        ['Cuidados con brackets', 'Los alimentos se acumulan con facilidad, así que el cepillado debe ser más cuidadoso. Evita alimentos duros o pegajosos y asiste a los controles.', 'Al terminar se usan retenedores, porque los dientes tienden a moverse de nuevo.']
      ],
      pasos: ['Se examinan los dientes y la mordida, y se solicitan los estudios necesarios.', 'Se explica el plan, el tiempo estimado y el presupuesto.', 'Se colocan los brackets y se hacen controles periódicos.', 'Se retiran y comienza el uso de retenedores.'],
      preguntas: [
        ['¿Cuánto dura la ortodoncia?', 'Depende del caso y de la asistencia a los controles. Muchos tratamientos toman entre uno y tres años.'],
        ['¿Los adultos pueden usar brackets?', 'Sí, si los dientes y las encías están en condiciones adecuadas.'],
        ['¿Los brackets duelen?', 'Es normal sentir presión o molestia unos días después de colocarlos o ajustarlos.']
      ]
    },
    en: {
      slug: 'orthodontics', nombre: 'Braces and orthodontics',
      titulo: 'Braces and Orthodontics in Cartagena, Colombia',
      descripcion: 'Braces and orthodontics in Cartagena, Colombia, for crowded teeth, gaps and bite problems. English spoken. Book your assessment on WhatsApp.',
      intro: 'Treatment with braces that moves teeth gradually to improve their position and your bite.',
      secciones: [
        ['What can braces correct?', 'Crowded, rotated or spaced teeth, and bite problems such as crossbite, open bite or deep bite. Complex cases may need other treatments as well.'],
        ['Orthodontics for residents and long stays', 'Braces need regular visits over many months, so they suit people living in Cartagena or staying long term. If you already have braces and are moving here, bring your records from your current orthodontist.']
      ],
      pasos: ['Your teeth and bite are examined and any necessary records are requested.', 'The plan, estimated time and quote are explained.', 'Braces are fitted and checked regularly.', 'Braces are removed and you start wearing retainers.'],
      preguntas: [
        ['How long does treatment take?', 'It depends on the case and on attending your visits. Many treatments take between one and three years.'],
        ['Can adults get braces?', 'Yes, provided their teeth and gums are in suitable condition.'],
        ['Why do I need a retainer?', 'Teeth tend to move back after treatment. A retainer helps hold them in place.']
      ]
    }
  },
  {
    id: 'alineadores', grupo: 'ortodoncia', relacionados: ['ortodoncia', 'blanqueamiento', 'diseno'],
    es: {
      slug: 'alineadores-invisibles', nombre: 'Alineadores invisibles',
      titulo: 'Alineadores y ortodoncia invisible en Cartagena',
      descripcion: 'Alineadores invisibles en Cartagena: cómo funcionan, cuántas horas se usan y cuándo conviene elegir brackets. Agenda tu valoración por WhatsApp.',
      intro: 'Férulas transparentes y removibles que mueven los dientes por etapas, sin brackets.',
      secciones: [
        ['¿Cómo funcionan?', 'Se usa una serie de férulas hechas a la medida. Cada una mueve ligeramente los dientes antes de pasar a la siguiente. A veces se pegan pequeños puntos de resina para guiar el movimiento.'],
        ['¿Alineadores o brackets?', 'Los alineadores se notan menos y se retiran para comer y cepillarse. A cambio, dependen de tu constancia: suelen usarse entre 20 y 22 horas al día.', 'Algunos movimientos complejos se controlan mejor con brackets.']
      ],
      pasos: ['Se revisa si los alineadores son adecuados para tu caso.', 'Se toman registros y se planea el movimiento.', 'Recibes las férulas y las instrucciones de uso.', 'Se hacen controles y, al final, se usan retenedores.'],
      preguntas: [
        ['¿Son realmente invisibles?', 'Son transparentes y discretos, aunque de cerca pueden notarse, sobre todo si llevan puntos de resina.'],
        ['¿Puedo comer con ellos?', 'No. Retíralos para comer y para tomar bebidas distintas al agua, y cepíllate antes de volver a usarlos.'],
        ['¿Qué pasa si pierdo una férula?', 'Avisa pronto. Según la etapa, se puede usar la anterior, pasar a la siguiente o repetirla.']
      ]
    },
    en: {
      slug: 'clear-aligners', nombre: 'Clear aligners',
      titulo: 'Clear Aligners in Cartagena, Colombia | Dr. Rodelo',
      descripcion: 'Clear aligners in Cartagena, Colombia: how they work, daily wear and how they compare with braces. English spoken. Book your assessment.',
      intro: 'Transparent, removable trays that move teeth in stages, without braces.',
      secciones: [
        ['How do clear aligners work?', 'You wear a series of custom-made trays. Each one moves your teeth slightly before you change to the next. Small resin attachments are sometimes bonded to teeth to guide the movement.'],
        ['Aligners or braces?', 'Aligners are less noticeable and come out for eating and brushing. They also depend on you: they are usually worn 20 to 22 hours a day.', 'Braces may offer better control for some complex movements. If you travel often, mention it so follow-up can be discussed.']
      ],
      pasos: ['We check whether aligners suit your case.', 'Records are taken and the movement is planned.', 'You receive your trays and instructions.', 'Progress is checked, and retainers are worn at the end.'],
      preguntas: [
        ['Are clear aligners really invisible?', 'They are transparent and discreet, but can be noticed up close, especially with attachments.'],
        ['Can I eat with aligners in?', 'No. Remove them to eat and to drink anything other than water, then brush before putting them back.'],
        ['What if I lose a tray while traveling?', 'Contact us promptly. Depending on the stage, you may wear the previous tray, move to the next or need a replacement.']
      ]
    }
  },
  {
    id: 'endodoncia', grupo: 'general', relacionados: ['coronas', 'urgencias', 'limpieza'],
    es: {
      slug: 'endodoncia', nombre: 'Endodoncia',
      titulo: 'Endodoncia en Cartagena | Tratamiento de conducto',
      descripcion: 'Endodoncia o tratamiento de conducto en Cartagena. Conoce las señales, el procedimiento y los cuidados para conservar tu diente. Agenda por WhatsApp.',
      intro: 'El tratamiento de conducto limpia el interior del diente cuando el nervio está inflamado o infectado, para intentar conservarlo.',
      secciones: [
        ['Señales que conviene revisar', 'Dolor intenso o espontáneo, sensibilidad al calor o al frío que no pasa, dolor al morder, cambio de color o una bolita con pus en la encía. A veces no hay dolor y se descubre en una radiografía.'],
        ['¿Qué pasa después?', 'El diente puede quedar sensible unos días. También necesita una restauración definitiva, que puede ser una resina o una corona, para evitar fracturas y nuevas filtraciones.']
      ],
      pasos: ['Se examina el diente y se toma una radiografía.', 'Se aplica anestesia local.', 'Se limpian, desinfectan y sellan los conductos.', 'Se restaura el diente y se controla su evolución.'],
      preguntas: [
        ['¿La endodoncia duele?', 'Se realiza con anestesia local. Después puede haber molestias durante unos días.'],
        ['¿Se hace en una sola cita?', 'Algunas sí. Otras requieren más de una, según el diente y la infección.'],
        ['¿Es mejor sacar el diente?', 'Si se puede restaurar, conservarlo suele ser una buena opción. Si está muy destruido o fracturado, puede ser necesaria la extracción.']
      ]
    },
    en: {
      slug: 'root-canal', nombre: 'Root canal treatment',
      titulo: 'Root Canal Treatment in Cartagena, Colombia',
      descripcion: 'Root canal treatment in Cartagena, Colombia. Learn the warning signs, what happens and how the tooth is restored. English spoken. Book on WhatsApp.',
      intro: 'A treatment that cleans the inside of a tooth when its nerve is inflamed or infected, to try to save it.',
      secciones: [
        ['Signs you should have checked', 'Severe or spontaneous pain, lingering sensitivity to heat or cold, pain when biting, a darkened tooth or a pimple on the gum. Sometimes there is no pain and the problem appears on an X-ray.'],
        ['Tooth pain during your trip', 'Message us with your symptoms and travel dates. If treatment cannot be finished before you leave, ask for your X-rays and a treatment summary for your dentist at home.', 'The tooth will also need a permanent filling or crown.']
      ],
      pasos: ['The tooth is examined and X-rayed.', 'Local anesthetic is given.', 'The canals are cleaned, disinfected and sealed.', 'The tooth is restored and its healing is checked.'],
      preguntas: [
        ['Is a root canal painful?', 'It is done under local anesthetic. You may feel some soreness for a few days afterward.'],
        ['How many visits does it take?', 'Some are completed in one visit. Others need more, depending on the tooth and the infection.'],
        ['Is it better to remove the tooth?', 'If the tooth can be restored, saving it is often a good option. A badly broken tooth may need to be removed.']
      ]
    }
  },
  {
    id: 'limpieza', grupo: 'general', relacionados: ['blanqueamiento', 'endodoncia', 'ortodoncia'],
    es: {
      slug: 'limpieza-dental-y-resinas', nombre: 'Limpieza dental y resinas',
      titulo: 'Limpieza dental y resinas en Cartagena | Dr. Rodelo',
      descripcion: 'Limpieza dental, valoración y resinas en Cartagena para prevenir y tratar caries. Atención de lunes a sábado en el centro. Agenda por WhatsApp.',
      intro: 'Odontología general para revisar tu boca, retirar placa y sarro, y reparar caries o pequeñas fracturas.',
      secciones: [
        ['Limpieza dental', 'El sarro no sale con el cepillo. La limpieza lo retira y ayuda a controlar la inflamación de las encías. Si hay enfermedad debajo de la encía, puede ser necesario un tratamiento más profundo.'],
        ['Resinas dentales', 'La resina repara caries y fracturas pequeñas con un material del color del diente. Tratar la caries temprano ayuda a conservar más estructura y puede evitar una endodoncia.']
      ],
      pasos: ['Se revisan dientes, encías y restauraciones.', 'Se explica qué necesita atención y su costo.', 'Se realiza la limpieza o se retira la caries y se coloca la resina.', 'Recibes recomendaciones y la fecha sugerida del próximo control.'],
      preguntas: [
        ['¿Cada cuánto debo hacerme una limpieza?', 'Depende de tu riesgo de caries y del estado de tus encías. El odontólogo te indicará la frecuencia.'],
        ['¿La limpieza daña el esmalte?', 'Una limpieza bien realizada no lo desgasta de forma importante. Puede haber sensibilidad por poco tiempo.'],
        ['¿Cuánto dura una resina?', 'Depende del tamaño, la mordida y la higiene. En los controles se revisa si está desgastada o filtrada.']
      ]
    },
    en: {
      slug: 'dental-cleaning-fillings', nombre: 'Dental cleaning and fillings',
      titulo: 'Dental Cleaning and Fillings in Cartagena, Colombia',
      descripcion: 'Dental cleaning, check-ups and tooth-colored fillings in Cartagena, Colombia. English spoken, Monday to Saturday. Book on WhatsApp.',
      intro: 'General dentistry to check your mouth, remove plaque and tartar, and repair cavities or small fractures.',
      secciones: [
        ['Dental cleaning', 'Brushing does not remove tartar. A cleaning does, and it helps control gum inflammation. If there is disease below the gumline, deeper treatment may be needed.'],
        ['Tooth-colored fillings', 'Composite resin repairs cavities and small fractures with a material that matches the tooth. Early treatment helps preserve more of the tooth and may avoid a root canal.', 'Living in Cartagena or passing through? The office is in the City Bank Building, on Calle 35.']
      ],
      pasos: ['Your teeth, gums and existing fillings are checked.', 'You learn what needs attention and what it costs.', 'Your teeth are cleaned, or the cavity is removed and filled.', 'You receive advice and a suggested date for your next check-up.'],
      preguntas: [
        ['How often should I have a cleaning?', 'It depends on your risk of cavities and the health of your gums. Your dentist will suggest how often.'],
        ['Can a lost filling be replaced?', 'Often, yes. The tooth must be checked first, because it may need a larger restoration.'],
        ['How long do fillings last?', 'It depends on their size, your bite and your hygiene. They are checked for wear or leaks at your visits.']
      ]
    }
  },
  {
    id: 'extracciones', grupo: 'general', relacionados: ['implantes', 'urgencias', 'coronas'],
    es: {
      slug: 'extracciones-y-cordales', nombre: 'Extracciones y cordales',
      titulo: 'Extracción de cordales y muelas del juicio en Cartagena',
      descripcion: 'Extracción de dientes, cordales y muelas del juicio en Cartagena. Conoce cuándo se retiran, los cuidados y la recuperación. Agenda tu valoración.',
      intro: 'Extracción de dientes que no se pueden conservar y de cordales, o muelas del juicio, que causan problemas.',
      secciones: [
        ['¿Hay que sacar siempre las cordales?', 'No. Se considera cuando causan dolor, infecciones repetidas, caries o daño al diente vecino, o cuando no tienen espacio para salir. Si están sanas y se pueden limpiar, puede bastar con controlarlas.'],
        ['Cuidados después de la extracción', 'Muerde la gasa como te indiquen, descansa y come alimentos blandos. No fumes, no uses pitillo y no te enjuagues con fuerza el primer día.', 'Consulta pronto si el sangrado no cede, tienes fiebre o el dolor aumenta después de unos días.']
      ],
      pasos: ['Se revisan tu historia médica, tus medicamentos y las radiografías.', 'Se explican los riesgos y las alternativas.', 'Se aplica anestesia local y se retira el diente.', 'Recibes instrucciones y un control si es necesario.'],
      preguntas: [
        ['¿Cuánto tarda la recuperación?', 'Las molestias e inflamación suelen mejorar en pocos días. Una cirugía de cordales puede tomar más tiempo.'],
        ['¿Debo suspender mis medicamentos?', 'No los suspendas por tu cuenta. Informa si tomas anticoagulantes o medicamentos para los huesos.'],
        ['¿Debo reemplazar el diente?', 'Las cordales normalmente no se reemplazan. Para otros dientes se puede evaluar un implante, un puente o una prótesis.']
      ]
    },
    en: {
      slug: 'tooth-extraction-wisdom-teeth', nombre: 'Tooth extraction and wisdom teeth',
      titulo: 'Wisdom Teeth and Tooth Extraction in Cartagena, Colombia',
      descripcion: 'Tooth extraction and wisdom teeth removal in Cartagena, Colombia. Learn when it is needed, recovery and aftercare. English spoken.',
      intro: 'Removal of teeth that cannot be saved and of wisdom teeth that are causing problems.',
      secciones: [
        ['Do wisdom teeth always need to come out?', 'No. Removal is considered when they cause pain, repeated infections, decay or damage to the next tooth, or when they have no room to come in. Healthy wisdom teeth that can be cleaned may only need monitoring.'],
        ['Recovery and travel', 'Rest, eat soft food, and avoid smoking, straws and forceful rinsing on the first day. Also avoid strenuous exercise and swimming until your dentist says it is safe.', 'Tell us if you have a flight soon. Seek care promptly for bleeding that will not stop, fever, or pain that worsens after a few days.']
      ],
      pasos: ['Your medical history, medicines and X-rays are reviewed.', 'Risks and alternatives are explained.', 'Local anesthetic is given and the tooth is removed.', 'You receive instructions and a follow-up if needed.'],
      preguntas: [
        ['How long does recovery take?', 'Soreness and swelling often improve within days. Wisdom tooth surgery can take longer.'],
        ['Should I stop my medicines?', 'Do not stop them on your own. Tell us if you take blood thinners or medicines for your bones.'],
        ['Do I need to replace the tooth?', 'Wisdom teeth are not normally replaced. For other teeth, an implant, bridge or denture can be considered.']
      ]
    }
  },
  {
    id: 'urgencias', grupo: 'general', relacionados: ['endodoncia', 'extracciones', 'limpieza'],
    es: {
      slug: 'urgencias-odontologicas', nombre: 'Urgencias odontológicas',
      titulo: 'Urgencias odontológicas en Cartagena | Dr. Rodelo',
      descripcion: 'Urgencias odontológicas en Cartagena: dolor de muela, diente roto o corona caída. Escribe por WhatsApp para confirmar disponibilidad. Lunes a sábado.',
      intro: '¿Dolor de muela, un diente roto o una corona caída? Escribe por WhatsApp para confirmar si hay disponibilidad.',
      secciones: [
        ['Qué hacer mientras te atienden', 'Si se cayó un diente permanente, tómalo por la corona, no por la raíz. Si está sucio, enjuágalo unos segundos. Intenta volver a ponerlo en su lugar o guárdalo en leche, y busca atención de inmediato. Los dientes de leche no se vuelven a colocar.', 'Si se fracturó un diente o se cayó una corona, guarda las piezas. No pongas aspirina sobre la encía: puede quemarla.'],
        ['Cuándo ir a un hospital', 'Ve a urgencias médicas si tienes dificultad para respirar o tragar, hinchazón que avanza hacia el ojo o el cuello, sangrado que no se detiene o un golpe fuerte en la cabeza o la cara.', 'El consultorio no atiende las 24 horas. Fuera del horario, no esperes una respuesta si los síntomas son graves.']
      ],
      pasos: ['Escribe qué ocurrió, desde cuándo y si hay hinchazón o fiebre.', 'Confirmamos si podemos atenderte y a qué hora.', 'Se examina la causa y se busca aliviar el problema.', 'Se explica el tratamiento definitivo y su presupuesto.'],
      preguntas: [
        ['¿Atienden urgencias sin cita?', 'Escribe antes por WhatsApp. La atención depende de la disponibilidad dentro del horario.'],
        ['¿Un absceso se cura solo?', 'No conviene esperar. Aunque el dolor baje, la infección puede continuar y necesita tratar la causa.'],
        ['¿Qué hago si se cayó una corona?', 'Guárdala, evita masticar por ese lado y pide una cita. No uses pegamentos caseros.']
      ]
    },
    en: {
      slug: 'dental-emergency', nombre: 'Dental emergencies',
      titulo: 'Emergency Dentist in Cartagena, Colombia | Dr. Rodelo',
      descripcion: 'Dental emergency in Cartagena, Colombia? Toothache, broken tooth or lost crown: message us in English on WhatsApp to check availability.',
      intro: 'Toothache, broken tooth or lost crown? Message us in English on WhatsApp to check availability.',
      secciones: [
        ['What to do while you wait', 'If a permanent tooth is knocked out, hold it by the crown, not the root. If it is dirty, rinse it for a few seconds. Try to put it back in place or keep it in milk, and get care immediately. Baby teeth should not be put back.', 'If a tooth breaks or a crown falls off, keep the pieces. Never place aspirin on your gum, as it can burn it.'],
        ['When to go to a hospital', 'Go to a hospital emergency room if you have trouble breathing or swallowing, swelling that spreads toward your eye or neck, bleeding that will not stop, or a serious blow to the head or face.', 'The office is not open 24 hours. If symptoms are severe outside opening hours, do not wait for a reply.']
      ],
      pasos: ['Tell us what happened, when it started and whether you have swelling or fever.', 'We confirm whether we can see you and at what time.', 'The cause is examined and we work to relieve the problem.', 'The definitive treatment and quote are explained.'],
      preguntas: [
        ['Can I walk in?', 'Please message us on WhatsApp first. Care depends on availability during opening hours.'],
        ['Will my travel insurance cover it?', 'Check with your insurer before treatment. Ask us for the documents they require, such as a receipt or a treatment summary.'],
        ['What if my crown fell off?', 'Keep it, avoid chewing on that side and ask for an appointment. Do not use household glue.']
      ]
    }
  }
];
