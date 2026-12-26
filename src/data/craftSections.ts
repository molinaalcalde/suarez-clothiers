export interface CraftSection {
  id: string;
  eyebrow: string;
  title: string;
  content: string;
}

export interface CraftMill {
  name: string;
  origin: string;
  specialty: string;
}

export interface CraftData {
  heroTitle: string;
  heroSubtitle: string;
  sections: CraftSection[];
  mills: CraftMill[];
  purityStatement: string;
  faqs: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
}

export const craftData: CraftData = {
  heroTitle: "35 Hours. 28 Measurements. One Pattern. Yours.",
  heroSubtitle: "Every Suarez e Hijos garment is built entirely by hand — from the first posture reading to the final pressed seam. No shortcuts. No machines where hands belong. No exceptions.",

  sections: [
    {
      id: "full-canvas",
      eyebrow: "The Foundation",
      title: "Full-Canvas Construction",
      content: `A full-canvas garment uses a floating layer of horsehair and wool chest piece that extends the entire length of the jacket front, hand-shaped to the wearer's body over multiple fittings. Unlike fused (glued) construction, the canvas moves independently of the outer cloth, allowing the jacket to drape naturally over your chest and shoulders.

This independence is what gives a bespoke jacket its life. Over months of wear, the horsehair canvas molds to your posture — conforming to your shoulder pitch, chest curvature, and natural stance. A fused jacket cannot adapt. Its adhesive breaks down within a few years, causing bubbling and delamination. A full-canvas jacket improves with time.

At Suarez e Hijos, every garment — from suits to overcoats to sport coats — is built on this foundation. We offer no fused construction. We offer no half-canvas shortcuts. The floating chest piece is non-negotiable.`,
    },
    {
      id: "28-measurements",
      eyebrow: "The Reading",
      title: "The 28-Measurement System",
      content: `We do not take simple tape measurements. We perform a postural reading — a systematic evaluation of how your body stands, moves, and distributes weight. Twenty-eight distinct measurements capture:

- **Shoulder pitch** — the angle of each shoulder relative to horizontal. Most men carry one shoulder slightly lower than the other.
- **Chest prominence** — the forward projection of the chest, which determines how much room the canvas needs to accommodate your frame.
- **Hip tilt** — the angle of the pelvis, which affects trouser rise and jacket skirt balance.
- **Natural stance** — how your feet naturally position themselves, which influences the hang of the trouser leg.
- **Arm hang** — the resting position and rotation of each arm, which determines sleeve pitch and length.
- **Collar-to-waist and waist-to-knee ratios** — proportional measurements that determine jacket length and trouser break.

These measurements become a paper pattern drafted by hand — a unique blueprint of your body. This pattern is archived permanently under your name. It is the foundation for every future commission, updated as your body changes over time.`,
    },
    {
      id: "hand-techniques",
      eyebrow: "The Craft",
      title: "Hand Techniques",
      content: `Every structural element of a Suarez e Hijos garment is executed by hand. These are not decorative choices — they produce results that machines cannot replicate.

**Pad Stitching** — Hundreds of tiny hand stitches placed through the canvas and lapel cloth, each one setting the angle and spring of the lapel roll. The tension of each stitch varies based on the fabric weight and the desired roll. A machine applies uniform tension; a hand adjusts with every stitch.

**Pick Stitching** — Visible hand stitching along the lapel edge, pocket welts, and collar at 8 stitches per inch. This creates a softer, more refined edge than machine stitching. It also allows the tailor to control the ease of the fabric around curves.

**Milanese Buttonholes** — Each buttonhole is cut by hand with a chisel and stitched using the Milanese technique — a process that takes approximately 15 minutes per buttonhole. The result is a buttonhole with a corded edge that resists fraying and maintains its shape for the life of the garment.

**Hand-Set Sleeves** — The sleeve is eased into the armhole by hand, with the fullness distributed evenly around the sleeve head. This produces a clean, rounded shoulder that no machine can replicate because the ease must be adjusted continuously around the circumference.

**Felled Seams** — Interior seams are pressed open and hand-tacked flat, creating a smooth interior that slides easily over shirts and linings. No exposed raw edges, no bulk.`,
    },
    {
      id: "fitting-journey",
      eyebrow: "The Journey",
      title: "The Three-Fitting Process",
      content: `Every bespoke commission follows the same three-step process, refined over decades of practice.

**Week 1 — Consultation & Measurement**
We meet at your office, home, or private club. Over 60-90 minutes, we take 28 posture measurements, discuss your wardrobe goals, and walk you through curated cloth books from the world's finest mills. You select your cloth, lining, buttons, and style details. A paper pattern is drafted by hand.

**Week 4 — Basted Canvas Fitting**
The jacket arrives in its structural form — canvas basted to cloth, seams left open for adjustment. You try it on while we evaluate drape, shoulder balance, chest suppression, and arm pitch. We mark corrections directly on the cloth. This is the most critical fitting: the moment the two-dimensional pattern meets your three-dimensional body.

**Week 7 — Final Fitting & Delivery**
The completed garment — fully canvassed, hand-finished, pressed, and ready. We verify every detail: lapel roll, collar hug, trouser break, pocket placement. Minor adjustments are made on the spot. Your pattern is archived permanently under your name for future commissions.

This timeline applies to suits, sport coats, overcoats, and evening wear. Trousers and shirts follow a compressed schedule of two fittings over approximately five weeks.`,
    },
  ],

  mills: [
    { name: "Loro Piana", origin: "Quarona, Italy", specialty: "Super 150s worsted, cashmere, vicuña. The world's most prestigious mill for luxury suiting and outerwear fabrics." },
    { name: "Dormeuil", origin: "Paris, France", specialty: "High-twist travel worsteds, Amadeus 365, and performance fabrics. Crease-resistant cloth engineered for the modern gentleman." },
    { name: "Holland & Sherry", origin: "London, England", specialty: "English worsteds, Sherry Twill, and tropical weights. The definitive source for structured, characterful suiting." },
    { name: "Scabal", origin: "Brussels, Belgium", specialty: "Superfine merinos, silk blends, and barathea evening cloth. Belgian precision meets luxury." },
    { name: "Fox Brothers", origin: "Wellington, Somerset", specialty: "Flannels and melton since 1772. The world's most storied flannel mill — no equal for cold-weather tailoring." },
    { name: "W. Bill", origin: "Huddersfield, England", specialty: "Harris Tweed, Donegal, and heritage checks. Protected-origin hand-woven tweeds for sport coats and country wear." },
    { name: "Dugdale Bros", origin: "Huddersfield, England", specialty: "Yorkshire flannels and covert cloths. Dense, heavy-weight English fabrics for overcoats and winter suiting." },
    { name: "Thomas Mason", origin: "Bergamo, Italy", specialty: "Fine shirting in broadcloth, poplin, and Oxford. The standard-bearer for Italian dress shirt fabrics." },
  ],

  purityStatement: "No made-to-measure. No off-the-rack. No fused construction. No machine-sewn buttonholes. No shortcuts where craft belongs. Every garment built entirely by hand, from a unique paper pattern, for one client.",

  faqs: [
    {
      question: "What makes Suarez e Hijos different from other tailors?",
      answer: "Three things distinguish our practice. First, we build exclusively bespoke — no made-to-measure, no modified factory patterns, no machine-sewn structural elements. Every garment starts as a blank piece of cloth and a hand-drafted paper pattern unique to your body. Second, we travel to you. We meet clients at their offices, homes, and private clubs across New York, New Jersey, Palm Beach, Chicago, Dallas, and Beverly Hills — there is no shop to visit, no appointment to squeeze between errands. Third, we archive your pattern permanently. Once your body is measured and your pattern is confirmed, every future commission builds on that foundation. Your tenth suit fits better than your first because we refine the pattern continuously based on what we learn from each garment. This is the advantage of a long-term relationship with a single tailor rather than a transactional encounter with a brand.",
    },
    {
      question: "How long does it take to learn bespoke tailoring?",
      answer: "A bespoke tailor's training typically spans seven to ten years. The first three to four years are spent as an apprentice, learning to cut patterns, baste canvas, and execute hand stitching under the supervision of a master cutter. The next two to three years involve working independently on progressively more complex garments — from trousers and waistcoats to full suits and overcoats. The final years are spent developing the judgment that separates competent tailoring from exceptional tailoring: the ability to read a body and predict how cloth will behave, to adjust a pattern based on a client's posture rather than just their measurements, and to solve construction problems that no textbook addresses. This depth of training is why bespoke tailoring cannot be automated or abbreviated. Each garment requires decisions that only a trained eye and an experienced hand can make — decisions that accumulate over 35 hours of construction.",
    },
    {
      question: "Why is bespoke tailoring more expensive than ready-to-wear?",
      answer: "The cost difference reflects two things: materials and labor. A Suarez e Hijos suit uses cloth from mills like Loro Piana, Dormeuil, and Holland & Sherry — fabrics that are significantly more expensive than the blended synthetics used in most ready-to-wear. The horsehair canvas, Bemberg lining, mother-of-pearl buttons, and silk thread add further material cost. But the primary driver is labor: a bespoke suit requires approximately 35 hours of skilled hand construction, spread across multiple fittings and corrections. A factory suit requires approximately 2 to 4 hours of machine time. When you commission a bespoke garment, you are paying for the undivided attention of a trained tailor who is building a unique garment for your body alone — not supervising a production line of identical units. The result is a garment that fits your body precisely, improves with wear, and lasts fifteen to twenty-five years with proper care.",
    },
    {
      question: "Can I bring my own fabric?",
      answer: "Yes, we accept client-supplied fabrics. However, we strongly recommend selecting from our curated cloth books during the consultation. We carry fabrics from every major mill — Loro Piana, Dormeuil, Holland & Sherry, Scabal, Fox Brothers, W. Bill, Dugdale Bros, and more — which means the selection available to you is comprehensive. More importantly, we know these fabrics intimately: how they drape, how they press, how they age, and how they interact with different construction methods. When a client brings an unfamiliar fabric, we cannot guarantee the same level of predictability in the finished garment. If you do supply your own cloth, we ask that you provide at least 3.5 meters for a two-piece suit or 4.5 meters for a three-piece, and that the fabric arrives at least one week before the consultation so we can evaluate its hand and behavior before cutting.",
    },
    {
      question: "Do you offer alterations on existing garments?",
      answer: "We do not perform alterations on garments made by other tailors or brands. Our practice is exclusively bespoke construction — building garments from scratch using our own patterns and methods. Altering another maker's garment requires working within their construction decisions, which may conflict with our standards and techniques. However, we do maintain and adjust garments that we have made. If your body changes over time — weight gain, weight loss, or postural shifts — we can update your existing Suarez e Hijos garments and revise your archived pattern to reflect the changes. This is one of the advantages of bespoke over ready-to-wear: because we built the garment and hold the pattern, we know exactly how it was constructed and where adjustments can be made without compromising the integrity of the structure.",
    },
  ],

  metaTitle: "The Craft — Bespoke Tailoring Process | Suarez e Hijos",
  metaDescription: "35 hours of hand construction. 28 posture measurements. Full-canvas bespoke tailoring with cloth from Loro Piana, Dormeuil, and Holland & Sherry. Discover the craft behind Suarez e Hijos.",
};

export const craftDataEs: CraftData = {
  heroTitle: "35 Horas. 28 Medidas. Un Patrón. El Suyo.",
  heroSubtitle: "Cada prenda de Suarez e Hijos se construye enteramente a mano — desde la primera lectura postural hasta la última costura planchada. Sin atajos. Sin máquinas donde pertenecen las manos. Sin excepciones.",

  sections: [
    {
      id: "full-canvas",
      eyebrow: "La Fundación",
      title: "Construcción Full-Canvas",
      content: `Una prenda full-canvas utiliza una capa flotante de entretela de crin de caballo y lana que se extiende a lo largo de todo el frente de la chaqueta, moldeada a mano sobre el cuerpo del portador a lo largo de múltiples pruebas. A diferencia de la construcción fusionada (pegada), la entretela se mueve independientemente de la tela exterior, permitiendo que la chaqueta caiga naturalmente sobre su pecho y hombros.

Esta independencia es lo que le da vida a una chaqueta a medida. Con meses de uso, la entretela de crin se amolda a su postura — conformándose a la inclinación de sus hombros, la curvatura de su pecho y su postura natural. Una chaqueta fusionada no puede adaptarse. Su adhesivo se degrada en pocos años, causando burbujas y delaminación. Una chaqueta full-canvas mejora con el tiempo.

En Suarez e Hijos, cada prenda — desde trajes hasta abrigos y sport coats — se construye sobre esta base. No ofrecemos construcción fusionada. No ofrecemos atajos de half-canvas. La entretela flotante no es negociable.`,
    },
    {
      id: "28-measurements",
      eyebrow: "La Lectura",
      title: "El Sistema de 28 Medidas",
      content: `No tomamos simples medidas con cinta. Realizamos una lectura postural — una evaluación sistemática de cómo su cuerpo se para, se mueve y distribuye el peso. Veintiocho medidas distintas capturan:

- **Inclinación del hombro** — el ángulo de cada hombro relativo a la horizontal. La mayoría de los hombres llevan un hombro ligeramente más bajo que el otro.
- **Prominencia del pecho** — la proyección hacia adelante del pecho, que determina cuánto espacio necesita la entretela.
- **Inclinación de cadera** — el ángulo de la pelvis, que afecta el tiro del pantalón y el equilibrio del faldón de la chaqueta.
- **Postura natural** — cómo se posicionan naturalmente sus pies, lo que influye en la caída de la pierna del pantalón.
- **Caída del brazo** — la posición de descanso y rotación de cada brazo, que determina la inclinación y largo de la manga.
- **Proporciones cuello-cintura y cintura-rodilla** — medidas proporcionales que determinan el largo de la chaqueta y la caída del pantalón.

Estas medidas se convierten en un patrón de papel trazado a mano — un plano único de su cuerpo. Este patrón se archiva permanentemente bajo su nombre.`,
    },
    {
      id: "hand-techniques",
      eyebrow: "El Oficio",
      title: "Técnicas a Mano",
      content: `Cada elemento estructural de una prenda de Suarez e Hijos se ejecuta a mano. Estas no son decisiones decorativas — producen resultados que las máquinas no pueden replicar.

**Pad Stitching** — Cientos de diminutas puntadas a mano colocadas a través de la entretela y la tela de la solapa, cada una estableciendo el ángulo y la elasticidad del rollo de la solapa.

**Pick Stitching** — Costura a mano visible a lo largo del borde de la solapa, los vivos de bolsillo y el cuello a 8 puntadas por pulgada. Crea un borde más suave y refinado que la costura a máquina.

**Ojales Milaneses** — Cada ojal se corta a mano con cincel y se cose usando la técnica milanesa — un proceso que toma aproximadamente 15 minutos por ojal. El resultado es un ojal con borde acordonado que resiste el deshilachado.

**Mangas Colocadas a Mano** — La manga se introduce en la sisa a mano, con la holgura distribuida uniformemente alrededor de la cabeza de manga.

**Costuras Planas** — Las costuras interiores se planchan abiertas y se fijan a mano, creando un interior suave que se desliza fácilmente sobre camisas y forros.`,
    },
    {
      id: "fitting-journey",
      eyebrow: "El Viaje",
      title: "El Proceso de Tres Pruebas",
      content: `Cada comisión a medida sigue el mismo proceso de tres pasos, refinado durante décadas de práctica.

**Semana 1 — Consulta y Medición**
Nos reunimos en su oficina, hogar o club privado. Durante 60-90 minutos, tomamos 28 medidas posturales, discutimos sus objetivos de guardarropa y le presentamos libros de telas curadas de los mejores molinos del mundo. Usted selecciona su tela, forro, botones y detalles de estilo. Un patrón de papel se traza a mano.

**Semana 4 — Prueba de Entretela Hilvanada**
La chaqueta llega en su forma estructural — entretela hilvanada a la tela, costuras abiertas para ajustes. Usted se la prueba mientras evaluamos la caída, el equilibrio del hombro, el entalle del pecho y la inclinación del brazo. Marcamos correcciones directamente sobre la tela.

**Semana 7 — Prueba Final y Entrega**
La prenda completada — completamente entrelada, terminada a mano, planchada y lista. Verificamos cada detalle: rollo de solapa, ajuste del cuello, caída del pantalón, colocación de bolsillos. Su patrón se archiva permanentemente bajo su nombre para futuras comisiones.`,
    },
  ],

  mills: [
    { name: "Loro Piana", origin: "Quarona, Italia", specialty: "Estambre Super 150s, cachemira, vicuña. El molino más prestigioso del mundo para telas de lujo." },
    { name: "Dormeuil", origin: "París, Francia", specialty: "Estambres high-twist para viaje, Amadeus 365 y telas de rendimiento. Tela resistente a arrugas para el caballero moderno." },
    { name: "Holland & Sherry", origin: "Londres, Inglaterra", specialty: "Estambres ingleses, Sherry Twill y pesos tropicales. La fuente definitiva para sastrería estructurada." },
    { name: "Scabal", origin: "Bruselas, Bélgica", specialty: "Merinos superfinos, mezclas de seda y barathea de noche. Precisión belga y lujo." },
    { name: "Fox Brothers", origin: "Wellington, Somerset", specialty: "Franelas y melton desde 1772. El molino de franela más histórico del mundo." },
    { name: "W. Bill", origin: "Huddersfield, Inglaterra", specialty: "Harris Tweed, Donegal y cuadros heritage. Tweeds tejidos a mano con origen protegido." },
    { name: "Dugdale Bros", origin: "Huddersfield, Inglaterra", specialty: "Franelas de Yorkshire y telas covert. Telas inglesas de alto gramaje para abrigos y sastrería de invierno." },
    { name: "Thomas Mason", origin: "Bérgamo, Italia", specialty: "Camisería fina en broadcloth, popelina y Oxford. El referente para telas de camisa italianas." },
  ],

  purityStatement: "Sin semi-medida. Sin confección. Sin construcción fusionada. Sin ojales a máquina. Sin atajos donde pertenece el oficio. Cada prenda construida enteramente a mano, desde un patrón de papel único, para un solo cliente.",

  faqs: [
    {
      question: "¿Qué hace a Suarez e Hijos diferente de otros sastres?",
      answer: "Tres cosas distinguen nuestra práctica. Primero, construimos exclusivamente a medida — sin semi-medida, sin patrones de fábrica modificados, sin elementos estructurales cosidos a máquina. Cada prenda comienza como una pieza de tela en blanco y un patrón de papel trazado a mano único para su cuerpo. Segundo, viajamos a usted. Nos reunimos con clientes en sus oficinas, hogares y clubes privados en Nueva York, Nueva Jersey, Palm Beach, Chicago, Dallas y Beverly Hills — no hay tienda que visitar, no hay cita que apretar entre mandados. Tercero, archivamos su patrón permanentemente. Una vez que su cuerpo es medido y su patrón confirmado, cada comisión futura se construye sobre esa base. Su décimo traje queda mejor que el primero porque refinamos el patrón continuamente basándonos en lo que aprendemos de cada prenda.",
    },
    {
      question: "¿Cuánto tiempo toma aprender sastrería a medida?",
      answer: "La formación de un sastre a medida típicamente abarca de siete a diez años. Los primeros tres a cuatro años se pasan como aprendiz, aprendiendo a cortar patrones, hilvanar entretelas y ejecutar costura a mano bajo la supervisión de un maestro cortador. Los siguientes dos a tres años involucran trabajar independientemente en prendas progresivamente más complejas — desde pantalones y chalecos hasta trajes completos y abrigos. Los años finales se dedican a desarrollar el juicio que separa la sastrería competente de la excepcional: la capacidad de leer un cuerpo y predecir cómo se comportará la tela, de ajustar un patrón basándose en la postura de un cliente más que solo en sus medidas, y de resolver problemas de construcción que ningún libro de texto aborda. Esta profundidad de formación es la razón por la que la sastrería a medida no puede ser automatizada o abreviada.",
    },
    {
      question: "¿Por qué la sastrería a medida es más cara que la confección?",
      answer: "La diferencia de costo refleja dos cosas: materiales y mano de obra. Un traje de Suarez e Hijos utiliza telas de molinos como Loro Piana, Dormeuil y Holland & Sherry — telas que son significativamente más caras que los sintéticos mezclados usados en la mayoría de la confección. La entretela de crin, el forro Bemberg, los botones de nácar y el hilo de seda agregan costo adicional de materiales. Pero el impulsor principal es la mano de obra: un traje a medida requiere aproximadamente 35 horas de construcción manual especializada, distribuidas en múltiples pruebas y correcciones. Un traje de fábrica requiere aproximadamente 2 a 4 horas de tiempo de máquina. Cuando comisiona una prenda a medida, está pagando por la atención exclusiva de un sastre entrenado que construye una prenda única para su cuerpo solo. El resultado es una prenda que queda precisamente, mejora con el uso, y dura de quince a veinticinco años con el cuidado apropiado.",
    },
    {
      question: "¿Puedo traer mi propia tela?",
      answer: "Sí, aceptamos telas proporcionadas por el cliente. Sin embargo, recomendamos fuertemente seleccionar de nuestros libros de telas curadas durante la consulta. Llevamos telas de todos los molinos principales — Loro Piana, Dormeuil, Holland & Sherry, Scabal, Fox Brothers, W. Bill, Dugdale Bros y más — lo que significa que la selección disponible es completa. Más importante, conocemos estas telas íntimamente: cómo caen, cómo se planchan, cómo envejecen, y cómo interactúan con diferentes métodos de construcción. Si proporciona su propia tela, pedimos al menos 3.5 metros para un traje de dos piezas o 4.5 metros para tres piezas, y que la tela llegue al menos una semana antes de la consulta para evaluar su tacto y comportamiento.",
    },
    {
      question: "¿Ofrecen arreglos en prendas existentes?",
      answer: "No realizamos arreglos en prendas hechas por otros sastres o marcas. Nuestra práctica es exclusivamente construcción a medida — construir prendas desde cero usando nuestros propios patrones y métodos. Alterar la prenda de otro fabricante requiere trabajar dentro de sus decisiones de construcción, que pueden entrar en conflicto con nuestros estándares y técnicas. Sin embargo, sí mantenemos y ajustamos prendas que nosotros hemos hecho. Si su cuerpo cambia con el tiempo — aumento o pérdida de peso, o cambios posturales — podemos actualizar sus prendas existentes de Suarez e Hijos y revisar su patrón archivado para reflejar los cambios. Esta es una de las ventajas del bespoke sobre la confección: porque construimos la prenda y mantenemos el patrón, sabemos exactamente cómo fue construida.",
    },
  ],

  metaTitle: "El Oficio — Proceso de Sastrería a Medida | Suarez e Hijos",
  metaDescription: "35 horas de construcción a mano. 28 medidas posturales. Sastrería full-canvas con telas de Loro Piana, Dormeuil y Holland & Sherry. Descubra el oficio detrás de Suarez e Hijos.",
};
