export interface CollectionItem {
  id: number;
  title: string;
  slug: string;
  garmentValue: string; // matches CommissionForm garment values
  heroImage: string;
  heroAlt: string;
  excerpt: string;
  constructionContent: string; // markdown for "How It's Made"
  stylesContent: string; // markdown for styles/gallery section
  fabricTable: { mill: string; weight: string; character: string }[];
  occasions: string[];
  processSteps: { week: string; title: string; description: string }[];
  testimonials: { name: string; role: string; quote: string; location: string; garment: string }[];
  faqs: { question: string; answer: string }[];
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  translations?: {
    es?: CollectionTranslation;
  };
}

export interface CollectionTranslation {
  title: string;
  excerpt: string;
  constructionContent: string;
  stylesContent: string;
  fabricTable: { mill: string; weight: string; character: string }[];
  occasions: string[];
  processSteps: { week: string; title: string; description: string }[];
  testimonials: { name: string; role: string; quote: string; location: string; garment: string }[];
  faqs: { question: string; answer: string }[];
  tags: string[];
  metaTitle: string;
  metaDescription: string;
}

export const collectionItems: CollectionItem[] = [
  {
    id: 1,
    title: "The Bespoke Suit",
    slug: "bespoke-suits",
    garmentValue: "Full Bespoke Suit",
    heroImage: "/images/hero-cigar-lounge.jpg",
    heroAlt: "Full-canvas bespoke suit in Super 150s flannel by Suarez e Hijos, New Jersey bespoke tailor",
    excerpt: "Full-canvas construction. 28 posture measurements. One pattern, archived under your name. The bespoke suit is the foundation of a gentleman's wardrobe — built entirely by hand over 35 hours.",
    constructionContent: `## Full-Canvas Construction: The Architecture of a Bespoke Suit

Every Suarez e Hijos bespoke suit begins with a floating chest piece — a layer of horsehair and wool canvas that extends the full length of the jacket front, from shoulder to hem. Unlike fused (glued) construction used in ready-to-wear, this canvas is never attached with adhesive. It is basted by hand to the outer cloth, then shaped with a hot iron to match the natural curvature of your chest.

This is the defining characteristic of true bespoke tailoring: the canvas moves independently of the cloth, allowing the jacket to drape naturally over your body. Over months of wear, the horsehair canvas molds to your posture — the way a fine leather shoe breaks in — creating a silhouette that no made-to-measure or off-the-rack garment can replicate.

### Pad Stitching: The Soul of the Lapel

The lapel roll — that natural curve where the lapel folds back against the chest — is created entirely by hand through pad stitching. Our tailors place hundreds of tiny stitches through the canvas and cloth, each one setting the angle and spring of the lapel. A machine cannot replicate this process because the tension of each stitch must vary based on the fabric weight and the desired roll.

### Hand-Finished Details

Every buttonhole is cut and stitched by hand using a Milanese technique — a process that takes approximately 15 minutes per buttonhole. The pick stitching along the lapel edges, pocket welts, and collar is done by hand at 8 stitches per inch. These are not decorative choices. Hand finishing produces a softer, more refined edge than any machine can achieve.

### The 28-Measurement System

We take 28 distinct posture measurements during your first fitting — not simple tape measurements, but a postural reading that captures shoulder pitch, chest prominence, hip tilt, natural stance, arm hang, and the subtle asymmetries that every human body carries. This data becomes a paper pattern drafted by hand, unique to your body, and archived permanently under your name at our atelier.`,

    stylesContent: `## Silhouettes & Styles

### Single-Breasted Two-Piece
The foundation. Clean lapels, natural shoulder, suppressed waist. Available with notch or peak lapels, two or three buttons. The garment that anchors every wardrobe — from the boardroom to the cigar lounge.

### Double-Breasted Six-by-Two
Commanding presence without stiffness. The 6×2 configuration with a moderate lapel belly creates a V-shaped frame that flatters athletic and fuller builds alike. Historically reserved for formal settings, we cut ours with a softer chest for all-day comfort.

### Three-Piece with Waistcoat
The complete expression. A fitted waistcoat in matching or contrasting cloth adds a layer of formality and structure. We draft the waistcoat with a slightly higher back to prevent it from riding above the trouser band.

### Spalla Camicia (Shirt Shoulder)
An unstructured, Neapolitan-inspired shoulder that gathers the sleeve head into a soft ripple at the seam. No padding, no roping. This construction creates a natural, relaxed silhouette ideal for cashmere and lightweight worsteds — the jacket you reach for on evenings out.`,

    fabricTable: [
      { mill: "Loro Piana", weight: "260g Super 150s", character: "Lustrous four-season worsted with exceptional drape. The standard for executive tailoring." },
      { mill: "Dormeuil", weight: "310g High-Twist", character: "Crease-resistant open weave engineered for travel and active days. Springs back after hours of sitting." },
      { mill: "Holland & Sherry", weight: "280g Sherry Twill", character: "English worsted with a subtle diagonal twill. Structured hand, beautiful under low light." },
      { mill: "Scabal", weight: "250g Royal Force", character: "Belgian superfine merino with a silk-like surface. Featherweight luxury for warm climates." },
      { mill: "Dugdale Bros", weight: "370g Flannel", character: "Yorkshire flannel with a chalky matte finish. The definitive cold-weather suiting cloth." },
    ],

    occasions: [
      "Business & Boardroom — The worsted navy or charcoal two-piece remains the uniform of authority. We cut ours with a clean chest, moderate suppression, and trousers that break cleanly at the shoe.",
      "Cigar Lounges & Private Clubs — Flannel and chalkstripe in the cooler months. The double-breasted silhouette excels here — commanding at the table, comfortable when seated for hours.",
      "Fine Dining & Evenings — Midnight navy or deep olive in lighter worsted weights. Spalla Camicia shoulder for a relaxed, European sensibility.",
      "Client Meetings & Presentations — Peak lapel single-breasted in charcoal or mid-grey. The lapel shape conveys intention without formality.",
      "Travel — High-twist cloths from Dormeuil that resist creasing after hours in transit. Pack flat, arrive sharp.",
    ],

    processSteps: [
      { week: "Week 1", title: "Consultation & Measurement", description: "We meet at your office, home, or private club. Over 60-90 minutes, we take 28 posture measurements, discuss your wardrobe goals, and walk you through curated cloth books from Loro Piana, Dormeuil, Holland & Sherry, and Scabal. You select your cloth, lining, buttons, and style details. A paper pattern is drafted by hand." },
      { week: "Week 4", title: "Basted Canvas Fitting", description: "The jacket arrives in its structural form — canvas basted to cloth, seams left open for adjustment. You try it on while we evaluate drape, shoulder balance, chest suppression, and arm pitch. We mark corrections directly on the cloth. This is the most critical fitting: the moment the two-dimensional pattern meets your three-dimensional body." },
      { week: "Week 7", title: "Final Fitting & Delivery", description: "The completed suit — fully canvassed, hand-finished, pressed, and ready. We verify every detail: lapel roll, collar hug, trouser break, pocket placement. Minor adjustments are made on the spot. Your pattern is archived permanently under your name for future commissions." },
    ],

    testimonials: [
      {
        name: "Richard Sterling",
        role: "Managing Partner · Manhattan Cigar Club",
        quote: "Whether I am seated in the cedar room with a Montecristo or stepping into a boardroom, Suarez e Hijos' 6×2 double-breasted cut never pulls at the shoulder. After three years, the canvas has molded perfectly to my frame.",
        location: "New York",
        garment: "6×2 Double-Breasted Flannel",
      },
      {
        name: "David Caldwell",
        role: "Private Investor · Palm Beach",
        quote: "I commissioned a navy Loro Piana Super 150s for quarterly board meetings. The cloth still holds its drape after a full day of travel. Felix understood exactly what I needed before I could articulate it.",
        location: "Palm Beach",
        garment: "Navy Super 150s Two-Piece",
      },
      {
        name: "Jonathan Prescott",
        role: "Corporate Attorney · Short Hills, NJ",
        quote: "My first fitting with Suarez revealed asymmetries no off-the-rack suit could accommodate — a dropped left shoulder and slight forward lean. Three commissions later, I cannot wear anything else.",
        location: "New Jersey",
        garment: "Charcoal Worsted Three-Piece",
      },
    ],

    faqs: [
      {
        question: "What is the difference between bespoke, made-to-measure, and off-the-rack?",
        answer: "A bespoke suit is built from scratch using a unique paper pattern drafted by hand from your body measurements. There is no pre-existing template — every panel, seam, and structural element is cut individually for you. Made-to-measure starts with a factory pattern and adjusts it at certain points, but the construction remains largely machine-sewn. Off-the-rack suits are produced in standard sizes with no individual customization. Only bespoke construction uses a full floating canvas that is hand-shaped to your chest, which is why a bespoke jacket improves with wear while a fused jacket degrades. At Suarez e Hijos, we practice only bespoke tailoring — no made-to-measure, no exceptions.",
      },
      {
        question: "How many fittings does a bespoke suit require?",
        answer: "A standard Suarez e Hijos bespoke suit requires two in-person fittings after the initial consultation. The first fitting occurs around week four, when you try on the basted canvas — the jacket in its structural form with seams left open for adjustment. This is the most critical fitting because it reveals how the two-dimensional paper pattern translates to your three-dimensional body. We evaluate shoulder balance, chest drape, collar hug, and arm pitch, marking all corrections directly on the cloth. The second fitting at week seven is the final delivery, where the completed suit is verified for every detail. For clients with complex postural requirements or those commissioning their first suit, we occasionally schedule a third intermediate fitting at no additional charge.",
      },
      {
        question: "Which fabrics do you recommend for a first bespoke suit?",
        answer: "For a first commission, we almost always recommend a navy or charcoal worsted wool in the 260-280 gram range from Loro Piana or Holland & Sherry. These four-season weights drape beautifully in both air-conditioned offices and moderate outdoor temperatures. Navy is the most versatile color — it moves effortlessly from boardroom to dinner to weekend events. Charcoal offers a shade more formality. We advise against starting with patterns, flannels, or exotic cloths. A solid worsted in a classic color teaches you what bespoke construction feels like against your body, and it becomes the benchmark against which you evaluate every future commission. Once your pattern is established, subsequent suits in bolder cloths become lower-risk experiments.",
      },
      {
        question: "How long does a bespoke suit last?",
        answer: "A properly constructed full-canvas bespoke suit, maintained with appropriate care, can last fifteen to twenty-five years or more. The horsehair canvas does not degrade the way fused adhesive does in ready-to-wear garments — there is no bubbling, no delamination, no structural failure. The cloth itself determines the lifespan: a 370-gram Dugdale flannel will outlast a 220-gram summer tropical because thicker yarns resist abrasion longer. We recommend rotating suits so that each garment rests at least 48 hours between wearings, allowing the wool fibers to recover their shape. Brush the suit after each wearing with a natural-bristle clothes brush, hang it on a contoured wooden hanger, and have it dry-cleaned no more than twice per year. With this care regimen, a Suarez e Hijos suit will serve you for decades.",
      },
      {
        question: "What is the investment for a Suarez e Hijos bespoke suit?",
        answer: "Commissions begin at a level commensurate with Savile Row-grade construction using the world's finest cloth mills — Loro Piana, Dormeuil, Holland & Sherry, Scabal, and Dugdale Bros. The exact investment depends on three factors: garment type (a two-piece suit differs from a three-piece with waistcoat), cloth selection (a standard Super 130s worsted versus a rare vicuña blend), and any special construction details (working surgeon's cuffs, hand-embroidered monogram linings). We discuss pricing transparently during your private consultation after you have selected your cloth and style. We do not publish prices online because every commission is unique — just as the garment is built from scratch, so is the quote. What we can promise is that every dollar invests in full-canvas hand construction, the world's finest fabrics, and a pattern archived for life.",
      },
    ],

    tags: ["bespoke suit", "full canvas construction", "custom suit NJ", "bespoke tailor new jersey", "handmade suit NYC", "Loro Piana suit", "Dormeuil suit"],
    metaTitle: "Bespoke Suits in New Jersey & New York — Full-Canvas Custom Suits | Suarez e Hijos",
    metaDescription: "Full-canvas bespoke suits built by hand over 35 hours. 28 posture measurements, cloth from Loro Piana and Dormeuil, and a pattern archived under your name. Suarez e Hijos — New Jersey & New York.",

    translations: {
      es: {
        title: "El Traje a Medida",
        excerpt: "Construcción full-canvas. 28 medidas posturales. Un patrón, archivado bajo su nombre. El traje a medida es la base del guardarropa de un caballero — construido enteramente a mano en más de 35 horas.",
        constructionContent: `## Construcción Full-Canvas: La Arquitectura de un Traje a Medida

Cada traje a medida de Suarez e Hijos comienza con una entretela flotante — una capa de crin de caballo y lona de lana que se extiende a lo largo de todo el frente de la chaqueta, desde el hombro hasta el dobladillo. A diferencia de la construcción fusionada (pegada) utilizada en la ropa de confección, esta entretela nunca se adhiere con adhesivo. Se hilvana a mano sobre la tela exterior y luego se moldea con plancha caliente para adaptarse a la curvatura natural de su pecho.

Esta es la característica definitoria de la verdadera sastrería a medida: la entretela se mueve independientemente de la tela, permitiendo que la chaqueta caiga naturalmente sobre su cuerpo. Con meses de uso, la entretela de crin se amolda a su postura — como un zapato de cuero fino que se adapta al pie — creando una silueta que ninguna prenda de confección o semi-medida puede replicar.

### Pad Stitching: El Alma de la Solapa

El rollo de la solapa — esa curva natural donde la solapa se pliega contra el pecho — se crea enteramente a mano mediante pad stitching. Nuestros sastres colocan cientos de pequeñas puntadas a través de la entretela y la tela, cada una estableciendo el ángulo y la elasticidad de la solapa. Una máquina no puede replicar este proceso porque la tensión de cada puntada debe variar según el peso de la tela y el rollo deseado.

### Detalles Terminados a Mano

Cada ojal se corta y cose a mano utilizando la técnica milanesa — un proceso que toma aproximadamente 15 minutos por ojal. El pick stitching a lo largo de los bordes de la solapa, los bolsillos y el cuello se realiza a mano a 8 puntadas por pulgada. Estas no son decisiones decorativas. El acabado a mano produce un borde más suave y refinado que cualquier máquina puede lograr.

### El Sistema de 28 Medidas

Tomamos 28 medidas posturales distintas durante su primera prueba — no simples medidas con cinta, sino una lectura postural que captura la inclinación del hombro, la prominencia del pecho, la inclinación de la cadera, la postura natural, la caída del brazo y las asimetrías sutiles que todo cuerpo humano posee. Estos datos se convierten en un patrón de papel trazado a mano, único para su cuerpo, y archivado permanentemente bajo su nombre en nuestro atelier.`,

        stylesContent: `## Siluetas y Estilos

### Traje de Dos Piezas con Botonadura Simple
La base. Solapas limpias, hombro natural, cintura entallada. Disponible con solapas de muesca o pico, dos o tres botones. La prenda que ancla todo guardarropa — desde la sala de juntas hasta el salón de cigarros.

### Cruzado Seis por Dos
Presencia imponente sin rigidez. La configuración 6×2 con un vientre de solapa moderado crea un marco en V que favorece tanto a cuerpos atléticos como a complexiones más robustas. Históricamente reservado para ocasiones formales, nosotros cortamos el nuestro con un pecho más suave para comodidad durante todo el día.

### Tres Piezas con Chaleco
La expresión completa. Un chaleco ajustado en tela a juego o contrastante añade una capa de formalidad y estructura. Trazamos el chaleco con una espalda ligeramente más alta para evitar que suba por encima de la pretina del pantalón.

### Spalla Camicia (Hombro Camisa)
Un hombro desestructurado, inspirado en Nápoles, que recoge la cabeza de la manga en un suave pliegue en la costura. Sin relleno, sin cuerda. Esta construcción crea una silueta natural y relajada ideal para cachemira y estambres livianos — la chaqueta que elige para las noches fuera.`,

        fabricTable: [
          { mill: "Loro Piana", weight: "260g Super 150s", character: "Estambre italiano lustroso para cuatro estaciones con caída excepcional. El estándar para sastrería ejecutiva." },
          { mill: "Dormeuil", weight: "310g High-Twist", character: "Tejido abierto resistente a las arrugas, diseñado para viajes y días activos. Recupera su forma después de horas sentado." },
          { mill: "Holland & Sherry", weight: "280g Sherry Twill", character: "Estambre inglés con sutil sarga diagonal. Tacto estructurado, hermoso bajo luz tenue." },
          { mill: "Scabal", weight: "250g Royal Force", character: "Merino superfino belga con superficie sedosa. Lujo ultraligero para climas cálidos." },
          { mill: "Dugdale Bros", weight: "370g Flannel", character: "Franela de Yorkshire con acabado mate calcáreo. La tela definitiva para trajes de invierno." },
        ],

        occasions: [
          "Negocios y Sala de Juntas — El traje de dos piezas en estambre azul marino o gris carbón sigue siendo el uniforme de la autoridad. Cortamos el nuestro con un pecho limpio, entalle moderado y pantalones que caen limpiamente sobre el zapato.",
          "Salones de Cigarros y Clubes Privados — Franela y rayado tiza en los meses fríos. La silueta cruzada sobresale aquí — imponente en la mesa, cómoda cuando se está sentado durante horas.",
          "Cenas de Gala y Noches — Azul medianoche u oliva profundo en estambres de peso ligero. Hombro Spalla Camicia para una sensibilidad relajada y europea.",
          "Reuniones con Clientes y Presentaciones — Solapa pico en botonadura simple, gris carbón o gris medio. La forma de la solapa transmite intención sin formalidad.",
          "Viajes — Telas high-twist de Dormeuil que resisten las arrugas después de horas en tránsito. Se empaca plano, llega impecable.",
        ],

        processSteps: [
          { week: "Semana 1", title: "Consulta y Medición", description: "Nos reunimos en su oficina, hogar o club privado. Durante 60-90 minutos, tomamos 28 medidas posturales, discutimos sus objetivos de guardarropa y le presentamos libros de telas curadas de Loro Piana, Dormeuil, Holland & Sherry y Scabal. Usted selecciona su tela, forro, botones y detalles de estilo. Un patrón de papel se traza a mano." },
          { week: "Semana 4", title: "Prueba de Entretela Hilvanada", description: "La chaqueta llega en su forma estructural — entretela hilvanada a la tela, costuras abiertas para ajustes. Usted se la prueba mientras evaluamos la caída, el equilibrio del hombro, el entalle del pecho y la inclinación del brazo. Marcamos correcciones directamente sobre la tela. Esta es la prueba más crítica: el momento en que el patrón bidimensional se encuentra con su cuerpo tridimensional." },
          { week: "Semana 7", title: "Prueba Final y Entrega", description: "El traje completado — completamente entrelado, terminado a mano, planchado y listo. Verificamos cada detalle: rollo de solapa, ajuste del cuello, caída del pantalón, colocación de bolsillos. Ajustes menores se realizan en el momento. Su patrón se archiva permanentemente bajo su nombre para futuras comisiones." },
        ],

        testimonials: [
          {
            name: "Richard Sterling",
            role: "Socio Director · Club de Cigarros de Manhattan",
            quote: "Ya sea que esté sentado en la sala de cedro con un Montecristo o entrando a una sala de juntas, el corte cruzado 6×2 de Suarez e Hijos nunca tira del hombro. Después de tres años, la entretela se ha amoldado perfectamente a mi cuerpo.",
            location: "Nueva York",
            garment: "Cruzado 6×2 en Franela",
          },
          {
            name: "David Caldwell",
            role: "Inversionista Privado · Palm Beach",
            quote: "Comisioné un traje azul marino en Loro Piana Super 150s para reuniones trimestrales de directorio. La tela aún mantiene su caída después de un día completo de viaje. Félix entendió exactamente lo que necesitaba antes de que pudiera articularlo.",
            location: "Palm Beach",
            garment: "Traje Dos Piezas Navy Super 150s",
          },
          {
            name: "Jonathan Prescott",
            role: "Abogado Corporativo · Short Hills, NJ",
            quote: "Mi primera prueba con Suarez reveló asimetrías que ningún traje de confección podría acomodar — un hombro izquierdo caído y una ligera inclinación hacia adelante. Tres comisiones después, no puedo usar otra cosa.",
            location: "Nueva Jersey",
            garment: "Tres Piezas Gris Carbón",
          },
        ],

        faqs: [
          {
            question: "¿Cuál es la diferencia entre bespoke, semi-medida y confección?",
            answer: "Un traje bespoke se construye desde cero utilizando un patrón de papel único trazado a mano a partir de las medidas de su cuerpo. No existe una plantilla preexistente — cada panel, costura y elemento estructural se corta individualmente para usted. La semi-medida parte de un patrón de fábrica y lo ajusta en ciertos puntos, pero la construcción sigue siendo mayormente a máquina. Los trajes de confección se producen en tallas estándar sin personalización individual. Solo la construcción bespoke utiliza una entretela flotante completa que se moldea a mano sobre su pecho, razón por la cual una chaqueta bespoke mejora con el uso mientras que una chaqueta fusionada se degrada. En Suarez e Hijos, practicamos exclusivamente sastrería bespoke — sin semi-medida, sin excepciones.",
          },
          {
            question: "¿Cuántas pruebas requiere un traje a medida?",
            answer: "Un traje bespoke estándar de Suarez e Hijos requiere dos pruebas presenciales después de la consulta inicial. La primera prueba ocurre alrededor de la semana cuatro, cuando usted se prueba la entretela hilvanada — la chaqueta en su forma estructural con costuras abiertas para ajustes. Esta es la prueba más crítica porque revela cómo el patrón de papel bidimensional se traduce a su cuerpo tridimensional. Evaluamos el equilibrio del hombro, la caída del pecho, el ajuste del cuello y la inclinación del brazo, marcando todas las correcciones directamente sobre la tela. La segunda prueba en la semana siete es la entrega final, donde el traje completado se verifica en cada detalle. Para clientes con requisitos posturales complejos o quienes comisionan su primer traje, ocasionalmente programamos una tercera prueba intermedia sin cargo adicional.",
          },
          {
            question: "¿Qué telas recomiendan para un primer traje a medida?",
            answer: "Para una primera comisión, casi siempre recomendamos una lana estambre azul marino o gris carbón en el rango de 260-280 gramos de Loro Piana o Holland & Sherry. Estos pesos de cuatro estaciones caen hermosamente tanto en oficinas con aire acondicionado como en temperaturas exteriores moderadas. El azul marino es el color más versátil — se mueve sin esfuerzo desde la sala de juntas hasta la cena y eventos de fin de semana. El gris carbón ofrece un tono más de formalidad. Aconsejamos no comenzar con patrones, franelas o telas exóticas. Un estambre sólido en un color clásico le enseña cómo se siente la construcción bespoke contra su cuerpo, y se convierte en el punto de referencia contra el cual evaluará cada futura comisión. Una vez establecido su patrón, trajes posteriores en telas más audaces se convierten en experimentos de menor riesgo.",
          },
          {
            question: "¿Cuánto dura un traje a medida?",
            answer: "Un traje bespoke de construcción full-canvas correctamente construido, mantenido con el cuidado apropiado, puede durar de quince a veinticinco años o más. La entretela de crin no se degrada como el adhesivo fusionado en prendas de confección — no hay burbujas, no hay delaminación, no hay fallo estructural. La tela misma determina la vida útil: una franela Dugdale de 370 gramos superará a un tropical de verano de 220 gramos porque los hilos más gruesos resisten mejor la abrasión. Recomendamos rotar los trajes para que cada prenda descanse al menos 48 horas entre usos, permitiendo que las fibras de lana recuperen su forma. Cepille el traje después de cada uso con un cepillo de cerdas naturales, cuélguelo en un perchero de madera contorneado, y llévelo a limpieza en seco no más de dos veces al año. Con este régimen de cuidado, un traje de Suarez e Hijos le servirá durante décadas.",
          },
          {
            question: "¿Cuál es la inversión para un traje a medida de Suarez e Hijos?",
            answer: "Las comisiones comienzan en un nivel acorde con la construcción de grado Savile Row utilizando los mejores molinos de tela del mundo — Loro Piana, Dormeuil, Holland & Sherry, Scabal y Dugdale Bros. La inversión exacta depende de tres factores: tipo de prenda (un traje de dos piezas difiere de uno de tres piezas con chaleco), selección de tela (un estambre estándar Super 130s versus una mezcla rara de vicuña), y detalles especiales de construcción (puños de cirujano funcionales, forros con monograma bordado a mano). Discutimos los precios de forma transparente durante su consulta privada después de que haya seleccionado su tela y estilo. No publicamos precios en línea porque cada comisión es única — así como la prenda se construye desde cero, también lo hace el presupuesto. Lo que podemos prometer es que cada dólar invierte en construcción full-canvas a mano, las mejores telas del mundo, y un patrón archivado de por vida.",
          },
        ],

        tags: ["traje a medida", "construcción full canvas", "traje personalizado NJ", "sastre a medida nueva jersey", "traje hecho a mano NYC", "traje Loro Piana", "traje Dormeuil"],
        metaTitle: "Trajes a Medida — Full-Canvas Hechos a Mano | Suarez e Hijos",
        metaDescription: "Trajes bespoke full-canvas construidos a mano en más de 35 horas. 28 medidas posturales, telas de Loro Piana y Dormeuil, y un patrón archivado bajo su nombre. Suarez e Hijos — Nueva Jersey y Nueva York.",
      },
    },
  },
  {
    id: 2,
    title: "Wedding & Black-Tie Suits",
    slug: "wedding-suits",
    garmentValue: "Evening & Velvet Dinner Jacket",
    heroImage: "/images/hero-gala.jpg",
    heroAlt: "Bespoke wedding suit and black-tie dinner jacket by Suarez e Hijos, custom wedding tailor New Jersey",
    excerpt: "The suit that appears in every photograph for the next fifty years. Full-canvas construction that breathes through a fourteen-hour ceremony while fused rental jackets trap heat by hour three. Milanese buttonholes cut by hand. Working surgeon\u2019s cuffs. A silhouette calibrated for the aisle, the first dance, and every black-tie evening that follows \u2014 because a bespoke wedding suit is not a costume. It is the first chapter of your permanent wardrobe.",

    constructionContent: `## The Wedding Suit: Built for the Day — and Every Photograph After It

A wedding suit is not a costume you rent for a night and forget. It is — for many men — the first garment built entirely for their body, and the one that will hang in every anniversary frame, every family portrait, every album opened at a dining table for the next half century.

Felix approaches a wedding commission the way a watchmaker approaches a first piece: knowing it will be scrutinized for decades. The cloth must photograph under candlelight and daylight. The shoulders must hold their line from the ceremony through the last dance. The trousers must look as sharp at midnight as they did at three in the afternoon. We have dressed grooms who stood for fourteen hours — greeting, dancing, lifting children, sitting through toasts — and walked out without a single pulled seam. That is not luck. It is what happens when horsehair canvas floats against the cloth instead of being glued to it.

### Full-Canvas Construction for All-Day Comfort

The floating horsehair chest piece is critical for a wedding suit. During a ceremony and reception that can span eight to fourteen hours, a fused jacket traps heat against the body and restricts natural movement. A full-canvas jacket breathes — the air circulates between the outer cloth and the floating canvas, regulating temperature as you move from an air-conditioned venue to an outdoor terrace and back. The canvas also distributes the weight of the jacket across the chest and shoulders evenly, eliminating the pressure points that cause fatigue in lesser garments.

### Photography-Optimized Construction

Every detail is considered through the lens. We set the lapel roll to cast a clean shadow line under studio and outdoor lighting. The gorge — the point where the collar meets the lapel — is positioned to frame the neckline symmetrically in photographs. Button stance is calculated to create a balanced V-shape that flatters the frame from every camera angle. The trouser break is calibrated to look clean in both standing portraits and seated reception shots.

### Hand-Finished Details

Milanese buttonholes, hand-set pick stitching along the lapels, hand-sewn sleeve buttons with working surgeon's cuffs. These details are invisible at five feet but unmistakable in close-up photography. For wedding clients who opt for a dinner jacket, we hand-turn the silk grosgrain facing on shawl lapels — a technique that produces a softer, more luminous edge than machine-folded alternatives.

### The 28-Measurement System

We take 28 posture measurements — shoulder pitch, chest prominence, hip tilt, arm hang, natural stance — to draft a paper pattern unique to your body. This pattern is archived permanently and becomes the foundation for every future commission, from the honeymoon sport coat to the anniversary dinner jacket ten years later.`,

    stylesContent: `## Wedding & Evening Silhouettes

### The Classic Wedding Suit
Navy or midnight blue single-breasted two-piece with peak lapels. The most versatile wedding silhouette — appropriate for ceremonies from garden parties to cathedral weddings. We recommend a Super 150s worsted from Loro Piana for its combination of drape, light reflection, and four-season comfort.

### The Morning Suit
Traditional ceremony dressing: a cutaway coat in grey or black, paired with striped trousers and a double-breasted waistcoat. We cut the cutaway with a slightly higher button stance than the British tradition, creating a more contemporary frame while preserving the formality.

### The Dinner Jacket (Tuxedo)
Peak lapel or shawl lapel in black barathea or midnight navy. Silk grosgrain or satin facings hand-turned at the lapel edge. We offer the dinner jacket as a single-breasted one-button (the classic) or double-breasted four-by-one for a bolder statement. Paired with high-waisted satin-striped trousers.

### Velvet Dinner Jacket
For the groom who wants to command the room. Deep emerald, oxblood, or midnight velvet with a shawl lapel. The velvet is lined with Bemberg cupro for smooth on-and-off over dress shirts. A statement piece that serves long after the wedding — from opera galas to holiday parties.

### Three-Piece Wedding Ensemble
Matching or contrasting waistcoat adds a layer of formality and allows the groom to remove the jacket during the reception while maintaining a polished appearance. We draft the waistcoat with a slightly higher back panel to prevent riding above the trouser band during dancing.`,

    fabricTable: [
      { mill: "Loro Piana", weight: "260g Super 150s", character: "Lustrous navy and midnight worsted. The gold standard for wedding suits — photographs beautifully under any lighting." },
      { mill: "Holland & Sherry", weight: "240g Crispaire", character: "Lightweight crease-resistant worsted for summer weddings. Cool against the skin during outdoor ceremonies." },
      { mill: "Dormeuil", weight: "280g Amadeus 365", character: "Year-round worsted with natural stretch recovery. Ideal for grooms who will be on their feet for 12+ hours." },
      { mill: "Scabal", weight: "300g Barathea", character: "Dense, tight-woven dinner jacket cloth with a matte surface that absorbs flash photography without shine." },
      { mill: "Loro Piana", weight: "320g Silk Velvet", character: "Deep-pile Italian velvet in emerald, oxblood, and midnight. Statement fabric for evening ceremonies." },
    ],

    occasions: [
      "The Ceremony — The suit must look impeccable from the moment you enter. We calibrate every line for the aisle walk: a clean trouser break, a lapel that frames the boutonniere, and a jacket length that photographs with balance.",
      "The Reception — Twelve hours on your feet. The full-canvas construction distributes weight evenly, the natural-fiber cloth breathes, and the floating canvas allows the jacket to move with you through every toast and dance.",
      "Black-Tie Galas — The dinner jacket commissioned for your wedding becomes the foundation of your evening wardrobe. We build it to serve every gala, benefit, and New Year's celebration for decades.",
      "Anniversary Dinners — Your wedding pattern is archived permanently. Commission a dinner jacket or velvet blazer for milestone celebrations using the same measurements, updated for any changes in your frame.",
      "Holiday Events — The velvet dinner jacket or three-piece evening ensemble transitions seamlessly from wedding to opera season, holiday parties, and winter celebrations.",
    ],

    processSteps: [
      { week: "Week 1", title: "Consultation & Cloth Selection", description: "We meet at your home, office, or private club. Over 90 minutes, we discuss the wedding setting, lighting conditions, and your vision. We take 28 posture measurements and walk you through curated cloth books — from classic navy worsteds to statement velvets. We also discuss coordination with the bridal party if matching groomsmen are part of the plan." },
      { week: "Week 4", title: "Basted Canvas Fitting", description: "The jacket arrives in structural form — canvas basted to cloth, seams open for adjustment. This is where we refine the silhouette for how it will photograph: shoulder balance, chest drape, lapel roll, and jacket length. We evaluate the suit under varied lighting to ensure it reads correctly for the ceremony venue." },
      { week: "Week 7", title: "Final Fitting & Delivery", description: "The completed suit — fully canvassed, every buttonhole hand-cut, pick stitching set, pressed and ready. We verify every detail against the wedding vision. For destination weddings, we deliver with a custom garment bag and travel guidance for packing. Your pattern is archived for the honeymoon sport coat and every commission that follows." },
    ],

    testimonials: [
      {
        name: "Marcus Vance",
        role: "Principal Architect · Chicago",
        quote: "The emerald velvet shawl-lapel dinner jacket stole the gala — zero stiffness, pure drape. My wife says it's the best thing I've ever worn. Felix built it to move, not just to pose.",
        location: "Chicago",
        garment: "Emerald Velvet Dinner Jacket",
      },
      {
        name: "Alexander Chen",
        role: "Surgeon · Short Hills, NJ",
        quote: "I commissioned my wedding suit eight months before the ceremony. By the final fitting, it felt like a second skin. Two years later, I wear it to every formal event. The pattern is on file — my anniversary suit is already in progress.",
        location: "New Jersey",
        garment: "Midnight Navy Wedding Suit",
      },
      {
        name: "Thomas Harrington",
        role: "Investment Director · Manhattan",
        quote: "Felix coordinated suits for myself and four groomsmen — each cut to individual measurements, all in the same Holland & Sherry cloth. The photos are flawless. Not a single pulled seam after fourteen hours.",
        location: "New York",
        garment: "Wedding Party — 5 Suits",
      },
    ],

    faqs: [
      {
        question: "How far in advance should I commission my wedding suit?",
        answer: "We recommend beginning the process at least ten to twelve weeks before the wedding date. This provides comfortable time for the initial consultation and measurement session, the basted canvas fitting at week four, and the final fitting at week seven, with a buffer of three to five weeks for any adjustments or unforeseen scheduling changes. For destination weddings, we recommend starting fourteen weeks in advance to account for travel logistics and potential fabric sourcing timelines. If you are coordinating a bridal party of groomsmen, add two additional weeks to allow for individual measurement sessions and synchronized delivery. We have accommodated six-week rush commissions in the past, but we strongly advise against it — bespoke construction requires time for the canvas to be properly shaped and the garment to evolve through fittings.",
      },
      {
        question: "Can you coordinate matching suits for my groomsmen?",
        answer: "Yes, and this is one of the most rewarding aspects of a bespoke wedding commission. Each groomsman receives his own measurement session and individual paper pattern — there is no sizing chart or standard block. We select a single cloth bolt to ensure consistent color and hand across all suits, then cut each garment individually to the wearer's body. The result is a bridal party where every suit matches in cloth and style but fits each man as if it were made for him alone, because it was. We coordinate delivery so all suits are completed within the same week, allowing time for a group fitting if the schedule permits. For parties of four or more groomsmen, we offer a consultation discount and prioritized scheduling.",
      },
      {
        question: "What is the difference between a dinner jacket and a tuxedo?",
        answer: "In contemporary usage, the terms are interchangeable — both refer to the formal evening jacket worn with matching satin-striped trousers, a dress shirt, and a bow tie. The word tuxedo derives from Tuxedo Park, New York, where the garment gained popularity in America during the late nineteenth century. Dinner jacket is the traditional British term. At Suarez e Hijos, we offer the dinner jacket in several configurations: single-breasted one-button with peak lapels (the classic), shawl collar with silk grosgrain facing (more intimate and relaxed), and double-breasted four-by-one (a bold, retro-inspired choice). The lapel facings are available in silk satin or silk grosgrain, hand-turned at the edge for a soft roll rather than a hard crease. Each option serves a different wedding aesthetic and venue.",
      },
      {
        question: "Will my wedding suit work for future black-tie events?",
        answer: "Absolutely, and this is one of the strongest arguments for commissioning a bespoke wedding suit rather than renting. A rented suit serves one evening and disappears. A Suarez e Hijos wedding suit becomes the cornerstone of your formal wardrobe for decades. The full-canvas construction improves with wear — the horsehair canvas molds to your body over time, so the jacket fits better at your fifth anniversary than it did at the wedding. We build wedding suits with versatility in mind: a midnight navy dinner jacket pairs with a dress shirt and bow tie for black-tie galas, or with a knit tie and grey flannels for elevated winter dinners. Your paper pattern is archived permanently, so when your frame changes over the years, we can adjust the existing suit or commission new evening wear from the same foundation pattern.",
      },
      {
        question: "What should I wear underneath a bespoke wedding suit?",
        answer: "We recommend a crisp white dress shirt in Sea Island cotton or fine Egyptian broadcloth, cut to measure if possible. The collar style depends on the neckwear: a spread collar for a traditional tie, a wing collar for a bow tie with a dinner jacket. Undershirt choice matters more than most grooms realize — a lightweight cotton or modal V-neck in a shade that matches your skin tone prevents show-through under white shirting and wicks moisture during long ceremonies. For the trouser, we recommend a pair of fitted cotton boxer briefs rather than loose undergarments, as they maintain a clean trouser line. Shoes should be a whole-cut oxford in black calf leather for the most formal settings, or a burnished cap-toe for a slightly relaxed ceremony. We discuss all of these coordination details during the initial consultation so nothing is left to chance.",
      },
    ],

    tags: ["wedding suit", "bespoke wedding suit", "custom tuxedo NJ", "groom suit New Jersey", "black tie tailor NYC", "dinner jacket bespoke", "wedding tailor near me"],
    metaTitle: "Wedding & Black-Tie Suits in New Jersey & New York — Bespoke Groom Tailoring | Suarez e Hijos",
    metaDescription: "Bespoke wedding suits and dinner jackets built by hand. Full-canvas construction, 28 posture measurements, and a pattern archived for life. Suarez e Hijos — New Jersey & New York.",

    translations: {
      es: {
        title: "Trajes de Boda y Etiqueta",
        excerpt: "El traje que aparece en cada fotograf\u00EDa por los pr\u00F3ximos cincuenta a\u00F1os. Construcci\u00F3n full-canvas que respira durante una ceremonia de catorce horas mientras las chaquetas alquiladas atrapan el calor a la tercera hora. Ojales milaneses cortados a mano. Pu\u00F1os de cirujano funcionales. Una silueta calibrada para el altar, el primer baile y cada noche de etiqueta que siga \u2014 porque un traje de boda a medida no es un disfraz. Es el primer cap\u00EDtulo de su guardarropa permanente.",

        constructionContent: `## El Traje de Boda: Construido para el D\u00EDa \u2014 y Cada Fotograf\u00EDa Despu\u00E9s

Un traje de boda no es un disfraz que se alquila una noche y se olvida. Es \u2014 para muchos hombres \u2014 la primera prenda construida enteramente para su cuerpo, y la que colgar\u00E1 en cada marco de aniversario, cada retrato familiar, cada \u00E1lbum que se abre en una mesa por los pr\u00F3ximos cincuenta a\u00F1os.

Felix aborda una comisi\u00F3n de boda como un relojero aborda su primera pieza: sabiendo que ser\u00E1 escrutinizada durante d\u00E9cadas. La tela debe fotografiar bajo luz de velas y luz natural. Los hombros deben mantener su l\u00EDnea desde la ceremonia hasta el \u00FAltimo baile. Los pantalones deben verse tan afilados a medianoche como a las tres de la tarde. Hemos vestido novios que estuvieron de pie catorce horas \u2014 saludando, bailando, levantando ni\u00F1os, sentados durante brindis \u2014 y salieron sin una sola costura tirada. Eso no es suerte. Es lo que sucede cuando la entretela de crin flota contra la tela en vez de estar pegada con adhesivo.

### Construcci\u00F3n Full-Canvas para Comodidad Todo el D\u00EDa

La entretela flotante de crin es crítica para un traje de boda. Durante una ceremonia y recepción que puede abarcar de ocho a catorce horas, una chaqueta fusionada atrapa el calor contra el cuerpo y restringe el movimiento natural. Una chaqueta full-canvas respira — el aire circula entre la tela exterior y la entretela flotante, regulando la temperatura mientras se mueve de un salón climatizado a una terraza exterior y de vuelta. La entretela también distribuye el peso de la chaqueta de manera uniforme sobre el pecho y los hombros, eliminando los puntos de presión que causan fatiga en prendas inferiores.

### Construcción Optimizada para Fotografía

Cada detalle se considera a través del lente. Establecemos el rollo de la solapa para proyectar una línea de sombra limpia bajo iluminación de estudio y exterior. El gorge — el punto donde el cuello se encuentra con la solapa — se posiciona para enmarcar el escote simétricamente en las fotografías. La posición del botón se calcula para crear una forma en V equilibrada que favorece el cuerpo desde cada ángulo de cámara. La caída del pantalón se calibra para verse limpia tanto en retratos de pie como en tomas sentado durante la recepción.

### Detalles Terminados a Mano

Ojales milaneses, pick stitching colocado a mano a lo largo de las solapas, botones de manga cosidos a mano con puños de cirujano funcionales. Estos detalles son invisibles a metro y medio pero inconfundibles en fotografía de primer plano. Para clientes de boda que optan por un dinner jacket, giramos a mano la vista de grosgrain de seda en las solapas chal — una técnica que produce un borde más suave y luminoso que las alternativas dobladas a máquina.

### El Sistema de 28 Medidas

Tomamos 28 medidas posturales — inclinación del hombro, prominencia del pecho, inclinación de cadera, caída del brazo, postura natural — para trazar un patrón de papel único para su cuerpo. Este patrón se archiva permanentemente y se convierte en la base de cada comisión futura, desde el sport coat de luna de miel hasta el dinner jacket del décimo aniversario.`,

        stylesContent: `## Siluetas de Boda y Noche

### El Traje de Boda Clásico
Azul marino o medianoche, botonadura simple con solapas pico. La silueta de boda más versátil — apropiada para ceremonias desde fiestas en jardín hasta bodas en catedral. Recomendamos un estambre Super 150s de Loro Piana por su combinación de caída, reflejo de luz y comodidad en las cuatro estaciones.

### El Morning Suit
Vestimenta de ceremonia tradicional: un chaqué en gris o negro, combinado con pantalón rayado y chaleco cruzado. Cortamos el chaqué con una posición de botón ligeramente más alta que la tradición británica, creando un marco más contemporáneo mientras se preserva la formalidad.

### El Dinner Jacket (Esmoquin)
Solapa pico o chal en barathea negra o azul medianoche. Vistas de grosgrain o satén de seda giradas a mano en el borde de la solapa. Ofrecemos el dinner jacket de botonadura simple con un botón (el clásico) o cruzado cuatro por uno para una declaración más audaz. Combinado con pantalones de cintura alta con raya de satén.

### Dinner Jacket de Terciopelo
Para el novio que quiere dominar el salón. Terciopelo profundo en esmeralda, oxblood o medianoche con solapa chal. El terciopelo se forra con cupro Bemberg para ponerse y quitarse suavemente sobre camisas de vestir. Una pieza de declaración que sirve mucho después de la boda — desde galas de ópera hasta fiestas navideñas.

### Conjunto de Tres Piezas para Boda
Chaleco a juego o contrastante que agrega una capa de formalidad y permite al novio quitarse la chaqueta durante la recepción manteniendo una apariencia pulida. Trazamos el chaleco con un panel trasero ligeramente más alto para evitar que suba por encima de la pretina del pantalón durante el baile.`,

        fabricTable: [
          { mill: "Loro Piana", weight: "260g Super 150s", character: "Estambre lustroso en azul marino y medianoche. El estándar de oro para trajes de boda — fotografía hermosamente bajo cualquier iluminación." },
          { mill: "Holland & Sherry", weight: "240g Crispaire", character: "Estambre liviano resistente a arrugas para bodas de verano. Fresco contra la piel durante ceremonias al aire libre." },
          { mill: "Dormeuil", weight: "280g Amadeus 365", character: "Estambre para todo el año con recuperación natural de estiramiento. Ideal para novios de pie durante 12+ horas." },
          { mill: "Scabal", weight: "300g Barathea", character: "Tela densa y tupida para dinner jacket con superficie mate que absorbe el flash sin brillar." },
          { mill: "Loro Piana", weight: "320g Terciopelo de Seda", character: "Terciopelo italiano de pelo profundo en esmeralda, oxblood y medianoche. Tela de declaración para ceremonias nocturnas." },
        ],

        occasions: [
          "La Ceremonia — El traje debe verse impecable desde el momento en que entra. Calibramos cada línea para la caminata al altar: una caída limpia del pantalón, una solapa que enmarca el boutonniere, y un largo de chaqueta que fotografía con equilibrio.",
          "La Recepción — Doce horas de pie. La construcción full-canvas distribuye el peso uniformemente, la tela de fibra natural respira, y la entretela flotante permite que la chaqueta se mueva con usted en cada brindis y baile.",
          "Galas de Etiqueta — El dinner jacket comisionado para su boda se convierte en la base de su guardarropa de noche. Lo construimos para servir en cada gala, beneficio y celebración de Año Nuevo durante décadas.",
          "Cenas de Aniversario — Su patrón de boda se archiva permanentemente. Comisione un dinner jacket o blazer de terciopelo para celebraciones de hitos usando las mismas medidas, actualizadas para cualquier cambio en su cuerpo.",
          "Eventos Navideños — El dinner jacket de terciopelo o el conjunto de tres piezas de noche transiciona sin esfuerzo de la boda a la temporada de ópera, fiestas navideñas y celebraciones de invierno.",
        ],

        processSteps: [
          { week: "Semana 1", title: "Consulta y Selección de Tela", description: "Nos reunimos en su hogar, oficina o club privado. Durante 90 minutos, discutimos el escenario de la boda, las condiciones de iluminación y su visión. Tomamos 28 medidas posturales y le presentamos libros de telas curadas — desde estambres clásicos azul marino hasta terciopelos de declaración. También discutimos coordinación con el cortejo nupcial si los trajes de padrinos son parte del plan." },
          { week: "Semana 4", title: "Prueba de Entretela Hilvanada", description: "La chaqueta llega en forma estructural — entretela hilvanada a la tela, costuras abiertas para ajustes. Aquí es donde refinamos la silueta según cómo fotografiará: equilibrio del hombro, caída del pecho, rollo de solapa y largo de chaqueta. Evaluamos el traje bajo iluminación variada para asegurar que se lee correctamente para el lugar de la ceremonia." },
          { week: "Semana 7", title: "Prueba Final y Entrega", description: "El traje completado — completamente entrelado, cada ojal cortado a mano, pick stitching colocado, planchado y listo. Verificamos cada detalle contra la visión de la boda. Para bodas destino, entregamos con una funda de prenda personalizada y guía de viaje para empacar. Su patrón se archiva para el sport coat de luna de miel y cada comisión que siga." },
        ],

        testimonials: [
          {
            name: "Marcus Vance",
            role: "Arquitecto Principal · Chicago",
            quote: "El dinner jacket de terciopelo esmeralda con solapa chal robó la gala — cero rigidez, pura caída. Mi esposa dice que es lo mejor que he vestido. Félix lo construyó para moverse, no solo para posar.",
            location: "Chicago",
            garment: "Dinner Jacket Terciopelo Esmeralda",
          },
          {
            name: "Alexander Chen",
            role: "Cirujano · Short Hills, NJ",
            quote: "Comisioné mi traje de boda ocho meses antes de la ceremonia. Para la prueba final, se sentía como una segunda piel. Dos años después, lo uso en cada evento formal. El patrón está en archivo — mi traje de aniversario ya está en proceso.",
            location: "Nueva Jersey",
            garment: "Traje de Boda Azul Medianoche",
          },
          {
            name: "Thomas Harrington",
            role: "Director de Inversiones · Manhattan",
            quote: "Félix coordinó trajes para mí y cuatro padrinos — cada uno cortado a medidas individuales, todos en la misma tela Holland & Sherry. Las fotos son impecables. Ni una costura tirada después de catorce horas.",
            location: "Nueva York",
            garment: "Cortejo Nupcial — 5 Trajes",
          },
        ],

        faqs: [
          {
            question: "¿Con cuánta anticipación debo comisionar mi traje de boda?",
            answer: "Recomendamos comenzar el proceso al menos diez a doce semanas antes de la fecha de la boda. Esto proporciona tiempo cómodo para la consulta inicial y sesión de medidas, la prueba de entretela hilvanada en la semana cuatro, y la prueba final en la semana siete, con un margen de tres a cinco semanas para cualquier ajuste o cambio de programación imprevisto. Para bodas destino, recomendamos comenzar catorce semanas antes para considerar logística de viaje y tiempos potenciales de abastecimiento de telas. Si está coordinando un cortejo nupcial de padrinos, agregue dos semanas adicionales para permitir sesiones de medición individuales y entrega sincronizada. Hemos acomodado comisiones urgentes de seis semanas en el pasado, pero desaconsejamos firmemente — la construcción a medida requiere tiempo para que la entretela se moldee correctamente y la prenda evolucione a través de las pruebas.",
          },
          {
            question: "¿Pueden coordinar trajes iguales para mis padrinos?",
            answer: "Sí, y este es uno de los aspectos más gratificantes de una comisión de boda a medida. Cada padrino recibe su propia sesión de medición y patrón de papel individual — no hay tabla de tallas ni molde estándar. Seleccionamos un solo rollo de tela para asegurar consistencia de color y tacto en todos los trajes, luego cortamos cada prenda individualmente según el cuerpo del portador. El resultado es un cortejo nupcial donde cada traje coincide en tela y estilo pero le queda a cada hombre como si hubiera sido hecho solo para él, porque lo fue. Coordinamos la entrega para que todos los trajes se completen dentro de la misma semana, permitiendo tiempo para una prueba grupal si el calendario lo permite. Para grupos de cuatro o más padrinos, ofrecemos un descuento de consulta y programación prioritaria.",
          },
          {
            question: "¿Cuál es la diferencia entre un dinner jacket y un esmoquin?",
            answer: "En el uso contemporáneo, los términos son intercambiables — ambos se refieren a la chaqueta formal de noche que se usa con pantalones a juego con raya de satén, camisa de vestir y pajarita. La palabra esmoquin (tuxedo) deriva de Tuxedo Park, Nueva York, donde la prenda ganó popularidad en América durante finales del siglo XIX. Dinner jacket es el término tradicional británico. En Suarez e Hijos, ofrecemos el dinner jacket en varias configuraciones: botonadura simple con un botón y solapas pico (el clásico), solapa chal con vista de grosgrain de seda (más íntimo y relajado), y cruzado cuatro por uno (una elección audaz de inspiración retro). Las vistas de la solapa están disponibles en satén de seda o grosgrain de seda, giradas a mano en el borde para un rollo suave en lugar de un pliegue duro. Cada opción sirve a una estética y lugar de boda diferente.",
          },
          {
            question: "¿Mi traje de boda servirá para futuros eventos de etiqueta?",
            answer: "Absolutamente, y este es uno de los argumentos más fuertes para comisionar un traje de boda a medida en lugar de alquilar. Un traje alquilado sirve una noche y desaparece. Un traje de boda de Suarez e Hijos se convierte en la piedra angular de su guardarropa formal durante décadas. La construcción full-canvas mejora con el uso — la entretela de crin se amolda a su cuerpo con el tiempo, así que la chaqueta queda mejor en su quinto aniversario que en la boda. Construimos trajes de boda con versatilidad en mente: un dinner jacket azul medianoche combina con camisa de vestir y pajarita para galas de etiqueta, o con corbata de punto y pantalones de franela gris para cenas elevadas de invierno. Su patrón de papel se archiva permanentemente, así que cuando su cuerpo cambie con los años, podemos ajustar el traje existente o comisionar nueva ropa de noche desde el mismo patrón base.",
          },
          {
            question: "¿Qué debo usar debajo de un traje de boda a medida?",
            answer: "Recomendamos una camisa de vestir blanca impecable en algodón Sea Island o broadcloth egipcio fino, cortada a medida si es posible. El estilo del cuello depende de la corbata: cuello semi-abierto para corbata tradicional, cuello de paloma para pajarita con dinner jacket. La elección de camiseta interior importa más de lo que la mayoría de los novios se imagina — un cuello V liviano de algodón o modal en un tono que coincida con su piel evita transparencias bajo camisas blancas y absorbe la humedad durante ceremonias largas. Para el pantalón, recomendamos boxer briefs ajustados de algodón en lugar de ropa interior holgada, ya que mantienen una línea de pantalón limpia. Los zapatos deben ser un oxford whole-cut en becerro negro para los escenarios más formales, o un cap-toe bruñido para una ceremonia ligeramente relajada. Discutimos todos estos detalles de coordinación durante la consulta inicial para que nada quede al azar.",
          },
        ],

        tags: ["traje de boda", "traje de boda a medida", "esmoquin personalizado NJ", "traje de novio Nueva Jersey", "sastre de etiqueta NYC", "dinner jacket a medida", "sastre de bodas cerca de mí"],
        metaTitle: "Trajes de Boda y Etiqueta — Sastrería a Medida para Novios | Suarez e Hijos",
        metaDescription: "Trajes de boda y dinner jackets a medida construidos a mano. Construcción full-canvas, 28 medidas posturales, y un patrón archivado de por vida. Suarez e Hijos — Nueva Jersey y Nueva York.",
      },
    },
  },
  {
    id: 3,
    title: "Coats & Outerwear",
    slug: "coats-outerwear",
    garmentValue: "Overcoat or Topcoat",
    heroImage: "/images/hero-golf.jpg",
    heroAlt: "Bespoke overcoat in cashmere by Suarez e Hijos, custom outerwear tailor New Jersey",
    excerpt: "The coat you reach for before you think about it. Cashmere that cuts January wind without weighing you down. Melton that sheds rain and holds its shoulders after three winters. Camel hair so soft your hand reaches for it in the closet before your eyes do. Every overcoat and topcoat built on a full-canvas foundation, fitted over your actual suit during the basted fitting \u2014 because an overcoat that compresses the jacket underneath has failed before you button it.",

    constructionContent: `## Outerwear: The Garment That Protects Everything Underneath

Most men own overcoats that fight their suits. The shoulder compresses the jacket. The armhole pinches the sleeve head. The collar gaps against the neck because it was cut on a dress form, not over your actual suit. This is the fundamental failure of ready-to-wear outerwear — it ignores the garment beneath it.

At Suarez e Hijos, we fit every overcoat over the suit jacket you will actually wear underneath. This is not a minor detail. It is the difference between a coat that layers seamlessly and one that creates bulk, restriction, and the quiet discomfort that makes you want to take it off the moment you step indoors. The horsehair canvas is cut longer and wider than in a suit jacket, extending into the skirt for shape retention across the full front panel. The collar is hand-set over your suit collar — not a mannequin's — so it sits flush against the neck from every angle, without a millimeter of gap.

### Full-Canvas Foundation

Every Suarez e Hijos overcoat is built on a full-canvas chest piece, identical in principle to our suit construction but adapted for heavier cloths. The horsehair canvas in an overcoat is cut longer and wider than in a suit jacket, extending further into the skirt to provide structure and shape retention across the entire front panel. This prevents the heavy cloth from collapsing or distorting over time — a common failure in ready-to-wear coats that rely on fusing.

### Shoulder Construction for Layering

The shoulder of an overcoat must accommodate the suit jacket underneath without compressing it. We build the overcoat shoulder with approximately half an inch of additional room beyond the suit shoulder, using a slightly extended shoulder line and a higher armhole than typical ready-to-wear. This creates space for the jacket without adding bulk or making the overcoat appear oversized. The sleeve pitch is calibrated to allow a natural arm hang even when worn over a full suit.

### Hand-Set Collar and Lapel

The collar of an overcoat sits higher on the neck than a suit jacket, and it must hug the collar of the suit jacket underneath without gapping. We set the overcoat collar by hand, shaping it over the actual suit jacket you will wear beneath it during the basted fitting. This ensures the collar rolls smoothly and sits flush against the neck from every angle — a detail that machine construction cannot achieve because it requires fitting the garment in context.

### Weatherproofing Without Compromise

We select linings and interlinings based on the climate you operate in. For New York and New Jersey winters, we use a heavier wool interlining that adds insulation without bulk. For milder climates, a lighter Bemberg cupro lining provides smooth on-and-off over suits while allowing the coat to breathe. All seams are felled by hand for a flat interior that slides cleanly over tailored clothing.`,

    stylesContent: `## Overcoat & Outerwear Silhouettes

### The Single-Breasted Overcoat
The essential winter coat. Three buttons, notch or peak lapel, knee-length. We cut ours with a natural shoulder and moderate suppression at the waist to maintain the silhouette of the suit underneath. Available in every weight from 400g cashmere to 600g melton.

### The Double-Breasted Overcoat
Commanding warmth. The 6×2 button configuration provides an additional layer of wind protection across the chest. Peak lapels frame the face and pair beautifully with suit peak lapels visible at the collar. The definitive Northeast winter coat.

### The Polo Coat
Camel hair, unstructured, with patch pockets and a half-belt at the back. Originally designed for polo players between chukkers, now the most elegant casual overcoat in a gentleman's wardrobe. We source genuine camel hair from Loro Piana — soft, insulating, and impossible to replicate with synthetic alternatives.

### The Topcoat
Mid-thigh length, lighter weight (350-450g). Designed for transitional seasons — October through November, March through April — when a full overcoat is too heavy but a suit alone is insufficient. We recommend Holland & Sherry's mid-weight worsteds for this garment.

### The Car Coat
Hip-length, designed for comfort behind the wheel. A shorter silhouette with a slightly wider body that allows easy movement in and out of vehicles. Available in wool, gabardine, or suede. The modern gentleman's alternative to the full overcoat for urban commuting.`,

    fabricTable: [
      { mill: "Loro Piana", weight: "500g Cashmere", character: "Pure Italian cashmere with extraordinary softness and insulation. The luxury benchmark for overcoats." },
      { mill: "Fox Brothers", weight: "600g Melton", character: "Dense English melton wool — windproof, rain-resistant, virtually indestructible. The traditional overcoat cloth." },
      { mill: "Loro Piana", weight: "450g Camel Hair", character: "Genuine camel hair with natural warmth and a distinctive golden tone. The polo coat fabric of choice." },
      { mill: "Holland & Sherry", weight: "400g Cavalry Twill", character: "Diagonal twill weave with excellent structure and weather resistance. Ideal for topcoats and car coats." },
      { mill: "Dugdale Bros", weight: "550g Covert Cloth", character: "Classic English hunting cloth — tightly woven for wind and rain protection with a characteristic flecked surface." },
    ],

    occasions: [
      "City Commute — The single-breasted overcoat in navy or charcoal melton. Clean enough for the office, warm enough for the walk from Grand Central to Midtown in January.",
      "Country Weekends — The polo coat in camel hair or the covert cloth topcoat. Relaxed silhouettes that layer over knitwear and sport coats without formality.",
      "Evening Events — The double-breasted overcoat in midnight cashmere, worn over a dinner jacket. The finishing layer that completes a black-tie arrival.",
      "Travel — The topcoat in Holland & Sherry cavalry twill. Light enough to pack, structured enough to protect the suit underneath during airport transfers.",
      "Business — Any overcoat in navy, charcoal, or camel. The coat you reach for before the boardroom, the client dinner, or the morning conference.",
    ],

    processSteps: [
      { week: "Week 1", title: "Consultation & Measurement", description: "We meet with you wearing the suit jacket you plan to wear beneath the overcoat. We take 28 measurements over the jacket, capturing the layered dimensions your coat must accommodate. We walk through cloth books from Loro Piana, Fox Brothers, Holland & Sherry, and Dugdale Bros. You select your cloth, lining weight, and style details." },
      { week: "Week 4", title: "Basted Fitting Over Your Suit", description: "You arrive wearing your suit. We fit the overcoat canvas over it, evaluating shoulder clearance, collar hug, sleeve length (which must be longer than the suit sleeve), and overall drape. This fitting-in-context is essential — an overcoat fitted on a dress shirt alone will compress the suit jacket underneath." },
      { week: "Week 7", title: "Final Fitting & Delivery", description: "The completed overcoat — fully canvassed, hand-set collar, felled seams, pressed. We verify the coat over your suit one final time: collar sits flush, lapels roll cleanly, sleeves show the correct half-inch of suit cuff. Your overcoat pattern is archived alongside your suit pattern for future commissions." },
    ],

    testimonials: [
      {
        name: "David Caldwell",
        role: "Private Investor · Palm Beach & New York",
        quote: "Felix built me a double-breasted cashmere overcoat that I wear from November through March. Four seasons in, it still holds its shape perfectly. The collar hugs my suit collar without a millimeter of gap.",
        location: "New York",
        garment: "Double-Breasted Cashmere Overcoat",
      },
      {
        name: "William Rhodes",
        role: "Hedge Fund Director · Greenwich, CT",
        quote: "The camel polo coat is the finest outerwear I own. Loro Piana camel hair, unstructured, impossibly soft. I reach for it before every weekend — from the country club to brunch in the city.",
        location: "Connecticut",
        garment: "Camel Hair Polo Coat",
      },
      {
        name: "Richard Sterling",
        role: "Managing Partner · Manhattan",
        quote: "I commissioned a navy melton overcoat specifically for the walk from my apartment to the office. It cuts the January wind completely. After three winters, the canvas has shaped itself to my shoulders — better now than when it was new.",
        location: "New York",
        garment: "Navy Melton Overcoat",
      },
    ],

    faqs: [
      {
        question: "What is the difference between an overcoat and a topcoat?",
        answer: "The distinction is primarily length and weight. An overcoat extends to the knee or just below, typically in a cloth weighing 450 to 600 grams, and is designed for the coldest months of the year. A topcoat falls to mid-thigh, in a lighter cloth of 350 to 450 grams, and serves the transitional seasons — October through November and March through April — when a full overcoat is too warm but a suit alone leaves you exposed to wind and damp. At Suarez e Hijos, both are built on the same full-canvas foundation with hand-set collars and felled seams. The topcoat is an increasingly popular commission because it covers more of the year than a heavy overcoat in the mid-Atlantic climate, and it packs more easily for travel. We often recommend a client's first outerwear commission be a topcoat in navy cavalry twill, with a heavier overcoat as the second.",
      },
      {
        question: "How should a bespoke overcoat fit over a suit?",
        answer: "A bespoke overcoat should accommodate the suit jacket underneath without compressing it. The shoulder line extends approximately half an inch beyond the suit shoulder — enough to clear the jacket's sleeve head without creating a drooping or oversized appearance. The armhole is set higher than in ready-to-wear coats, which prevents the bunching that occurs when a low armhole pinches the suit jacket underneath during arm movement. The sleeve must be long enough to show approximately half an inch of suit jacket cuff at the wrist. The collar must sit flush against the suit jacket collar without gapping at the back or sides — this is the single most difficult detail in overcoat tailoring and the reason we fit the overcoat over your actual suit during the basted fitting. The body should follow the waist suppression of your suit without being tight, creating a continuous silhouette from shoulder to hem.",
      },
      {
        question: "Which fabric is warmest for a winter overcoat?",
        answer: "Pure cashmere from Loro Piana at 500 grams provides exceptional warmth with the lightest hand — it insulates through trapped air within its fine fibers rather than through sheer weight, which makes it feel lighter than melton while providing comparable warmth. However, cashmere is more delicate and requires more careful maintenance than wool. Fox Brothers melton at 600 grams is the most weatherproof option — its dense, fulled weave blocks wind and sheds light rain, and it is virtually indestructible with proper care. For the absolute warmest overcoat, we can line a cashmere shell with a quilted wool interlining, though most clients find this unnecessary for the New York and New Jersey climate. Camel hair offers a middle ground — naturally insulating, slightly more durable than cashmere, with a distinctive golden color that works beautifully in both city and country settings. We discuss fabric selection in context during the consultation.",
      },
      {
        question: "Can I wear a bespoke overcoat casually?",
        answer: "Absolutely, and this versatility is one of the strongest arguments for investing in a bespoke overcoat. A well-cut coat in camel hair or cashmere transitions effortlessly from a navy suit and tie on Monday to a crewneck sweater and jeans on Saturday. The polo coat silhouette — unstructured, with patch pockets and a half-belt — was specifically designed for casual wear and pairs naturally with knitwear, chinos, and boots. Even the more formal double-breasted overcoat in charcoal or navy works over a sport coat and open-collared shirt for winter dinners and country weekends. The key is construction quality: a full-canvas overcoat holds its shape regardless of what you wear underneath, so it always looks intentional rather than thrown-on. Ready-to-wear coats lose their structure over casual layers because they depend on the suit underneath to provide the frame.",
      },
      {
        question: "How do I care for a cashmere overcoat?",
        answer: "Cashmere requires more attentive care than worsted wool but rewards you with decades of service when maintained correctly. After each wearing, brush the coat with a soft natural-bristle clothes brush to remove surface dust and restore the nap of the fibers. Hang the coat on a broad wooden hanger — never a wire hanger, which will distort the shoulder line — and allow it to rest for at least 48 hours between wearings so the fibers can recover their natural loft. Store the coat in a breathable garment bag during the off-season, with cedar blocks nearby to repel moths. Dry clean no more than once per season — excessive cleaning strips the natural oils from cashmere fibers, reducing their softness and insulating capacity. For minor spots, use a damp cloth to blot rather than rub. If the coat gets wet in rain, lay it flat on a clean towel and allow it to dry naturally — never hang a wet cashmere coat, as the water weight can stretch the fibers permanently.",
      },
    ],

    tags: ["bespoke overcoat", "custom topcoat NJ", "cashmere overcoat", "polo coat", "bespoke outerwear New Jersey", "winter coat tailor NYC", "melton overcoat"],
    metaTitle: "Bespoke Overcoats & Topcoats in New Jersey & New York — Custom Outerwear | Suarez e Hijos",
    metaDescription: "Bespoke overcoats and topcoats in cashmere, melton, and camel hair. Full-canvas construction engineered for Northeast winters. Suarez e Hijos — New Jersey & New York.",

    translations: {
      es: {
        title: "Abrigos y Prendas de Exterior",
        excerpt: "El abrigo por el que extiende la mano antes de pensarlo. Cachemira que corta el viento de enero sin pesarle. Melton que repele la lluvia y mantiene sus hombros despu\u00E9s de tres inviernos. Pelo de camello tan suave que su mano lo busca en el armario antes que sus ojos. Cada overcoat y topcoat construido sobre base full-canvas, probado sobre su traje real durante la prueba hilvanada \u2014 porque un abrigo que comprime la chaqueta debajo ha fallado antes de abotonarlo.",

        constructionContent: `## Prendas de Exterior: La Prenda Que Protege Todo Lo Que Lleva Debajo

La mayor\u00EDa de los hombres tienen abrigos que pelean contra sus trajes. El hombro comprime la chaqueta. La sisa pellizca la cabeza de la manga. El cuello se separa porque fue cortado sobre un maniqu\u00ED, no sobre su traje real. Este es el fallo fundamental de la confecci\u00F3n en abrigos \u2014 ignora la prenda debajo.

En Suarez e Hijos, probamos cada abrigo sobre la chaqueta del traje que usted realmente usar\u00E1 debajo. Esto no es un detalle menor. Es la diferencia entre un abrigo que se superpone sin esfuerzo y uno que crea volumen, restricci\u00F3n y esa incomodidad silenciosa que hace que quiera quit\u00E1rselo en cuanto entra a un lugar. La entretela de crin se corta m\u00E1s larga y ancha que en una chaqueta de traje, extendi\u00E9ndose en el fald\u00F3n para retenci\u00F3n de forma en todo el panel frontal. El cuello se coloca a mano sobre el cuello de su traje \u2014 no el de un maniqu\u00ED \u2014 para que se asiente al ras desde cada \u00E1ngulo, sin un mil\u00EDmetro de separaci\u00F3n.

### Fundaci\u00F3n Full-Canvas

Cada abrigo de Suarez e Hijos se construye sobre una entretela full-canvas, idéntica en principio a nuestra construcción de trajes pero adaptada para telas más pesadas. La entretela de crin en un abrigo se corta más larga y ancha que en una chaqueta de traje, extendiéndose más en el faldón para proporcionar estructura y retención de forma en todo el panel frontal.

### Construcción del Hombro para Capas

El hombro de un abrigo debe acomodar la chaqueta del traje debajo sin comprimirla. Construimos el hombro del abrigo con aproximadamente un centímetro de espacio adicional más allá del hombro del traje, usando una línea de hombro ligeramente extendida y una sisa más alta que la confección típica. Esto crea espacio para la chaqueta sin agregar volumen.

### Cuello y Solapa Colocados a Mano

El cuello de un abrigo se sienta más alto en el cuello que una chaqueta de traje, y debe abrazar el cuello de la chaqueta debajo sin separarse. Colocamos el cuello del abrigo a mano, moldeándolo sobre la chaqueta real que usted usará debajo durante la prueba hilvanada.

### Protección Climática Sin Compromiso

Seleccionamos forros y entretelas según el clima en que usted opera. Para inviernos de Nueva York y Nueva Jersey, usamos una entretela de lana más pesada que agrega aislamiento sin volumen.`,

        stylesContent: `## Siluetas de Abrigos y Prendas de Exterior

### El Abrigo de Botonadura Simple
El abrigo esencial de invierno. Tres botones, solapa de muesca o pico, largo hasta la rodilla. Cortamos el nuestro con hombro natural y entalle moderado en la cintura para mantener la silueta del traje debajo.

### El Abrigo Cruzado
Calidez imponente. La configuración de botones 6×2 proporciona una capa adicional de protección contra el viento en el pecho. Las solapas pico enmarcan el rostro y combinan hermosamente con las solapas pico del traje visibles en el cuello.

### El Polo Coat
Pelo de camello, desestructurado, con bolsillos de parche y medio cinturón en la espalda. Originalmente diseñado para jugadores de polo entre chukkers, ahora el abrigo casual más elegante en el guardarropa de un caballero.

### El Topcoat
Largo hasta medio muslo, peso más ligero (350-450g). Diseñado para estaciones de transición — octubre a noviembre, marzo a abril.

### El Car Coat
Largo hasta la cadera, diseñado para comodidad al volante. Una silueta más corta con cuerpo ligeramente más ancho que permite movimiento fácil al entrar y salir de vehículos.`,

        fabricTable: [
          { mill: "Loro Piana", weight: "500g Cachemira", character: "Cachemira italiana pura con suavidad y aislamiento extraordinarios. El referente de lujo para abrigos." },
          { mill: "Fox Brothers", weight: "600g Melton", character: "Melton inglés denso — a prueba de viento, resistente a la lluvia, virtualmente indestructible." },
          { mill: "Loro Piana", weight: "450g Pelo de Camello", character: "Pelo de camello genuino con calidez natural y tono dorado distintivo." },
          { mill: "Holland & Sherry", weight: "400g Cavalry Twill", character: "Tejido de sarga diagonal con excelente estructura y resistencia climática. Ideal para topcoats." },
          { mill: "Dugdale Bros", weight: "550g Covert Cloth", character: "Tela clásica inglesa de caza — tejido tupido para protección contra viento y lluvia." },
        ],

        occasions: [
          "Desplazamiento Urbano — El abrigo de botonadura simple en azul marino o gris carbón melton. Elegante para la oficina, cálido para caminar de Grand Central a Midtown en enero.",
          "Fines de Semana en el Campo — El polo coat en pelo de camello o el topcoat en covert cloth. Siluetas relajadas que se superponen sobre punto y sport coats sin formalidad.",
          "Eventos Nocturnos — El abrigo cruzado en cachemira medianoche, sobre un dinner jacket. La capa final que completa una llegada de etiqueta.",
          "Viajes — El topcoat en cavalry twill de Holland & Sherry. Ligero para empacar, estructurado para proteger el traje durante traslados.",
          "Negocios — Cualquier abrigo en azul marino, gris carbón o camello. El abrigo que toma antes de la sala de juntas o la cena con clientes.",
        ],

        processSteps: [
          { week: "Semana 1", title: "Consulta y Medición", description: "Nos reunimos con usted usando la chaqueta del traje que planea usar debajo del abrigo. Tomamos 28 medidas sobre la chaqueta, capturando las dimensiones en capas que su abrigo debe acomodar. Le presentamos libros de telas de Loro Piana, Fox Brothers, Holland & Sherry y Dugdale Bros." },
          { week: "Semana 4", title: "Prueba Hilvanada Sobre Su Traje", description: "Usted llega usando su traje. Probamos la entretela del abrigo sobre él, evaluando el espacio del hombro, el abrazo del cuello, el largo de manga y la caída general. Esta prueba en contexto es esencial." },
          { week: "Semana 7", title: "Prueba Final y Entrega", description: "El abrigo completado — completamente entrelado, cuello colocado a mano, costuras planas, planchado. Verificamos el abrigo sobre su traje una última vez. Su patrón de abrigo se archiva junto a su patrón de traje." },
        ],

        testimonials: [
          {
            name: "David Caldwell",
            role: "Inversionista Privado · Palm Beach y Nueva York",
            quote: "Félix me construyó un abrigo cruzado de cachemira que uso de noviembre a marzo. Cuatro temporadas después, aún mantiene su forma perfectamente. El cuello abraza el cuello de mi traje sin un milímetro de separación.",
            location: "Nueva York",
            garment: "Abrigo Cruzado de Cachemira",
          },
          {
            name: "William Rhodes",
            role: "Director de Fondo de Cobertura · Greenwich, CT",
            quote: "El polo coat de camello es la mejor prenda exterior que poseo. Pelo de camello Loro Piana, desestructurado, imposiblemente suave. Lo elijo antes de cada fin de semana.",
            location: "Connecticut",
            garment: "Polo Coat de Pelo de Camello",
          },
          {
            name: "Richard Sterling",
            role: "Socio Director · Manhattan",
            quote: "Comisioné un abrigo de melton azul marino específicamente para la caminata de mi apartamento a la oficina. Corta el viento de enero completamente. Después de tres inviernos, la entretela se ha amoldado a mis hombros.",
            location: "Nueva York",
            garment: "Abrigo de Melton Azul Marino",
          },
        ],

        faqs: [
          {
            question: "¿Cuál es la diferencia entre un overcoat y un topcoat?",
            answer: "La distinción es principalmente de largo y peso. Un overcoat se extiende hasta la rodilla o justo debajo, típicamente en una tela de 450 a 600 gramos, y está diseñado para los meses más fríos del año. Un topcoat cae hasta medio muslo, en una tela más ligera de 350 a 450 gramos, y sirve para las estaciones de transición — octubre a noviembre y marzo a abril — cuando un overcoat completo es demasiado cálido pero un traje solo le deja expuesto al viento y la humedad. En Suarez e Hijos, ambos se construyen sobre la misma base full-canvas con cuellos colocados a mano y costuras planas. El topcoat es una comisión cada vez más popular porque cubre más del año que un abrigo pesado en el clima del Atlántico medio, y se empaca más fácilmente para viajes. A menudo recomendamos que la primera comisión de abrigo de un cliente sea un topcoat en cavalry twill azul marino, con un overcoat más pesado como segunda pieza.",
          },
          {
            question: "¿Cómo debe quedar un abrigo a medida sobre un traje?",
            answer: "Un abrigo a medida debe acomodar la chaqueta del traje debajo sin comprimirla. La línea del hombro se extiende aproximadamente un centímetro más allá del hombro del traje — suficiente para liberar la cabeza de manga de la chaqueta sin crear una apariencia caída o sobredimensionada. La sisa se coloca más alta que en abrigos de confección, lo que evita el agrupamiento que ocurre cuando una sisa baja pellizca la chaqueta debajo durante el movimiento del brazo. La manga debe ser lo suficientemente larga para mostrar aproximadamente un centímetro de puño de la chaqueta del traje en la muñeca. El cuello debe sentarse al ras contra el cuello de la chaqueta sin separación — este es el detalle más difícil en la sastrería de abrigos y la razón por la que probamos el abrigo sobre su traje real durante la prueba hilvanada.",
          },
          {
            question: "¿Qué tela es más cálida para un abrigo de invierno?",
            answer: "La cachemira pura de Loro Piana a 500 gramos proporciona calidez excepcional con el tacto más ligero — aísla mediante aire atrapado dentro de sus fibras finas en lugar de por peso puro, lo que la hace sentir más ligera que el melton mientras proporciona calidez comparable. Sin embargo, la cachemira es más delicada y requiere un mantenimiento más cuidadoso que la lana. El melton de Fox Brothers a 600 gramos es la opción más resistente al clima — su tejido denso y abatanado bloquea el viento y repele la lluvia ligera, y es virtualmente indestructible con el cuidado apropiado. Para el abrigo absolutamente más cálido, podemos forrar un exterior de cachemira con una entretela de lana acolchada, aunque la mayoría de los clientes encuentran esto innecesario para el clima de Nueva York y Nueva Jersey.",
          },
          {
            question: "¿Puedo usar un abrigo a medida de forma casual?",
            answer: "Absolutamente, y esta versatilidad es uno de los argumentos más fuertes para invertir en un abrigo a medida. Un abrigo bien cortado en pelo de camello o cachemira transiciona sin esfuerzo de un traje azul marino con corbata el lunes a un suéter y jeans el sábado. La silueta polo coat — desestructurada, con bolsillos de parche y medio cinturón — fue específicamente diseñada para uso casual y combina naturalmente con punto, chinos y botas. Incluso el más formal abrigo cruzado en gris carbón o azul marino funciona sobre un sport coat y camisa abierta para cenas de invierno y fines de semana en el campo. La clave es la calidad de construcción: un abrigo full-canvas mantiene su forma sin importar qué use debajo.",
          },
          {
            question: "¿Cómo cuido un abrigo de cachemira?",
            answer: "La cachemira requiere un cuidado más atento que la lana estambre pero le recompensa con décadas de servicio cuando se mantiene correctamente. Después de cada uso, cepille el abrigo con un cepillo suave de cerdas naturales para remover el polvo superficial y restaurar el pelo de las fibras. Cuelgue el abrigo en un perchero ancho de madera — nunca un perchero de alambre, que distorsionará la línea del hombro — y permita que descanse al menos 48 horas entre usos para que las fibras recuperen su loft natural. Guarde el abrigo en una funda transpirable durante la temporada baja, con bloques de cedro cerca para repeler polillas. Lleve a limpieza en seco no más de una vez por temporada — la limpieza excesiva elimina los aceites naturales de las fibras de cachemira, reduciendo su suavidad y capacidad aislante.",
          },
        ],

        tags: ["abrigo a medida", "topcoat personalizado NJ", "abrigo de cachemira", "polo coat", "prendas de exterior a medida Nueva Jersey", "sastre de abrigos NYC", "abrigo de melton"],
        metaTitle: "Abrigos y Prendas de Exterior — Overcoats y Topcoats a Medida | Suarez e Hijos",
        metaDescription: "Abrigos y topcoats a medida en cachemira, melton y pelo de camello. Construcción full-canvas diseñada para inviernos del noreste. Suarez e Hijos — Nueva Jersey y Nueva York.",
      },
    },
  },
  {
    id: 4,
    title: "Bespoke Trousers",
    slug: "trousers",
    garmentValue: "Full Bespoke Suit",
    heroImage: "/images/hero-fine-dining.jpg",
    heroAlt: "Bespoke trousers in worsted wool by Suarez e Hijos, custom tailored trousers New Jersey",
    excerpt: "The most neglected garment in a man\u2019s wardrobe \u2014 and the one that ruins everything when it\u2019s wrong. A trouser that pulls at the seat, bunches at the knee, or gaps at the waist undermines even the finest jacket above it. Felix drafts each pair from 14 lower-body measurements taken while you stand and sit \u2014 because a trouser that only works in one position doesn\u2019t work at all.",

    constructionContent: `## Bespoke Trousers: The Foundation Everyone Ignores

Here is a truth most tailors won't tell you: the trouser matters more than the jacket. A beautiful jacket over a poorly fitting trouser looks like a costume. A perfectly fitting trouser under even a simple sport coat looks like a man who understands clothes.

The problem with every trouser you've worn off the rack is that it was drafted for a statistical average — a fixed relationship between waist, hip, thigh, and inseam that doesn't exist in any real body. A man with a 34-inch waist might have a cyclist's thighs or a runner's hips, a flat seat or a prominent one, a long rise or a short one. Standard sizing compromises on all of them, and you've been compensating — with a belt cinching excess fabric, with a break that pools on your shoes, with a seat that pulls when you sit. Felix drafts each trouser from 14 individual measurements taken while you stand naturally and while seated, because a trouser must work in both positions or it fails in both.

### The Individual Pattern

We take 14 lower-body measurements specific to trouser construction: waist, seat, hip, thigh, knee, calf, inseam, outseam, rise (front and back), crotch depth, and stance width. These measurements are taken while you stand naturally and while seated, because a trouser must work in both positions. The resulting pattern captures the precise relationship between your hip bones and your thighs — a dimension that varies enormously between men of identical waist size.

### Construction Details

Every Suarez e Hijos trouser features a curtain waistband — an internal band of grosgrain or silesia that extends from the waistband through the seat, providing structure and preventing the trouser from dropping or shifting during the day. The fly is hand-finished. The side seams are pressed open and hand-tacked for a flat, clean interior. Pockets are reinforced with pocketing fabric that resists stretch and prevents the outline from showing through the cloth.

### The Break and the Drape

The trouser break — how the fabric falls onto the shoe — is one of the most personal details in tailoring. We calibrate the break to your preference and proportions: a clean break with minimal fabric pooling for a modern look, a half-break for versatility, or a full break for traditional English style. The drape of the leg depends on the cloth weight and the width of the leg opening, both of which we discuss during consultation.`,

    stylesContent: `## Trouser Silhouettes

### High-Waisted Pleated
The classic gentleman's trouser. Single or double forward pleats with a high waistband that sits at the natural waist. This silhouette elongates the leg line, provides comfort when seated, and pairs perfectly with tucked shirts and waistcoats. We recommend this cut for formal and business settings.

### Flat-Front Mid-Rise
The contemporary standard. No pleats, a mid-rise waistband, and a slightly tapered leg. Clean and streamlined, this trouser works with both sport coats and suits. The flat front requires precise fit through the hip and thigh — there is no pleat to accommodate movement, so the pattern must be exact.

### Single-Pleat Relaxed
A single forward pleat with a wider leg — not baggy, but generous. This silhouette references the great Italian tailoring tradition and works beautifully in flannel, linen, and heavier worsteds. The pleat opens naturally when seated, providing comfort without compromising the standing silhouette.

### The Golf & Country Trouser
Action-back waistband, slightly higher rise, and a relaxed thigh with a tapered leg. Built for full swing rotation with high-twist breathable cloth that recovers from creasing. Side adjusters instead of belt loops for a cleaner waistline under a sport coat.

### The Evening Trouser
High-waisted with a satin stripe down the outseam, single pleat, and a one-and-a-half-inch grosgrain waistband designed to be worn with braces. The definitive companion to the dinner jacket.`,

    fabricTable: [
      { mill: "Loro Piana", weight: "260g Super 150s", character: "Lustrous worsted for year-round dress trousers. Exceptional drape and crease retention." },
      { mill: "Dormeuil", weight: "310g High-Twist", character: "Crease-recovering wool for travel and golf. Springs back after hours of sitting or movement." },
      { mill: "Dugdale Bros", weight: "340g Flannel", character: "Soft, chalky matte finish. The definitive autumn and winter trouser cloth." },
      { mill: "Holland & Sherry", weight: "240g Tropical", character: "Open-weave summer worsted that breathes in heat. Light and cool for warm-climate commissions." },
      { mill: "Caccioppoli", weight: "280g Cotton Drill", character: "Italian cotton with structured hand. Ideal for casual chinos and country trousers." },
    ],

    occasions: [
      "Business & Office — Worsted flat-fronts in navy, charcoal, and mid-grey. The trouser that anchors the suit and works equally well with a sport coat.",
      "Golf & Country Club — High-twist pleated trousers with side adjusters. Built for full swing rotation and post-round dining comfort.",
      "Weekend & Casual — Cotton drill or flannel in tan, olive, and stone. Relaxed silhouettes that pair with knitwear and loafers.",
      "Evening & Black Tie — Satin-striped high-waisted trousers designed for the dinner jacket. Single pleat, braces buttons, grosgrain waistband.",
      "Travel — Dormeuil high-twist in dark navy or charcoal. Packs flat, resists creasing, arrives sharp after hours in transit.",
    ],

    processSteps: [
      { week: "Week 1", title: "Measurement & Style Consultation", description: "We take 14 lower-body measurements while you stand and sit naturally. We discuss your rise preference, pleat style, leg width, and break. You select cloth from our trouser-specific books — worsteds, flannels, cottons, and linens. The pattern is drafted by hand." },
      { week: "Week 3", title: "First Fitting", description: "The trousers arrive basted — seams open, waistband pinned. You try them on and sit, stand, and walk. We evaluate rise, drape, seat balance, and leg line. Corrections are marked directly on the cloth." },
      { week: "Week 5", title: "Final Fitting & Delivery", description: "Completed trousers — curtain waistband, hand-finished fly, pressed with a knife-edge crease. We verify the break over your shoes and confirm every detail. Your trouser pattern is archived for repeat orders in any cloth." },
    ],

    testimonials: [
      {
        name: "David Caldwell",
        role: "Private Investor · Palm Beach",
        quote: "Felix's high-twist golf trousers are the only pair I wear on the course. Full swing rotation without a single pull. They transition to dinner without changing — the crease is still sharp at 8 PM.",
        location: "Palm Beach",
        garment: "High-Twist Golf Trousers",
      },
      {
        name: "Jonathan Prescott",
        role: "Corporate Attorney · Short Hills, NJ",
        quote: "I commissioned six pairs of worsted trousers in my first year with Suarez. Every pair sits perfectly — no pulling at the seat, no bunching at the knee. I've stopped buying ready-to-wear entirely.",
        location: "New Jersey",
        garment: "Worsted Dress Trousers × 6",
      },
      {
        name: "Michael Torres",
        role: "Creative Director · Brooklyn",
        quote: "The double-pleat flannel in charcoal is the best trouser I own. Wide leg, high waist, beautiful drape. Felix understood the aesthetic I was going for — Italian tailoring, not corporate uniform.",
        location: "New York",
        garment: "Double-Pleat Flannel Trousers",
      },
    ],

    faqs: [
      {
        question: "What is the advantage of bespoke trousers over off-the-rack?",
        answer: "Off-the-rack trousers are cut from standard patterns that assume a fixed relationship between waist size, hip shape, thigh dimension, and inseam length. In reality, these proportions vary enormously between men of identical waist measurements. A man with a 34-inch waist might have athletic thighs or narrow hips, a flat seat or a prominent one, a long rise or a short one. Standard sizing cannot accommodate these variations — it compromises on all of them. Bespoke trousers are drafted from scratch based on 14 individual measurements taken while you stand and sit, capturing the exact shape of your lower body in both positions. The result is a trouser that sits at the waist without a belt cinching excess fabric, drapes cleanly over the thigh without pulling, and breaks perfectly onto the shoe. Once your trouser pattern is established, you can commission additional pairs in any cloth with minimal fitting.",
      },
      {
        question: "Should I choose pleated or flat-front trousers?",
        answer: "The choice depends on your body type, your wardrobe style, and the occasions you dress for. Pleated trousers — particularly single forward pleats — provide additional room through the hip and thigh without adding bulk at the waist. They are more comfortable when seated for long periods, they accommodate slight weight fluctuations, and they drape more gracefully in heavier cloths like flannel. The pleat opens when you sit and closes when you stand, acting as a functional design element rather than merely decorative. Flat-front trousers offer a cleaner, more streamlined silhouette that reads as contemporary and minimal. They work best on leaner builds and in lighter-weight fabrics where drape is less of a concern. For most clients, we recommend starting with a single forward pleat in a medium-weight worsted — it is the most versatile cut and flatters the widest range of body types. You can always add flat-fronts or double-pleats to your rotation after establishing your preferences.",
      },
      {
        question: "How many pairs of bespoke trousers do I need?",
        answer: "For a working professional who wears tailored clothing five days a week, we recommend a minimum of seven pairs in rotation: five in worsted wool (two navy, two charcoal, one mid-grey), one in flannel for cooler months, and one in cotton for weekends. This rotation ensures that each pair rests for at least a full day between wearings, which is essential for the wool fibers to recover their shape and for the crease to set naturally. Wool trousers that are worn on consecutive days develop permanent knee bags and seat stretch that pressing alone cannot correct. With proper rotation and care — hanging on a trouser clamp hanger, brushing after each wearing, and pressing only when needed — each pair will last five to eight years of regular wear. We archive your trouser pattern after the first commission, so reordering additional pairs requires only a cloth selection, not a full fitting.",
      },
      {
        question: "What rise should I choose for bespoke trousers?",
        answer: "Rise refers to the distance from the crotch seam to the top of the waistband. A high rise sits at or above the natural waist — roughly at the navel — and is the traditional choice that creates the longest possible leg line. It is the most flattering cut for most body types because it allows the trouser to drape from the narrowest point of the torso. A mid-rise sits between the natural waist and the hip bone, and is the most common contemporary preference. It works well with sport coats and relaxed tailoring but requires precise hip measurement to avoid gapping at the waist. A low rise sits at the hip and is the most casual option — suitable for cotton chinos and weekend trousers but rarely appropriate with a suit. We recommend most clients start with a high or mid-high rise for their worsted dress trousers and experiment with lower rises in casual fabrics. During the consultation, we pin the waistband at different heights so you can see and feel the difference before committing.",
      },
      {
        question: "Can I order additional trousers without another fitting?",
        answer: "Yes, once your trouser pattern is established and confirmed through the first commission, we archive it permanently under your name. You can reorder trousers in any cloth — worsted, flannel, cotton, linen, or corduroy — by simply selecting the fabric during a brief consultation or even remotely. The pattern captures all 14 measurements plus your preferences for rise, pleat style, leg width, and break. We will confirm any details that might change with the new cloth (a linen trouser might warrant a slightly wider leg than a worsted, for example) but a full fitting is not required. If your body changes over time — weight gain, weight loss, or postural changes — we update the pattern during a brief check fitting and archive the revised version. Many of our long-term clients commission two to three new pairs per year through their archived pattern, visiting us only for the initial measurement of a new garment type.",
      },
    ],

    tags: ["bespoke trousers", "custom tailored pants NJ", "worsted wool trousers", "flannel trousers", "golf trousers bespoke", "tailor trousers New Jersey", "high-waisted trousers"],
    metaTitle: "Bespoke Trousers in New Jersey & New York — Custom Tailored Pants | Suarez e Hijos",
    metaDescription: "Bespoke trousers individually patterned from 14 lower-body measurements. Worsted, flannel, and cotton from the world's finest mills. Suarez e Hijos — New Jersey & New York.",

    translations: {
      es: {
        title: "Pantalones a Medida",
        excerpt: "La prenda m\u00E1s descuidada del guardarropa de un hombre \u2014 y la que arruina todo cuando est\u00E1 mal. Un pantal\u00F3n que tira del asiento, se amontona en la rodilla o se separa en la cintura socava hasta la mejor chaqueta encima. Felix traza cada par desde 14 medidas de la parte inferior del cuerpo tomadas de pie y sentado \u2014 porque un pantal\u00F3n que solo funciona en una posici\u00F3n no funciona en absoluto.",

        constructionContent: `## Pantalones a Medida: La Base Que Todos Ignoran

Hay una verdad que la mayor\u00EDa de los sastres no le dir\u00E1n: el pantal\u00F3n importa m\u00E1s que la chaqueta. Una chaqueta hermosa sobre un pantal\u00F3n que no sienta bien parece un disfraz. Un pantal\u00F3n que sienta perfectamente bajo un sport coat simple parece un hombre que entiende la ropa.

El problema con cada pantal\u00F3n que ha usado de confecci\u00F3n es que fue trazado para un promedio estad\u00EDstico \u2014 una relaci\u00F3n fija entre cintura, cadera, muslo y entrepierna que no existe en ning\u00FAn cuerpo real. Un hombre con cintura de 86 cent\u00EDmetros podr\u00EDa tener muslos de ciclista o caderas de corredor, asiento plano o prominente, tiro largo o corto. Las tallas est\u00E1ndar comprometen en todo, y usted ha estado compensando \u2014 con un cintur\u00F3n apretando tela sobrante, con una ca\u00EDda que se acumula sobre sus zapatos, con un asiento que tira cuando se sienta. Felix traza cada pantal\u00F3n desde 14 medidas individuales tomadas de pie y sentado, porque un pantal\u00F3n que solo funciona en una posici\u00F3n falla en ambas.

### El Patr\u00F3n Individual

Tomamos 14 medidas de la parte inferior del cuerpo específicas para la construcción de pantalones: cintura, asiento, cadera, muslo, rodilla, pantorrilla, entrepierna, costura exterior, tiro (frontal y trasero), profundidad de entrepierna y ancho de postura. Estas medidas se toman mientras usted está de pie naturalmente y sentado, porque un pantalón debe funcionar en ambas posiciones.

### Detalles de Construcción

Cada pantalón de Suarez e Hijos presenta una pretina con cortina — una banda interna de grosgrain o silesia que se extiende desde la pretina a través del asiento, proporcionando estructura y evitando que el pantalón caiga o se desplace durante el día. La bragueta se termina a mano. Las costuras laterales se planchan abiertas y se fijan a mano.

### La Caída y el Drape

La caída del pantalón — cómo la tela cae sobre el zapato — es uno de los detalles más personales en sastrería. Calibramos la caída según su preferencia y proporciones.`,

        stylesContent: `## Siluetas de Pantalones

### Cintura Alta con Pinzas
El pantalón clásico de caballero. Pinzas simples o dobles hacia adelante con pretina alta que se asienta en la cintura natural. Esta silueta alarga la línea de la pierna y proporciona comodidad al sentarse.

### Frente Plano Cintura Media
El estándar contemporáneo. Sin pinzas, pretina de cintura media y pierna ligeramente cónica. Limpio y aerodinámico, funciona tanto con sport coats como con trajes.

### Pinza Simple Relajado
Una sola pinza hacia adelante con pierna más ancha — no holgado, sino generoso. Esta silueta referencia la gran tradición de sastrería italiana.

### El Pantalón de Golf y Country
Pretina con action-back, tiro ligeramente más alto y muslo relajado con pierna cónica. Construido para rotación completa de swing.

### El Pantalón de Noche
Cintura alta con raya de satén en la costura exterior, pinza simple y pretina de grosgrain de una pulgada y media diseñada para usar con tirantes.`,

        fabricTable: [
          { mill: "Loro Piana", weight: "260g Super 150s", character: "Estambre lustroso para pantalones de vestir todo el año. Caída y retención de pliegue excepcionales." },
          { mill: "Dormeuil", weight: "310g High-Twist", character: "Lana con recuperación de arruga para viajes y golf. Recupera su forma después de horas sentado." },
          { mill: "Dugdale Bros", weight: "340g Franela", character: "Acabado mate suave y calcáreo. La tela definitiva para pantalones de otoño e invierno." },
          { mill: "Holland & Sherry", weight: "240g Tropical", character: "Estambre de verano de tejido abierto que respira en el calor. Ligero y fresco." },
          { mill: "Caccioppoli", weight: "280g Cotton Drill", character: "Algodón italiano con tacto estructurado. Ideal para chinos casuales y pantalones de campo." },
        ],

        occasions: [
          "Negocios y Oficina — Pantalones planos en estambre azul marino, gris carbón y gris medio. El pantalón que ancla el traje y funciona igual de bien con sport coat.",
          "Golf y Country Club — Pantalones con pinzas en high-twist con ajustadores laterales. Construidos para rotación completa de swing y comodidad después de la ronda.",
          "Fin de Semana y Casual — Cotton drill o franela en tostado, oliva y piedra. Siluetas relajadas que combinan con punto y mocasines.",
          "Noche y Etiqueta — Pantalones de cintura alta con raya de satén diseñados para el dinner jacket. Pinza simple, botones para tirantes.",
          "Viajes — Dormeuil high-twist en azul marino oscuro o gris carbón. Se empaca plano, resiste arrugas, llega impecable.",
        ],

        processSteps: [
          { week: "Semana 1", title: "Medición y Consulta de Estilo", description: "Tomamos 14 medidas de la parte inferior del cuerpo mientras usted está de pie y sentado naturalmente. Discutimos su preferencia de tiro, estilo de pinza, ancho de pierna y caída. Usted selecciona tela de nuestros libros específicos para pantalones." },
          { week: "Semana 3", title: "Primera Prueba", description: "Los pantalones llegan hilvanados — costuras abiertas, pretina fijada con alfileres. Usted se los prueba y se sienta, se para y camina. Evaluamos tiro, caída, equilibrio del asiento y línea de pierna." },
          { week: "Semana 5", title: "Prueba Final y Entrega", description: "Pantalones completados — pretina con cortina, bragueta terminada a mano, planchados con pliegue de filo. Verificamos la caída sobre sus zapatos. Su patrón de pantalón se archiva para pedidos futuros en cualquier tela." },
        ],

        testimonials: [
          {
            name: "David Caldwell",
            role: "Inversionista Privado · Palm Beach",
            quote: "Los pantalones de golf high-twist de Félix son los únicos que uso en el campo. Rotación completa de swing sin un solo tirón. Transicionan a la cena sin cambiarme — el pliegue sigue afilado a las 8 PM.",
            location: "Palm Beach",
            garment: "Pantalones de Golf High-Twist",
          },
          {
            name: "Jonathan Prescott",
            role: "Abogado Corporativo · Short Hills, NJ",
            quote: "Comisioné seis pares de pantalones de estambre en mi primer año con Suarez. Cada par sienta perfectamente — sin tirones en el asiento, sin amontonamiento en la rodilla. Dejé de comprar confección por completo.",
            location: "Nueva Jersey",
            garment: "Pantalones de Vestir en Estambre × 6",
          },
          {
            name: "Michael Torres",
            role: "Director Creativo · Brooklyn",
            quote: "El pantalón de franela gris carbón con doble pinza es el mejor que tengo. Pierna ancha, cintura alta, hermosa caída. Félix entendió la estética que buscaba — sastrería italiana, no uniforme corporativo.",
            location: "Nueva York",
            garment: "Pantalones de Franela con Doble Pinza",
          },
        ],

        faqs: [
          {
            question: "¿Cuál es la ventaja de pantalones a medida sobre la confección?",
            answer: "Los pantalones de confección se cortan de patrones estándar que asumen una relación fija entre tamaño de cintura, forma de cadera, dimensión de muslo y largo de entrepierna. En realidad, estas proporciones varían enormemente entre hombres de medidas de cintura idénticas. Un hombre con cintura de 86 centímetros podría tener muslos atléticos o caderas estrechas, asiento plano o prominente, tiro largo o corto. Las tallas estándar no pueden acomodar estas variaciones — comprometen en todas. Los pantalones a medida se trazan desde cero basados en 14 medidas individuales tomadas mientras usted está de pie y sentado, capturando la forma exacta de su cuerpo inferior en ambas posiciones. El resultado es un pantalón que se asienta en la cintura sin que un cinturón apriete tela sobrante, cae limpiamente sobre el muslo sin tirar, y rompe perfectamente sobre el zapato.",
          },
          {
            question: "¿Debo elegir pantalones con pinzas o frente plano?",
            answer: "La elección depende de su tipo de cuerpo, estilo de guardarropa y las ocasiones para las que se viste. Los pantalones con pinzas — particularmente pinzas simples hacia adelante — proporcionan espacio adicional a través de la cadera y el muslo sin agregar volumen en la cintura. Son más cómodos cuando se está sentado por largos períodos, acomodan ligeras fluctuaciones de peso, y caen con más gracia en telas más pesadas como franela. La pinza se abre cuando se sienta y se cierra cuando se para, actuando como un elemento de diseño funcional. Los pantalones de frente plano ofrecen una silueta más limpia y aerodinámica que se lee como contemporánea y minimalista. Funcionan mejor en complexiones delgadas y en telas de peso más ligero. Para la mayoría de los clientes, recomendamos comenzar con una pinza simple hacia adelante en estambre de peso medio — es el corte más versátil.",
          },
          {
            question: "¿Cuántos pares de pantalones a medida necesito?",
            answer: "Para un profesional que usa ropa sastre cinco días a la semana, recomendamos un mínimo de siete pares en rotación: cinco en lana estambre (dos azul marino, dos gris carbón, uno gris medio), uno en franela para meses fríos, y uno en algodón para fines de semana. Esta rotación asegura que cada par descanse al menos un día completo entre usos, lo cual es esencial para que las fibras de lana recuperen su forma y para que el pliegue se fije naturalmente. Pantalones de lana usados en días consecutivos desarrollan bolsas permanentes en la rodilla y estiramiento en el asiento que el planchado solo no puede corregir. Con rotación y cuidado apropiados — colgando en perchero con pinza, cepillando después de cada uso, y planchando solo cuando sea necesario — cada par durará de cinco a ocho años de uso regular.",
          },
          {
            question: "¿Qué tiro debo elegir para pantalones a medida?",
            answer: "El tiro se refiere a la distancia desde la costura de entrepierna hasta la parte superior de la pretina. Un tiro alto se asienta en o por encima de la cintura natural — aproximadamente al ombligo — y es la elección tradicional que crea la línea de pierna más larga posible. Es el corte más favorecedor para la mayoría de los tipos de cuerpo porque permite que el pantalón caiga desde el punto más estrecho del torso. Un tiro medio se asienta entre la cintura natural y el hueso de la cadera, y es la preferencia contemporánea más común. Funciona bien con sport coats y sastrería relajada. Un tiro bajo se asienta en la cadera y es la opción más casual. Recomendamos que la mayoría de los clientes comiencen con tiro alto o medio-alto para sus pantalones de vestir en estambre y experimenten con tiros más bajos en telas casuales. Durante la consulta, fijamos la pretina a diferentes alturas para que pueda ver y sentir la diferencia antes de decidir.",
          },
          {
            question: "¿Puedo pedir pantalones adicionales sin otra prueba?",
            answer: "Sí, una vez que su patrón de pantalón está establecido y confirmado a través de la primera comisión, lo archivamos permanentemente bajo su nombre. Puede reordenar pantalones en cualquier tela — estambre, franela, algodón, lino o pana — simplemente seleccionando la tela durante una breve consulta o incluso de forma remota. El patrón captura las 14 medidas más sus preferencias de tiro, estilo de pinza, ancho de pierna y caída. Confirmaremos cualquier detalle que pueda cambiar con la nueva tela (un pantalón de lino podría justificar una pierna ligeramente más ancha que un estambre, por ejemplo) pero no se requiere una prueba completa. Si su cuerpo cambia con el tiempo, actualizamos el patrón durante una breve prueba de verificación y archivamos la versión revisada.",
          },
        ],

        tags: ["pantalones a medida", "pantalones personalizados NJ", "pantalones de lana estambre", "pantalones de franela", "pantalones de golf a medida", "sastre pantalones Nueva Jersey"],
        metaTitle: "Pantalones a Medida — Pantalones Personalizados | Suarez e Hijos",
        metaDescription: "Pantalones a medida trazados individualmente desde 14 medidas. Estambre, franela y algodón de los mejores molinos del mundo. Suarez e Hijos — Nueva Jersey y Nueva York.",
      },
    },
  },
  {
    id: 5,
    title: "Bespoke Shirts",
    slug: "shirts",
    garmentValue: "Shirts & Accessories",
    heroImage: "/images/hero-fine-dining.jpg",
    heroAlt: "Bespoke dress shirt in Sea Island cotton by Suarez e Hijos, custom shirt tailor New Jersey",
    excerpt: "The garment that touches your skin for twelve hours a day, frames your face at the collar, and shows at every cuff and neckline. A collar that gaps, a sleeve that\u2019s too long, a body that bunches at the waist \u2014 these failures are invisible to you and obvious to everyone else. Felix drafts each shirt from 12 measurements, including neck circumference at three points, because the difference between a collar that sits flush and one that gaps is three millimeters.",

    constructionContent: `## The Bespoke Shirt: Three Millimeters Between Right and Wrong

Most men have never worn a shirt that actually fits. They've worn shirts that approximate their size — a neck that's close enough, a sleeve that's roughly right, a body cut for a shape their torso doesn't have. The collar gaps when they look down. The cuffs disappear inside the jacket sleeve or extend a half-inch too far. The shirttail pulls out by noon because the body was cut for someone two inches shorter.

A bespoke shirt eliminates every one of these compromises. Felix takes 12 upper-body measurements, including neck circumference at three points — base, midpoint, and collar height — because the shape of a neck is not a circle, and a single measurement cannot capture it. The collar interlining is matched to the collar style: a heavier fusible for a spread collar that must hold its points, a lighter one for a button-down that should roll naturally. The collar stand height is calibrated to your neck length and the lapel width of your jackets. These are three-millimeter decisions that separate a shirt you tolerate from one you never think about — because it disappears beneath your jacket exactly as it should.

### The Individual Pattern

We take 12 upper-body measurements specific to shirt construction, including neck circumference at three points (base, midpoint, and collar height), shoulder point-to-point, chest at the fullest point, waist, hip, arm length from shoulder point to wrist, bicep circumference, and wrist size. We also note your collar bone prominence and neck slope — details that determine whether a collar sits flush or gaps at the front or back.

### Collar Construction

The collar is the most visible element of a shirt when worn with a jacket. We offer over fifteen collar styles, from the classic spread to the cutaway, button-down, tab, and pin collar. Each collar is cut with a specific interlining weight matched to the collar style — a spread collar receives a medium-weight fusible for clean points, while a button-down receives a lighter interlining for a softer, more natural roll. The collar stand height is adjusted based on your neck length and the lapel width of your jackets.

### Single-Needle Construction

Every Suarez e Hijos shirt is assembled using single-needle stitching at the side seams — a technique where each seam is sewn one side at a time, then felled flat, producing a narrow, clean interior seam with no exposed raw edges. This is slower and more costly than the double-needle construction used in most ready-to-wear shirts, but it produces a smoother interior that sits closer to the body and lasts significantly longer.

### Hand-Finished Details

Buttonholes are machine-cut but hand-bartacked for reinforcement. Mother-of-pearl buttons are cross-stitched by hand. The gusset at the side seam junction is a small triangular reinforcement that prevents tearing at the stress point where the front, back, and side panels converge. These details are invisible when the shirt is worn but determine how long it lasts.`,

    stylesContent: `## Shirt Styles

### The Dress Shirt
White or light blue in Sea Island cotton or fine broadcloth. Spread collar, French cuffs or barrel cuffs, front placket with no pocket. The standard for business and formal wear — the shirt that disappears beneath a suit and frames the tie cleanly.

### The Business Shirt
Point collar or moderate spread in end-on-end, fine stripe, or subtle check. Barrel cuffs, single breast pocket optional. Slightly more relaxed than the dress shirt — the daily workhorse for offices that don't demand a tie.

### The Casual Shirt
Button-down collar in Oxford cloth, linen, or chambray. Relaxed fit through the body, barrel cuffs with a single-button closure. For weekends, travel, and sport coat pairings. We cut these with a slightly longer tail to stay tucked during movement.

### The Evening Shirt
Marcella (piqué) or plain white voile. Wing collar or turndown collar. Concealed placket with stud holes. French cuffs. The shirt designed specifically for the dinner jacket — starched bib front, clean lines, no distractions.

### The Linen Shirt
Italian linen in white, sky, or natural. Relaxed collar, mother-of-pearl buttons, slightly wider body. For warm climates, vacation, and Mediterranean-inspired tailoring. We pre-wash the linen to establish its final dimensions before cutting.`,

    fabricTable: [
      { mill: "Alumo", weight: "120/2 Sea Island Cotton", character: "The rarest cotton on earth — silky hand, natural luster, extraordinary durability. Grown in the Caribbean, woven in Switzerland." },
      { mill: "Thomas Mason", weight: "140/2 Broadcloth", character: "English broadcloth with a crisp hand and subtle sheen. The classic dress shirt fabric — smooth, cool, impeccable." },
      { mill: "Canclini", weight: "100/2 Poplin", character: "Italian poplin with a fine rib texture. Lighter than broadcloth, with excellent drape and breathability." },
      { mill: "Albini", weight: "Oxford Cloth", character: "Italian basket-weave Oxford with a soft, textured hand. The definitive casual shirt fabric." },
      { mill: "Baird McNutt", weight: "Irish Linen", character: "Pure Irish linen with a cool, dry hand. Softens with every wash. The ultimate warm-weather shirting." },
    ],

    occasions: [
      "Business & Boardroom — White or pale blue broadcloth with spread collar and French cuffs. The shirt that frames a tie and disappears beneath a suit.",
      "Casual Friday & Weekends — Oxford cloth button-down in white, blue, or pink. The versatile shirt that works with or without a jacket.",
      "Black Tie & Evening — Marcella bib-front with wing collar and stud holes. Designed for the dinner jacket and nothing else.",
      "Summer & Travel — Linen in white or natural. Breathable, cool, and increasingly soft with each wearing and washing.",
      "Creative & Relaxed Offices — Fine stripe or subtle check in Canclini poplin. Professional without formality.",
    ],

    processSteps: [
      { week: "Week 1", title: "Measurement & Style Consultation", description: "We take 12 upper-body measurements and discuss collar style, cuff preference, placket details, and monogram options. You select fabrics from our shirting books — Sea Island cotton, broadcloth, poplin, Oxford, and linen. We pin sample collars to demonstrate how different styles frame your face and pair with your jacket lapels." },
      { week: "Week 3", title: "First Shirt Fitting", description: "The first shirt arrives completed. You try it on with and without a jacket. We evaluate collar fit, shoulder seam placement, chest and waist dimensions, sleeve length, and cuff closure. Notes are taken for pattern refinement." },
      { week: "Week 4", title: "Pattern Confirmation & Delivery", description: "If adjustments were needed, the revised shirt is delivered. Once the fit is confirmed, the pattern is finalized and archived. Future shirts can be ordered in any cloth — from Sea Island cotton to linen — without another fitting." },
    ],

    testimonials: [
      {
        name: "Jonathan Prescott",
        role: "Corporate Attorney · Short Hills, NJ",
        quote: "I rotate twelve Suarez shirts — all white broadcloth, all identical. The collar sits perfectly inside my suit collar. No gaps, no ride-up. I reorder four per year from my archived pattern without a fitting.",
        location: "New Jersey",
        garment: "White Broadcloth Dress Shirts × 12",
      },
      {
        name: "Alexander Chen",
        role: "Surgeon · Short Hills, NJ",
        quote: "The Sea Island cotton is extraordinary — it has a natural sheen that no other cotton matches. After thirty washes, it still feels like new. Worth every cent compared to designer shirts at half the lifespan.",
        location: "New Jersey",
        garment: "Sea Island Cotton Dress Shirts",
      },
      {
        name: "David Caldwell",
        role: "Private Investor · Palm Beach",
        quote: "Felix made me a set of linen shirts for Palm Beach. Perfect collar roll, relaxed body, and they get softer every season. I've never found ready-to-wear linen that fits this well through the shoulder.",
        location: "Palm Beach",
        garment: "Italian Linen Casual Shirts",
      },
    ],

    faqs: [
      {
        question: "What makes Sea Island cotton different from regular cotton?",
        answer: "Sea Island cotton is the rarest and finest cotton in the world, grown exclusively in the Caribbean on a small number of certified plantations. Its fibers are significantly longer than those of standard cotton — typically 35 to 70 millimeters compared to 25 to 30 millimeters for conventional cotton. These extra-long staple fibers can be spun into exceptionally fine, strong yarns that produce a fabric with a natural silk-like luster, extraordinary softness, and remarkable durability. Sea Island cotton accounts for less than one-tenth of one percent of global cotton production, which explains its rarity and premium. At Suarez e Hijos, we source our Sea Island cotton shirting from Alumo in Switzerland, who weave it at a 120/2 thread count. The resulting fabric feels cool against the skin, drapes beautifully under a jacket, and actually improves in softness with washing — unlike synthetic-blended fabrics that pill and degrade over time.",
      },
      {
        question: "How many bespoke shirts should I own?",
        answer: "For a professional who wears dress shirts five days a week, we recommend a minimum of twelve shirts in rotation: eight to ten in white or pale blue broadcloth for business, one or two in subtle patterns for variety, and one or two in casual fabrics like Oxford cloth or linen for weekends. This rotation ensures each shirt is worn no more than once per week, with adequate rest between wearings for the cotton fibers to recover. A well-made shirt in quality fabric will last approximately two to three years of weekly wear — roughly 100 to 150 wearings and washings. With twelve shirts in rotation, each shirt is worn approximately four times per month, extending the lifespan to four to five years. We archive your shirt pattern after the first fitting, so reordering is as simple as selecting a new fabric. Many of our long-term clients place a standing order of four new shirts per year, which maintains a fresh rotation as older shirts reach the end of their service life.",
      },
      {
        question: "Which collar style should I choose?",
        answer: "The right collar style depends on three factors: your face shape, your neck length, and the lapel width of your jackets. A spread collar — with points angled outward at approximately 90 degrees — is the most versatile and flattering for most face shapes. It accommodates both a standard tie knot and a wider Windsor, and its horizontal emphasis balances long or narrow faces. A cutaway collar spreads even wider and is the most fashion-forward option, working best with wide lapels and larger tie knots. A point collar — with points angled downward — elongates a round face and pairs well with narrow lapels and slim tie knots. A button-down collar is the casual standard, best suited for Oxford cloth and sport coat pairings. For men with shorter necks, we raise the collar stand height to create the illusion of length. For longer necks, a lower collar stand prevents the collar from appearing to swallow the tie knot. We demonstrate these variations with sample collars during the consultation.",
      },
      {
        question: "Should I choose French cuffs or barrel cuffs?",
        answer: "French cuffs — folded back and secured with cufflinks — are the dressier option, traditionally paired with suits and ties. They add a subtle formality to the wrist and provide an opportunity for personal expression through cufflink selection. French cuffs work best in dress fabrics like broadcloth and poplin, and they are essential for evening shirts worn with a dinner jacket. Barrel cuffs — secured with one or two buttons — are more versatile and practical. They work in both formal and casual contexts, they require no accessories, and they are more comfortable for men who work at desks or type frequently. For most clients, we recommend barrel cuffs on business shirts and French cuffs on a smaller number of dress shirts reserved for important meetings, formal events, and evening wear. A common approach is to commission ten barrel-cuff shirts and two French-cuff shirts as a starting rotation, adding more of either style based on how your wardrobe evolves.",
      },
      {
        question: "How do I care for bespoke shirts to maximize their lifespan?",
        answer: "Proper care dramatically extends the lifespan of a bespoke shirt. After each wearing, unbutton the shirt completely, turn it inside out, and place it in the laundry — do not leave it balled up or draped over a chair. Wash in cool or warm water with a gentle detergent, never hot water, which breaks down cotton fibers and shrinks the fabric. Avoid bleach on white shirts — it weakens fibers and yellows the fabric over time. Instead, use an oxygen-based whitener for stain removal. Tumble dry on low heat and remove promptly to minimize wrinkling, or hang dry for maximum longevity. Iron while slightly damp using a hot iron with steam — cotton responds best to moisture and heat. Store folded or on hangers in a cool, dry closet. For collar stiffness maintenance, alternate between laundering and dry cleaning every fifth wearing. If you use a professional laundry service, request hand-pressing rather than machine-pressing, and ask them not to starch heavily — excessive starch creates a stiff hand that cracks cotton fibers at fold points and significantly reduces lifespan.",
      },
    ],

    tags: ["bespoke shirts", "custom dress shirt NJ", "Sea Island cotton shirt", "made to measure shirts", "bespoke shirt tailor New Jersey", "French cuff shirt bespoke", "Thomas Mason shirt"],
    metaTitle: "Bespoke Shirts in New Jersey & New York — Custom Dress Shirts | Suarez e Hijos",
    metaDescription: "Bespoke dress shirts in Sea Island cotton, Thomas Mason broadcloth, and Italian linen. Cut from your unique pattern. Suarez e Hijos — New Jersey & New York.",

    translations: {
      es: {
        title: "Camisas a Medida",
        excerpt: "La prenda que toca su piel doce horas al d\u00EDa, enmarca su rostro en el cuello y se muestra en cada pu\u00F1o y escote. Un cuello que se separa, una manga demasiado larga, un cuerpo que se amontona en la cintura \u2014 estos fallos son invisibles para usted y obvios para todos los dem\u00E1s. Felix traza cada camisa desde 12 medidas, incluyendo circunferencia del cuello en tres puntos, porque la diferencia entre un cuello que se asienta al ras y uno que se separa son tres mil\u00EDmetros.",

        constructionContent: `## La Camisa a Medida: Tres Mil\u00EDmetros Entre Lo Correcto y Lo Incorrecto

La mayor\u00EDa de los hombres nunca han usado una camisa que realmente les quede. Han usado camisas que se aproximan a su talla \u2014 un cuello que m\u00E1s o menos funciona, una manga que m\u00E1s o menos est\u00E1 bien, un cuerpo cortado para una forma que su torso no tiene. El cuello se separa cuando miran hacia abajo. Los pu\u00F1os desaparecen dentro de la manga de la chaqueta o se extienden medio cent\u00EDmetro de m\u00E1s. El fald\u00F3n se sale para el mediod\u00EDa porque el cuerpo fue cortado para alguien cinco cent\u00EDmetros m\u00E1s bajo.

Una camisa a medida elimina cada uno de estos compromisos. Felix toma 12 medidas de la parte superior del cuerpo, incluyendo circunferencia del cuello en tres puntos \u2014 base, punto medio y altura de cuello \u2014 porque la forma de un cuello no es un c\u00EDrculo, y una sola medida no puede capturarlo. La entretela del cuello se iguala al estilo de cuello: una fusi\u00F3n m\u00E1s pesada para un spread que debe mantener sus puntas, una m\u00E1s ligera para un button-down que debe rodar naturalmente. La altura del cuello se calibra a la longitud de su cuello y el ancho de solapa de sus chaquetas. Estas son decisiones de tres mil\u00EDmetros que separan una camisa que tolera de una en la que nunca piensa \u2014 porque desaparece bajo su chaqueta exactamente como debe.

### El Patr\u00F3n Individual

Tomamos 12 medidas de la parte superior del cuerpo específicas para la construcción de camisas, incluyendo circunferencia del cuello en tres puntos, punto a punto del hombro, pecho, cintura, cadera, largo de brazo, circunferencia del bícep y tamaño de muñeca.

### Construcción del Cuello

El cuello es el elemento más visible de una camisa cuando se usa con chaqueta. Ofrecemos más de quince estilos de cuello, desde el spread clásico hasta el cutaway, button-down, tab y pin collar. Cada cuello se corta con un peso de entretela específico.

### Construcción de Aguja Simple

Cada camisa de Suarez e Hijos se ensambla usando costura de aguja simple en las costuras laterales — una técnica donde cada costura se cose un lado a la vez, luego se aplana, produciendo una costura interior estrecha y limpia.

### Detalles Terminados a Mano

Los ojales se cortan a máquina pero se refuerzan a mano. Los botones de nácar se cosen en cruz a mano. El refuerzo en la unión de costuras laterales previene el desgarro en el punto de tensión.`,

        stylesContent: `## Estilos de Camisas

### La Camisa de Vestir
Blanca o celeste en algodón Sea Island o broadcloth fino. Cuello spread, puños franceses o de barril, tapeta frontal sin bolsillo.

### La Camisa de Negocios
Cuello de punta o spread moderado en end-on-end, raya fina o cuadro sutil. Puños de barril, bolsillo de pecho opcional.

### La Camisa Casual
Cuello button-down en tela Oxford, lino o chambray. Ajuste relajado por el cuerpo, puños de barril.

### La Camisa de Noche
Marcella (piqué) o voile blanco liso. Cuello de paloma o cuello vuelto. Tapeta oculta con ojales para studs. Puños franceses.

### La Camisa de Lino
Lino italiano en blanco, celeste o natural. Cuello relajado, botones de nácar, cuerpo ligeramente más ancho.`,

        fabricTable: [
          { mill: "Alumo", weight: "120/2 Algodón Sea Island", character: "El algodón más raro del mundo — tacto sedoso, lustre natural, durabilidad extraordinaria. Cultivado en el Caribe, tejido en Suiza." },
          { mill: "Thomas Mason", weight: "140/2 Broadcloth", character: "Broadcloth inglés con tacto crujiente y brillo sutil. La tela clásica de camisa de vestir." },
          { mill: "Canclini", weight: "100/2 Popelina", character: "Popelina italiana con textura de costilla fina. Más ligera que el broadcloth, con excelente caída." },
          { mill: "Albini", weight: "Tela Oxford", character: "Oxford italiano de tejido canasta con tacto suave y texturado. La tela definitiva de camisa casual." },
          { mill: "Baird McNutt", weight: "Lino Irlandés", character: "Lino puro irlandés con tacto fresco y seco. Se suaviza con cada lavado." },
        ],

        occasions: [
          "Negocios y Sala de Juntas — Broadcloth blanco o celeste pálido con cuello spread y puños franceses.",
          "Casual Friday y Fines de Semana — Oxford button-down en blanco, azul o rosa. La camisa versátil que funciona con o sin chaqueta.",
          "Etiqueta y Noche — Pechera marcella con cuello de paloma y ojales para studs. Diseñada para el dinner jacket.",
          "Verano y Viajes — Lino en blanco o natural. Transpirable, fresca, e incrementalmente suave con cada uso y lavado.",
          "Oficinas Creativas y Relajadas — Raya fina o cuadro sutil en popelina Canclini. Profesional sin formalidad.",
        ],

        processSteps: [
          { week: "Semana 1", title: "Medición y Consulta de Estilo", description: "Tomamos 12 medidas y discutimos estilo de cuello, preferencia de puño, detalles de tapeta y opciones de monograma. Usted selecciona telas de nuestros libros de camisería." },
          { week: "Semana 3", title: "Primera Prueba de Camisa", description: "La primera camisa llega completada. Se la prueba con y sin chaqueta. Evaluamos ajuste de cuello, posición de costura de hombro, dimensiones y largo de manga." },
          { week: "Semana 4", title: "Confirmación de Patrón y Entrega", description: "Si se necesitaron ajustes, la camisa revisada se entrega. Una vez confirmado el ajuste, el patrón se finaliza y archiva. Futuras camisas se piden en cualquier tela sin otra prueba." },
        ],

        testimonials: [
          {
            name: "Jonathan Prescott",
            role: "Abogado Corporativo · Short Hills, NJ",
            quote: "Roto doce camisas Suarez — todas broadcloth blanco, todas idénticas. El cuello se asienta perfectamente dentro del cuello de mi traje. Sin separaciones, sin subirse. Reordeno cuatro por año de mi patrón archivado sin prueba.",
            location: "Nueva Jersey",
            garment: "Camisas de Vestir Broadcloth Blanco × 12",
          },
          {
            name: "Alexander Chen",
            role: "Cirujano · Short Hills, NJ",
            quote: "El algodón Sea Island es extraordinario — tiene un lustre natural que ningún otro algodón iguala. Después de treinta lavados, aún se siente como nuevo. Vale cada centavo comparado con camisas de diseñador de la mitad de vida útil.",
            location: "Nueva Jersey",
            garment: "Camisas de Vestir en Algodón Sea Island",
          },
          {
            name: "David Caldwell",
            role: "Inversionista Privado · Palm Beach",
            quote: "Félix me hizo un set de camisas de lino para Palm Beach. Rollo de cuello perfecto, cuerpo relajado, y se ponen más suaves cada temporada. Nunca encontré lino de confección que siente tan bien en el hombro.",
            location: "Palm Beach",
            garment: "Camisas Casuales de Lino Italiano",
          },
        ],

        faqs: [
          {
            question: "¿Qué hace al algodón Sea Island diferente del algodón regular?",
            answer: "El algodón Sea Island es el más raro y fino del mundo, cultivado exclusivamente en el Caribe en un pequeño número de plantaciones certificadas. Sus fibras son significativamente más largas que las del algodón estándar — típicamente 35 a 70 milímetros comparado con 25 a 30 milímetros para el algodón convencional. Estas fibras de extra-largo estapel pueden hilarse en hilos excepcionalmente finos y fuertes que producen una tela con un lustre natural sedoso, suavidad extraordinaria y durabilidad notable. El algodón Sea Island representa menos de una décima del uno por ciento de la producción global de algodón, lo que explica su rareza y precio premium. En Suarez e Hijos, obtenemos nuestra camisería de Sea Island de Alumo en Suiza, quien la teje a 120/2 hilos. La tela resultante se siente fresca contra la piel, cae hermosamente bajo una chaqueta, y realmente mejora en suavidad con el lavado.",
          },
          {
            question: "¿Cuántas camisas a medida debo tener?",
            answer: "Para un profesional que usa camisas de vestir cinco días a la semana, recomendamos un mínimo de doce camisas en rotación: ocho a diez en broadcloth blanco o celeste pálido para negocios, una o dos en patrones sutiles para variedad, y una o dos en telas casuales como Oxford o lino para fines de semana. Esta rotación asegura que cada camisa se use no más de una vez por semana, con descanso adecuado entre usos para que las fibras de algodón se recuperen. Una camisa bien hecha en tela de calidad durará aproximadamente dos a tres años de uso semanal — aproximadamente 100 a 150 usos y lavados. Con doce camisas en rotación, cada una se usa aproximadamente cuatro veces al mes, extendiendo la vida útil a cuatro o cinco años. Archivamos su patrón de camisa después de la primera prueba, así que reordenar es tan simple como seleccionar una nueva tela.",
          },
          {
            question: "¿Qué estilo de cuello debo elegir?",
            answer: "El estilo de cuello correcto depende de tres factores: la forma de su rostro, el largo de su cuello y el ancho de solapa de sus chaquetas. Un cuello spread — con puntas anguladas hacia afuera a aproximadamente 90 grados — es el más versátil y favorecedor para la mayoría de las formas de rostro. Acomoda tanto un nudo de corbata estándar como un Windsor más ancho, y su énfasis horizontal equilibra rostros largos o estrechos. Un cuello cutaway se abre aún más y es la opción más vanguardista, funcionando mejor con solapas anchas y nudos de corbata más grandes. Un cuello de punta — con puntas anguladas hacia abajo — alarga un rostro redondo y combina bien con solapas estrechas. Un cuello button-down es el estándar casual, mejor para tela Oxford y combinaciones con sport coat. Demostramos estas variaciones con cuellos de muestra durante la consulta.",
          },
          {
            question: "¿Debo elegir puños franceses o puños de barril?",
            answer: "Los puños franceses — doblados hacia atrás y asegurados con gemelos — son la opción más elegante, tradicionalmente combinados con trajes y corbatas. Agregan una formalidad sutil a la muñeca y proporcionan una oportunidad para expresión personal a través de la selección de gemelos. Los puños franceses funcionan mejor en telas de vestir como broadcloth y popelina, y son esenciales para camisas de noche con dinner jacket. Los puños de barril — asegurados con uno o dos botones — son más versátiles y prácticos. Funcionan en contextos formales y casuales, no requieren accesorios, y son más cómodos para hombres que trabajan en escritorios. Para la mayoría de los clientes, recomendamos puños de barril en camisas de negocios y puños franceses en un número menor de camisas de vestir reservadas para reuniones importantes y eventos formales.",
          },
          {
            question: "¿Cómo cuido las camisas a medida para maximizar su vida útil?",
            answer: "El cuidado apropiado extiende dramáticamente la vida de una camisa a medida. Después de cada uso, desabroche la camisa completamente, voltéela al revés y colóquela en la lavandería. Lave en agua fría o tibia con detergente suave, nunca agua caliente, que rompe las fibras de algodón y encoge la tela. Evite el blanqueador en camisas blancas — debilita fibras y amarillea la tela con el tiempo. Use un blanqueador a base de oxígeno para manchas. Seque en secadora a baja temperatura o cuelgue para máxima longevidad. Planche mientras está ligeramente húmeda usando plancha caliente con vapor. Guarde doblada o en percheros en un closet fresco y seco. Si usa servicio de lavandería profesional, solicite planchado a mano y pida que no almidonen excesivamente — el almidón excesivo crea rigidez que quiebra las fibras de algodón en los puntos de doblez.",
          },
        ],

        tags: ["camisas a medida", "camisa de vestir personalizada NJ", "camisa algodón Sea Island", "camisas semi medida", "sastre camisas Nueva Jersey", "camisa puños franceses", "camisa Thomas Mason"],
        metaTitle: "Camisas a Medida — Camisas de Vestir Personalizadas | Suarez e Hijos",
        metaDescription: "Camisas de vestir a medida en algodón Sea Island, broadcloth Thomas Mason y lino italiano. Cortadas desde su patrón único. Suarez e Hijos — Nueva Jersey y Nueva York.",
      },
    },
  },
  {
    id: 6,
    title: "Casual Tailoring",
    slug: "casual-tailoring",
    garmentValue: "Sport Coat & Trousers",
    heroImage: "/images/hero-fine-dining.jpg",
    heroAlt: "Bespoke sport coat in cashmere by Suarez e Hijos, casual tailoring New Jersey",
    excerpt: "The jacket you reach for when a suit says too much and shirtsleeves say too little. Spalla Camicia shoulders with zero padding. Deconstructed chest that drapes like a cardigan and photographs like a blazer. Cashmere, tweed, hopsack, linen \u2014 each built on the same 28-measurement pattern used for your suits, then engineered to feel like you forgot you were wearing it.",

    constructionContent: `## Casual Tailoring: The Hardest Thing to Get Right

A suit is forgiving. Its structure carries the cloth. Its formality sets the expectation. A sport coat has none of these advantages. It must look intentional without looking formal. It must have enough structure to hold its shape on a hanger and enough softness to feel like nothing on your shoulders. It must transition from a morning client meeting to an evening restaurant without changing — or revealing that it was built for either one.

This is why casual tailoring is, quietly, the most demanding work we do. The margin between a sport coat that looks effortless and one that looks like an orphaned suit jacket is construction, not fabric. Felix builds each sport coat along a spectrum: from full-canvas structure for heavier tweeds and flannels to fully deconstructed — no canvas, no padding, no lining — for cashmere and lightweight hopsack. Most clients land in the middle: a soft shoulder with just enough canvas to hold the lapel roll, and nothing else. The Spalla Camicia shoulder — that gathered, unpadded sleeve head borrowed from Neapolitan tailoring — is our most requested treatment. It follows the body's natural contour instead of imposing an artificial shape. The result is a jacket that looks like you've been wearing it for years, even on the first day.

### Deconstructed and Semi-Constructed Options

Unlike a full suit jacket, a sport coat can be built along a spectrum of construction. At one end, the full-canvas sport coat uses the same floating chest piece as our suits, providing structure and shape retention for heavier cloths like tweed and flannel. At the other end, the fully deconstructed jacket — no canvas, no padding, no lining — produces an ultra-soft garment that feels like a cardigan but photographs like a blazer. Most clients land somewhere in the middle: a half-canvas or quarter-canvas construction with a soft shoulder that balances structure with comfort.

### The Spalla Camicia Shoulder

The defining feature of Italian casual tailoring is the Spalla Camicia — the shirt shoulder. Instead of a structured, padded shoulder with a clean sleeve head, the sleeve is set into a narrower armhole with excess fabric gathered at the seam, creating a soft ripple at the shoulder point. This construction eliminates all padding and roping, producing a natural, unstructured shoulder that follows the body's contour. The Spalla Camicia is our most requested shoulder treatment for sport coats and casual blazers.

### Patch Pockets and Soft Details

Casual tailoring calls for details that signal relaxation: patch pockets instead of welt pockets, three-roll-two button stance (three buttons with the lapel rolled over the top button so only two are visible), and a soft, unstructured chest that drapes rather than projects. We hand-attach patch pockets with a slight curve at the bottom corners — a detail borrowed from Neapolitan tailoring that prevents the pocket from appearing boxy.

### The 28-Measurement System

We use the same 28 posture measurements for sport coats as for suits. The difference is in how we interpret the measurements: a sport coat is typically cut with slightly more room in the chest and a lower buttoning point, allowing the jacket to be worn comfortably over a crewneck sweater or a thicker dress shirt without restricting movement.`,

    stylesContent: `## Sport Coat & Blazer Silhouettes

### The Navy Blazer
The essential sport coat. Single-breasted, two-button, gold or horn buttons, patch pockets. In navy hopsack or flannel, the blazer is the most versatile jacket in any wardrobe — it pairs with grey flannels for the office, chinos for the weekend, and white trousers for summer.

### The Tweed Sport Coat
Herringbone, windowpane, or gun check in Harris Tweed, Donegal, or Yorkshire tweed. The jacket for autumn and winter weekends — substantial enough for outdoor pursuits, refined enough for a country club lunch. We build these with a half-canvas and slightly extended shoulder for a British sensibility.

### The Cashmere Sport Coat
Spalla Camicia shoulder, fully deconstructed, in Loro Piana or Colombo cashmere. The lightest, softest sport coat — designed for fine dining, gallery openings, and evenings where a suit feels excessive but shirtsleeves feel incomplete.

### The Hopsack Blazer
Open-weave hopsack in navy, tobacco, or olive. The ideal warm-weather sport coat — breathable, textured, and naturally wrinkle-resistant. We cut the hopsack blazer with a slightly shorter length and minimal lining for summer comfort.

### The Linen Sport Coat
Unstructured linen in natural, sky, or stone. The vacation jacket — relaxed, breathable, and effortlessly elegant. We pre-wash the linen to establish its final dimensions and embrace the natural crumple that gives linen its character.

### The Double-Breasted Blazer
Six-by-two in navy or dark green flannel. A bolder statement than the single-breasted blazer, with a commanding V-shape that flatters most body types. We cut the double-breasted with a slightly longer length and higher buttoning point for balance.`,

    fabricTable: [
      { mill: "Loro Piana", weight: "280g Cashmere", character: "Pure Italian cashmere with a cloud-like hand. The definitive luxury sport coat fabric." },
      { mill: "W. Bill", weight: "350g Harris Tweed", character: "Hand-woven Scottish tweed with flecks of color. Protected by Act of Parliament — authentic heritage." },
      { mill: "Drapers", weight: "270g Hopsack", character: "Open-weave basketweave in navy, tobacco, and olive. Textured, breathable, naturally wrinkle-resistant." },
      { mill: "Holland & Sherry", weight: "300g Flannel", character: "English flannel with a soft, chalky hand. The autumn and winter sport coat cloth of choice." },
      { mill: "Caccioppoli", weight: "240g Linen", character: "Italian linen with a dry, cool hand. Softens with wear, embraces natural texture." },
    ],

    occasions: [
      "Weekend Brunches & Lunches — The navy hopsack blazer over a crewneck and chinos. Polished without being dressed up.",
      "Gallery Openings & Evenings — Cashmere Spalla Camicia in charcoal or midnight. Soft enough for all-night comfort, refined enough for the front row.",
      "Country Weekends & Outdoors — Tweed sport coat in herringbone or gun check. Substantial enough for a walk, polished enough for the pub afterward.",
      "Summer & Travel — Linen or lightweight hopsack in natural tones. Breathable, packable, and elegantly relaxed.",
      "Smart Casual Offices — Flannel or hopsack blazer over an open-collared shirt and worsted trousers. The alternative to a suit that still commands respect.",
    ],

    processSteps: [
      { week: "Week 1", title: "Consultation & Cloth Selection", description: "We discuss how you want the sport coat to function in your wardrobe: Is it a year-round workhorse or a seasonal piece? Do you prefer structure or softness? We take 28 measurements and walk through cloth books — tweeds, cashmeres, hopsacks, flannels, and linens. You choose your construction level, shoulder style, and details." },
      { week: "Week 4", title: "Basted Fitting", description: "The jacket arrives in structural form. We evaluate the shoulder — particularly important for Spalla Camicia construction, where the gathered sleeve head must be balanced and even. We check chest drape, lapel roll, and jacket length. For unstructured jackets, we confirm the absence of bulk and the natural fall of the cloth." },
      { week: "Week 7", title: "Final Fitting & Delivery", description: "The completed sport coat — your chosen level of construction, hand-finished details, and your cloth selection brought to life. We verify every element: patch pocket placement, button positioning, lapel width, and overall silhouette. Your sport coat pattern is archived and annotated with your construction preferences for future commissions." },
    ],

    testimonials: [
      {
        name: "Michael Torres",
        role: "Creative Director · Brooklyn",
        quote: "The cashmere Spalla Camicia is the best jacket I own. Zero structure, pure drape. Felix built it like a cardigan that photographs like a blazer. I wear it to every opening and every dinner worth attending.",
        location: "New York",
        garment: "Cashmere Spalla Camicia Sport Coat",
      },
      {
        name: "Richard Sterling",
        role: "Managing Partner · Manhattan",
        quote: "My Harris Tweed sport coat gets more compliments than any of my suits. Felix sourced a herringbone from W. Bill that you simply cannot find in stores. The half-canvas gives it just enough structure without killing the character of the tweed.",
        location: "New York",
        garment: "Harris Tweed Herringbone Sport Coat",
      },
      {
        name: "David Caldwell",
        role: "Private Investor · Palm Beach",
        quote: "I commissioned a navy hopsack blazer for Palm Beach — unlined, patch pockets, gold buttons. It breathes like a dress shirt and looks sharp from morning through evening. The pattern is on file for when I want the same in olive.",
        location: "Palm Beach",
        garment: "Navy Hopsack Blazer — Unlined",
      },
    ],

    faqs: [
      {
        question: "What is the difference between a sport coat and a blazer?",
        answer: "In contemporary usage, the distinction has blurred, but traditionally a blazer is a specific type of sport coat: solid-colored (usually navy), with metal buttons (gold or silver), and often featuring patch pockets. A sport coat is the broader category that includes tweeds, checks, herringbones, and other patterned or textured jackets designed to be worn separately from matching trousers. At Suarez e Hijos, we build both on the same bespoke foundation — 28 measurements, an individual paper pattern, and your choice of construction level from fully canvassed to completely unstructured. The blazer tends to be more versatile because its solid color and clean lines pair with everything from flannel trousers to jeans, while a tweed sport coat makes a stronger style statement but works in fewer contexts. For a first sport coat commission, we almost always recommend the navy blazer because it anchors a wardrobe and transitions seamlessly between business and casual settings.",
      },
      {
        question: "What is Spalla Camicia and should I choose it?",
        answer: "Spalla Camicia — literally 'shirt shoulder' in Italian — is a construction technique where the jacket sleeve is set into a narrower armhole with excess fabric gathered at the shoulder seam, creating a soft ripple or pucker at the shoulder point. There is no padding and no roping. The result is a natural, unstructured shoulder that follows the contour of your body rather than imposing an artificial shape. This technique originated in Neapolitan tailoring houses and has become the hallmark of relaxed, sophisticated Italian style. Spalla Camicia is ideal for sport coats and casual blazers, particularly in soft fabrics like cashmere, hopsack, and lightweight flannels. It creates a silhouette that looks effortless and relaxed — the opposite of the structured British shoulder. We recommend it for clients who want their sport coat to feel like a second skin rather than a piece of architecture. It is less appropriate for tweed sport coats or any jacket where you want pronounced shoulder definition.",
      },
      {
        question: "How should a sport coat fit differently from a suit jacket?",
        answer: "A sport coat should fit with slightly more ease than a suit jacket, for two practical reasons. First, a sport coat is often worn over thicker layers — a crewneck sweater, a heavier dress shirt, or a knit polo — that add volume beneath the jacket. Second, a sport coat signals relaxation, and an overly tight fit undermines that message. At Suarez e Hijos, we build sport coats with approximately half an inch of additional room through the chest compared to our suit jackets, and we set the buttoning point slightly lower to accommodate layering. The shoulder width may be unchanged — particularly with Spalla Camicia construction, which naturally accommodates layers — but the armhole is raised to maintain freedom of movement despite the roomier chest. The length is typically the same as a suit jacket or slightly shorter, depending on the fabric and the formality of the garment. We discuss all of these calibrations during the consultation, often fitting a sample jacket over the layers you plan to wear underneath.",
      },
      {
        question: "Which fabric should I choose for my first sport coat?",
        answer: "For a first sport coat, we recommend one of two paths depending on your lifestyle. If you wear tailored clothing primarily for business and evening occasions, start with a navy hopsack from Drapers at 270 grams. Hopsack is a basketweave fabric with an open texture that breathes well in warm weather and resists wrinkles, making it one of the most versatile sport coat fabrics available. Its textured surface distinguishes it from suiting fabric, so it never looks like an orphaned suit jacket. If your lifestyle leans more casual or you spend significant time in cooler climates, start with a tweed sport coat — a herringbone from W. Bill in brown or grey at 350 grams. Tweed is the definitive autumn and winter sport coat fabric, and its pattern and texture make it one of the most characterful garments you can own. After establishing your first sport coat, most clients branch into the other path, building a rotation that covers all seasons and formality levels.",
      },
      {
        question: "Can I wear a sport coat with jeans?",
        answer: "Yes, and this is one of the great advantages of bespoke casual tailoring. A well-cut sport coat in the right fabric — hopsack, cashmere, linen, or unstructured flannel — pairs beautifully with dark jeans, creating a smart-casual look that works for restaurant dinners, gallery visits, weekend socializing, and relaxed business settings. The key is fabric weight and construction: a fully canvassed tweed sport coat over jeans will look forced, but an unstructured cashmere Spalla Camicia or a lightweight hopsack blazer will look natural and intentional. We also calibrate the jacket length for jean pairings — slightly shorter than a traditional sport coat, with a clean hem that doesn't bunch against the jean pocket. For the trouser, we recommend a slim or straight-leg dark wash jean without distressing. The contrast between the refinement of the bespoke jacket and the informality of the denim is what makes the combination work.",
      },
    ],

    tags: ["sport coat bespoke", "casual tailoring NJ", "blazer bespoke", "Spalla Camicia jacket", "tweed sport coat", "unstructured blazer New Jersey", "cashmere sport coat"],
    metaTitle: "Bespoke Sport Coats & Blazers in New Jersey & New York — Casual Tailoring | Suarez e Hijos",
    metaDescription: "Bespoke sport coats, blazers, and unstructured jackets. Spalla Camicia shoulders, cashmere, tweed, and hopsack. Suarez e Hijos — New Jersey & New York.",

    translations: {
      es: {
        title: "Sastrería Casual",
        excerpt: "La chaqueta por la que extiende la mano cuando un traje dice demasiado y las mangas de camisa dicen muy poco. Hombros Spalla Camicia sin un gramo de relleno. Pecho deconstruido que cae como un cardigan y fotograf\u00EDa como un blazer. Cachemira, tweed, hopsack, lino \u2014 cada uno construido sobre el mismo patr\u00F3n de 28 medidas usado para sus trajes, luego dise\u00F1ado para sentirse como si olvid\u00F3 que lo lleva puesto.",

        constructionContent: `## Sastrer\u00EDa Casual: Lo M\u00E1s Dif\u00EDcil de Lograr

Un traje es indulgente. Su estructura sostiene la tela. Su formalidad establece la expectativa. Un sport coat no tiene ninguna de estas ventajas. Debe verse intencional sin verse formal. Debe tener suficiente estructura para mantener su forma en un perchero y suficiente suavidad para no sentirse en sus hombros. Debe transicionar de una reuni\u00F3n con clientes por la ma\u00F1ana a un restaurante por la noche sin cambiar \u2014 o revelar que fue construido para uno de los dos.

Por eso la sastrer\u00EDa casual es, silenciosamente, el trabajo m\u00E1s exigente que hacemos. El margen entre un sport coat que se ve sin esfuerzo y uno que parece una chaqueta de traje hu\u00E9rfana es construcci\u00F3n, no tela. Felix construye cada sport coat a lo largo de un espectro: desde estructura full-canvas para tweeds y franelas pesados hasta completamente deconstruido \u2014 sin entretela, sin relleno, sin forro \u2014 para cachemira y hopsack liviano. La mayor\u00EDa de los clientes aterrizan en el medio: un hombro suave con apenas suficiente entretela para mantener el rollo de la solapa, y nada m\u00E1s. El hombro Spalla Camicia \u2014 esa cabeza de manga recogida y sin relleno tomada de la sastrer\u00EDa napolitana \u2014 es nuestro tratamiento m\u00E1s solicitado. Sigue el contorno natural del cuerpo en vez de imponer una forma artificial. El resultado es una chaqueta que parece que la ha usado durante a\u00F1os, incluso el primer d\u00EDa.

### Opciones Deconstruidas y Semi-Construidas

A diferencia de una chaqueta de traje completo, un sport coat puede construirse a lo largo de un espectro de construcción. En un extremo, el sport coat full-canvas usa la misma entretela flotante que nuestros trajes. En el otro, la chaqueta completamente deconstruida — sin entretela, sin relleno, sin forro — produce una prenda ultra-suave que se siente como un cardigan pero fotografía como un blazer.

### El Hombro Spalla Camicia

La característica definitoria de la sastrería casual italiana es la Spalla Camicia — el hombro camisa. En lugar de un hombro estructurado y acolchado, la manga se coloca en una sisa más estrecha con tela excedente recogida en la costura, creando un suave pliegue en el punto del hombro. Esta construcción elimina todo relleno y cuerda.

### Bolsillos de Parche y Detalles Suaves

La sastrería casual requiere detalles que señalen relajación: bolsillos de parche en lugar de bolsillos de vivo, botonadura three-roll-two, y un pecho suave y desestructurado que cae en lugar de proyectar.

### El Sistema de 28 Medidas

Usamos las mismas 28 medidas posturales para sport coats que para trajes. La diferencia está en cómo interpretamos las medidas: un sport coat se corta típicamente con ligeramente más espacio en el pecho y un punto de botonadura más bajo.`,

        stylesContent: `## Siluetas de Sport Coat y Blazer

### El Blazer Azul Marino
El sport coat esencial. Botonadura simple, dos botones, botones dorados o de hueso, bolsillos de parche. En hopsack o franela azul marino, el blazer es la chaqueta más versátil de cualquier guardarropa.

### El Sport Coat de Tweed
Espiguilla, windowpane o gun check en Harris Tweed, Donegal o tweed de Yorkshire. La chaqueta para fines de semana de otoño e invierno.

### El Sport Coat de Cachemira
Hombro Spalla Camicia, completamente deconstruido, en cachemira Loro Piana o Colombo. El sport coat más ligero y suave.

### El Blazer de Hopsack
Hopsack de tejido abierto en azul marino, tabaco u oliva. El sport coat ideal para clima cálido — transpirable, texturado y naturalmente resistente a las arrugas.

### El Sport Coat de Lino
Lino desestructurado en natural, celeste o piedra. La chaqueta de vacaciones.

### El Blazer Cruzado
Seis por dos en franela azul marino u verde oscuro. Una declaración más audaz que el blazer de botonadura simple.`,

        fabricTable: [
          { mill: "Loro Piana", weight: "280g Cachemira", character: "Cachemira italiana pura con tacto de nube. La tela definitiva de lujo para sport coats." },
          { mill: "W. Bill", weight: "350g Harris Tweed", character: "Tweed escocés tejido a mano con motas de color. Protegido por Acto del Parlamento — herencia auténtica." },
          { mill: "Drapers", weight: "270g Hopsack", character: "Tejido canasta abierto en azul marino, tabaco y oliva. Texturado, transpirable, resistente a arrugas." },
          { mill: "Holland & Sherry", weight: "300g Franela", character: "Franela inglesa con tacto suave y calcáreo. La tela de elección para sport coats de otoño e invierno." },
          { mill: "Caccioppoli", weight: "240g Lino", character: "Lino italiano con tacto seco y fresco. Se suaviza con el uso, abraza la textura natural." },
        ],

        occasions: [
          "Brunchs y Almuerzos de Fin de Semana — El blazer de hopsack azul marino sobre un suéter cuello redondo y chinos. Pulido sin estar vestido de más.",
          "Galerías y Noches — Cachemira Spalla Camicia en gris carbón o medianoche. Suficientemente suave para comodidad toda la noche.",
          "Fines de Semana en el Campo y Exteriores — Sport coat de tweed en espiguilla o gun check. Sustancial para una caminata, pulido para el pub después.",
          "Verano y Viajes — Lino o hopsack liviano en tonos naturales. Transpirable, empacable y elegantemente relajado.",
          "Oficinas Smart Casual — Blazer de franela o hopsack sobre camisa de cuello abierto y pantalones de estambre.",
        ],

        processSteps: [
          { week: "Semana 1", title: "Consulta y Selección de Tela", description: "Discutimos cómo quiere que el sport coat funcione en su guardarropa. Tomamos 28 medidas y recorremos libros de telas — tweeds, cachemiras, hopsacks, franelas y linos. Usted elige su nivel de construcción, estilo de hombro y detalles." },
          { week: "Semana 4", title: "Prueba Hilvanada", description: "La chaqueta llega en forma estructural. Evaluamos el hombro — particularmente importante para la construcción Spalla Camicia. Verificamos caída del pecho, rollo de solapa y largo de chaqueta." },
          { week: "Semana 7", title: "Prueba Final y Entrega", description: "El sport coat completado. Verificamos cada elemento: colocación de bolsillos de parche, posición de botones, ancho de solapa y silueta general. Su patrón de sport coat se archiva con sus preferencias de construcción." },
        ],

        testimonials: [
          {
            name: "Michael Torres",
            role: "Director Creativo · Brooklyn",
            quote: "El Spalla Camicia de cachemira es la mejor chaqueta que tengo. Cero estructura, pura caída. Félix la construyó como un cardigan que fotografía como un blazer. La uso en cada inauguración y cada cena que vale la pena.",
            location: "Nueva York",
            garment: "Sport Coat Cachemira Spalla Camicia",
          },
          {
            name: "Richard Sterling",
            role: "Socio Director · Manhattan",
            quote: "Mi sport coat de Harris Tweed recibe más elogios que cualquiera de mis trajes. Félix encontró una espiguilla de W. Bill que simplemente no se puede encontrar en tiendas.",
            location: "Nueva York",
            garment: "Sport Coat Harris Tweed Espiguilla",
          },
          {
            name: "David Caldwell",
            role: "Inversionista Privado · Palm Beach",
            quote: "Comisioné un blazer de hopsack azul marino para Palm Beach — sin forro, bolsillos de parche, botones dorados. Respira como una camisa de vestir y se ve impecable de mañana a noche.",
            location: "Palm Beach",
            garment: "Blazer Hopsack Azul Marino — Sin Forro",
          },
        ],

        faqs: [
          {
            question: "¿Cuál es la diferencia entre un sport coat y un blazer?",
            answer: "En el uso contemporáneo, la distinción se ha difuminado, pero tradicionalmente un blazer es un tipo específico de sport coat: de color sólido (generalmente azul marino), con botones metálicos (dorados o plateados), y frecuentemente con bolsillos de parche. Un sport coat es la categoría más amplia que incluye tweeds, cuadros, espiguillas y otras chaquetas con patrón o textura diseñadas para usarse separadas de pantalones a juego. En Suarez e Hijos, construimos ambos sobre la misma base a medida — 28 medidas, un patrón de papel individual, y su elección de nivel de construcción desde completamente entrelado hasta completamente desestructurado. El blazer tiende a ser más versátil porque su color sólido y líneas limpias combinan con todo, desde pantalones de franela hasta jeans. Para una primera comisión de sport coat, casi siempre recomendamos el blazer azul marino porque ancla un guardarropa.",
          },
          {
            question: "¿Qué es Spalla Camicia y debo elegirlo?",
            answer: "Spalla Camicia — literalmente 'hombro camisa' en italiano — es una técnica de construcción donde la manga de la chaqueta se coloca en una sisa más estrecha con tela excedente recogida en la costura del hombro, creando un suave pliegue o arruga en el punto del hombro. No hay relleno ni cuerda. El resultado es un hombro natural y desestructurado que sigue el contorno de su cuerpo en lugar de imponer una forma artificial. Esta técnica se originó en las casas de sastrería napolitanas y se ha convertido en el sello de estilo italiano relajado y sofisticado. Spalla Camicia es ideal para sport coats y blazers casuales, particularmente en telas suaves como cachemira, hopsack y franelas livianas. Crea una silueta que se ve sin esfuerzo y relajada. Lo recomendamos para clientes que quieren que su sport coat se sienta como una segunda piel en lugar de una pieza de arquitectura. Es menos apropiado para sport coats de tweed o cualquier chaqueta donde quiera definición pronunciada del hombro.",
          },
          {
            question: "¿Cómo debe quedar un sport coat diferente de una chaqueta de traje?",
            answer: "Un sport coat debe quedar con ligeramente más holgura que una chaqueta de traje, por dos razones prácticas. Primero, un sport coat frecuentemente se usa sobre capas más gruesas — un suéter cuello redondo, una camisa de vestir más pesada, o un polo de punto — que agregan volumen debajo de la chaqueta. Segundo, un sport coat señala relajación, y un ajuste demasiado ceñido socava ese mensaje. En Suarez e Hijos, construimos sport coats con aproximadamente un centímetro de espacio adicional a través del pecho comparado con nuestras chaquetas de traje, y colocamos el punto de botonadura ligeramente más bajo para acomodar capas. El ancho del hombro puede no cambiar — particularmente con construcción Spalla Camicia, que naturalmente acomoda capas — pero la sisa se eleva para mantener libertad de movimiento. Discutimos todas estas calibraciones durante la consulta.",
          },
          {
            question: "¿Qué tela debo elegir para mi primer sport coat?",
            answer: "Para un primer sport coat, recomendamos uno de dos caminos dependiendo de su estilo de vida. Si usa ropa sastre principalmente para negocios y ocasiones de noche, comience con un hopsack azul marino de Drapers a 270 gramos. El hopsack es una tela de tejido canasta con textura abierta que respira bien en clima cálido y resiste las arrugas, haciéndola una de las telas más versátiles disponibles para sport coats. Su superficie texturada la distingue de tela de traje, así que nunca parece una chaqueta de traje huérfana. Si su estilo de vida es más casual o pasa tiempo significativo en climas fríos, comience con un sport coat de tweed — una espiguilla de W. Bill en marrón o gris a 350 gramos. El tweed es la tela definitiva de sport coat para otoño e invierno. Después de establecer su primer sport coat, la mayoría de los clientes exploran el otro camino.",
          },
          {
            question: "¿Puedo usar un sport coat con jeans?",
            answer: "Sí, y esta es una de las grandes ventajas de la sastrería casual a medida. Un sport coat bien cortado en la tela correcta — hopsack, cachemira, lino o franela desestructurada — combina hermosamente con jeans oscuros, creando un look smart-casual que funciona para cenas en restaurantes, visitas a galerías, socialización de fin de semana y entornos de negocios relajados. La clave es el peso de la tela y la construcción: un sport coat de tweed completamente entrelado sobre jeans se verá forzado, pero un Spalla Camicia de cachemira desestructurado o un blazer de hopsack liviano se verán naturales e intencionales. También calibramos el largo de la chaqueta para combinaciones con jeans — ligeramente más corto que un sport coat tradicional. Para el pantalón, recomendamos un jean oscuro recto o slim sin desgaste. El contraste entre el refinamiento de la chaqueta a medida y la informalidad del denim es lo que hace funcionar la combinación.",
          },
        ],

        tags: ["sport coat a medida", "sastrería casual NJ", "blazer a medida", "chaqueta Spalla Camicia", "sport coat tweed", "blazer desestructurado Nueva Jersey", "sport coat cachemira"],
        metaTitle: "Sastrería Casual — Sport Coats y Blazers a Medida | Suarez e Hijos",
        metaDescription: "Sport coats, blazers y chaquetas desestructuradas a medida. Hombros Spalla Camicia, cachemira, tweed y hopsack. Suarez e Hijos — Nueva Jersey y Nueva York.",
      },
    },
  },
];
