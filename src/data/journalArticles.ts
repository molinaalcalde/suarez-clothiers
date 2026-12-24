export interface JournalArticle {
  id: number;
  title: string;
  slug: string;
  category: "style" | "craft" | "cloth" | "lifestyle";
  categoryLabel: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: number;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  faqs: { question: string; answer: string }[];
  translations?: Record<string, ArticleTranslation>;
}

export interface ArticleTranslation {
  title: string;
  excerpt: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  tags: string[];
  categoryLabel: string;
  faqs: { question: string; answer: string }[];
}

const rawArticles: JournalArticle[] = [
  {
    id: 1,
    title: "What Is Full-Canvas Construction \u2014 and Why Does It Matter?",
    slug: "full-canvas-construction-explained",
    category: "craft",
    categoryLabel: "The Craft",
    excerpt: "Full-canvas construction is what separates a bespoke suit from everything else on the rack. Here is why 35 hours of handwork produces a garment that moves with your body, not against it.",
    content: `Full-canvas construction is the structural method behind every serious bespoke suit. Unlike fused (glued) or half-canvas alternatives, a full-canvas garment uses a floating layer of horsehair and wool chest piece that extends the entire length of the jacket front, hand-shaped to the wearer's body over multiple fittings.

## Why does full-canvas matter?

The canvas is the skeleton of the suit. When it floats freely between the outer cloth and the lining, the jacket drapes naturally over the chest and lapels, conforming to your posture over time. A fused jacket, by contrast, is essentially glued together. It cannot adapt, it traps heat, and the adhesive breaks down within a few years, causing bubbling and delamination.

## How Suarez builds a full-canvas jacket

Every Suarez commission follows the same construction sequence:

- **28 posture measurements** are taken in person, noting shoulder pitch, chest prominence, and natural stance
- A **paper pattern** is drafted by hand, unique to your body, archived under your name
- The horsehair canvas is **basted by hand** to the cloth, then shaped with a hot iron to match your chest curvature
- The lapel roll is set by **pad-stitching** \u2014 hundreds of tiny hand stitches that give the lapel its natural curve
- Two in-person fittings refine the structure before final assembly

The result is a jacket that improves with wear. The canvas molds to your body over time, the way a leather shoe breaks in. No fused garment can replicate this.

## Full-canvas vs. half-canvas vs. fused

| Feature | Full-Canvas | Half-Canvas | Fused |
|---|---|---|---|
| Chest piece | Full-length horsehair | Upper chest only | Glued interlining |
| Lifespan | 15-25 years | 8-12 years | 3-5 years |
| Drape | Natural, improves with wear | Moderate | Stiff, degrades |
| Breathability | Excellent | Good | Poor |
| Price range | $3,000+ | $1,200-3,000 | Under $1,200 |

## Is full-canvas worth the investment?

If you wear suits regularly for business, cigars, fine dining, or formal events, full-canvas construction is not a luxury \u2014 it is the minimum standard. The garment lasts three to five times longer than fused alternatives, fits better from the first wearing, and continues to improve over its lifetime.

A bespoke full-canvas suit from Suarez represents approximately 35 hours of handwork, two in-person fittings, and cloth from mills like Loro Piana and Dormeuil. The investment is discussed during your private consultation.`,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrBqbtrYFXkpxXflp6PXN3C3pvqX2D2tosX_Ewaq0H4Ap_JqbfT_g-vNA-_qUDuKXRpez_VLL4ORquMGE2H_6b7p6picWP28K_se1zigySWoW3fRptZIUaT0exCg8I-jfs-rt5PTHEZzfWsnAC36gUxniepS26R-B3iPhI9LnClxYDMsTcHcG8ZeEKiEQj5r700a1YPgi0_HSa7kJvJc06Qt_3emFk5jiX9Z9jKn00Lv288sD_r9c5TgQ4hkbqVxTv4",
    date: "2026-12-20",
    author: "Suarez Clothiers",
    readTime: 6,
    tags: ["bespoke", "construction", "full-canvas", "tailoring"],
    metaTitle: "Full-Canvas Construction Explained | Suarez Clothiers",
    metaDescription: "What is full-canvas construction and why does it matter? Learn how 35 hours of handwork creates a bespoke suit that moves with your body.",
    faqs: [
      { question: "What is full-canvas construction?", answer: "Full-canvas construction uses a floating horsehair and wool chest piece that extends the entire jacket front, hand-shaped to the wearer's body. It allows the suit to drape naturally and improve with wear." },
      { question: "How long does a full-canvas suit last?", answer: "A properly constructed full-canvas suit lasts 15 to 25 years with normal wear. The canvas molds to your body over time, improving fit and drape." },
      { question: "What is the difference between full-canvas and fused?", answer: "Full-canvas uses a floating horsehair interlining shaped by hand. Fused suits use heat-activated adhesive to bond the interlining, which degrades over time and cannot adapt to your body." },
    ],
  },
  {
    id: 2,
    title: "How to Dress for the Cigar Lounge: A Gentleman\u2019s Guide",
    slug: "how-to-dress-for-cigar-lounge",
    category: "style",
    categoryLabel: "Style Guide",
    excerpt: "The cigar lounge demands a specific kind of dressing: relaxed authority. Here is how to choose cloth, construction, and silhouette for the room where first impressions are sealed over a Montecristo.",
    content: `The cigar lounge is not a boardroom and it is not a bar. It occupies a space between formality and ease that demands a very specific approach to dress. The gentleman who gets it right looks like he belongs in the leather wingback \u2014 comfortable, authoritative, unhurried.

## The silhouette: double-breasted flannel

The double-breasted jacket is the natural choice for lounge settings. The overlapping front panels create visual weight and structure that holds its shape while seated \u2014 which is where you will spend most of your time. A 6x2 configuration (six buttons, two to fasten) is the classic choice.

Flannel is the ideal cloth. Its soft hand and matte finish absorb light rather than reflect it, creating depth that reads beautifully in low-light, wood-paneled environments. A Super 150s flannel at 260-280g weight balances drape with substance.

## Cloth considerations for smoke-heavy environments

Cedar rooms and smoking lounges present practical challenges:

- **Weight matters**: Lightweight tropical wools absorb smoke more readily. Choose 260g+ cloths with tighter weaves
- **Color palette**: Charcoal, navy, and earth tones mask residual scent better than lighter colors
- **Chalkstripe or windowpane**: Subtle patterns add visual interest without competing with the room's existing richness

## Construction details that matter

A cigar lounge jacket should be built for seated comfort:

- **Lower gorge line** on the lapel prevents the collar from gapping when you lean back
- **Extended shoulder** provides clean lines even in a relaxed posture
- **Deeper back vents** (or no vents) allow the jacket to drape cleanly over chair arms
- **Softer canvas** in the chest for a more relaxed silhouette without losing structure

## The complete lounge outfit

- **Jacket**: 6x2 double-breasted in charcoal or navy flannel
- **Trousers**: Single-pleat with medium rise, same cloth
- **Shirt**: Spread collar in white or ecru, no tie
- **Shoes**: Dark brown suede loafers or monk straps
- **Accessories**: Pocket square in muted silk, dress watch with leather strap

The cigar lounge rewards restraint. The goal is to look like you dress this well every day \u2014 not like you dressed up for tonight.`,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCRBLSIHMcVX3VVt6bTxAo9LdYgv7-yNHWdWAJHhl1TIsZv6mCL_9RT8qFbhGMl3DJbkZh-9bA-ytwhzUts5KV1ssUbukQNvNT1qznVi_xO4m8QY76yaytBNR1SDTeRiT1SagRM2lCVvOFtvzdiyeRh5ja2Ns4tTg1UMdv3tAQY8Cw7Fr4rRgEdBPKkVmpiKP29z87nrHFPbJfbt3CzhD1cgW_FiKKN8_lOk50nEk2rW_U1W7Dy4isAlO__BwkmIQ",
    date: "2026-12-15",
    author: "Suarez Clothiers",
    readTime: 5,
    tags: ["cigar-lounge", "style-guide", "double-breasted", "flannel"],
    metaTitle: "How to Dress for the Cigar Lounge | Suarez Clothiers",
    metaDescription: "A gentleman's guide to cigar lounge dressing: cloth, silhouette, and construction details for the room where impressions are sealed.",
    faqs: [
      { question: "What should I wear to a cigar lounge?", answer: "A double-breasted flannel suit in charcoal or navy, spread collar shirt without a tie, dark suede loafers, and a muted pocket square. The goal is relaxed authority." },
      { question: "Does cigar smoke damage suits?", answer: "Heavier cloths (260g+) with tighter weaves resist smoke absorption better than lightweight tropical wools. Flannel and worsted in dark colors are ideal for smoking environments." },
    ],
  },
  {
    id: 3,
    title: "Loro Piana vs. Dormeuil: Choosing Your Cloth",
    slug: "loro-piana-vs-dormeuil-choosing-cloth",
    category: "cloth",
    categoryLabel: "Cloth & Mills",
    excerpt: "Two of the world\u2019s most distinguished mills, two very different philosophies. Here is how to choose between Loro Piana\u2019s Italian lustre and Dormeuil\u2019s performance-driven weaves.",
    content: `Choosing cloth is the most personal decision in a bespoke commission. It determines how the suit looks, feels, drapes, and performs across seasons and settings. Two mills dominate the conversation at the highest tier: Loro Piana and Dormeuil.

## Loro Piana: the Italian standard

Founded in 1924 in Quarona, Italy, Loro Piana has built its reputation on raw material excellence. The house controls its own supply chain from fiber to finished cloth, sourcing the finest Merino wool from Australia and cashmere from Mongolia.

**What sets Loro Piana apart:**
- Super 150s worsted at 260g weight: lustrous, buttery hand feel
- Natural drape that moves fluidly with the body
- Rich color saturation, particularly in navy and charcoal
- Ideal for boardroom, fine dining, and lounge settings

Loro Piana cloth is the natural choice for the gentleman who values visual refinement above all. The lustre and softness are unmistakable.

## Dormeuil: engineered performance

Founded in 1842, Dormeuil is a Franco-British house headquartered in Paris with deep roots in English cloth traditions. Where Loro Piana emphasizes sensory luxury, Dormeuil engineers cloth for real-world performance.

**What sets Dormeuil apart:**
- High-twist yarns at 310g weight: crease-resistant, quick-recovering
- Open weave construction that breathes in warm climates
- Exceptional shape retention through travel and long days
- Ideal for golf, travel, and active lifestyles

Dormeuil's high-twist cloths are engineered for the gentleman who needs his suit to perform \u2014 from a morning flight to an afternoon round of golf to an evening dinner.

## Head-to-head comparison

| Attribute | Loro Piana Super 150s | Dormeuil High-Twist |
|---|---|---|
| Weight | 260g (four-season) | 310g (travel-weight) |
| Hand feel | Soft, lustrous | Crisp, structured |
| Crease resistance | Moderate | Excellent |
| Breathability | Good | Very good |
| Best for | Executive, dining, lounge | Golf, travel, active days |
| Drape | Fluid, elegant | Structured, resilient |

## Which should you choose?

The honest answer: it depends on how you live. If your week is boardrooms, restaurant tables, and cigar lounges, Loro Piana's refinement is hard to beat. If you travel frequently, play golf, or simply need a suit that keeps its composure through a 14-hour day, Dormeuil is the smarter choice.

Many Suarez clients commission both \u2014 a Loro Piana suit for evenings and a Dormeuil for the days that demand performance. During your fitting, Suarez brings curated swatch books from both mills so you can touch, compare, and decide in person.`,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrBxFCwHjW0lSSICM-A6LDu9PYqCj5utDN1fH8CpXABvQgjR-wJuTEfdNatAepmBGirCl9I0R-piih2szVEWOfWPpsYDR3svOPFc0gmjccUUMRXehZkmOnmsUf0dxP1cxghaGThjjAB96XPzM_O1IEbNycneXqaJgwKENFwzGkf1Xtc76dexR0GIrOmPFeF8rpqf5aLLZExuyu817J-xiDm6amqteSEcEBKu5hCPIkQNuomCb6GjGJWblWvCpGoI9fo",
    date: "2026-12-10",
    author: "Suarez Clothiers",
    readTime: 7,
    tags: ["cloth", "loro-piana", "dormeuil", "mills", "fabric"],
    metaTitle: "Loro Piana vs Dormeuil: How to Choose Your Cloth | Suarez",
    metaDescription: "Loro Piana vs Dormeuil: two elite mills, two philosophies. Compare weight, drape, performance, and find the right cloth for your bespoke commission.",
    faqs: [
      { question: "Is Loro Piana better than Dormeuil?", answer: "Neither is objectively better. Loro Piana excels in visual lustre and softness for formal settings. Dormeuil excels in crease resistance and performance for travel and active lifestyles." },
      { question: "What weight cloth should I choose for a suit?", answer: "For four-season wear, 260-280g is ideal (Loro Piana range). For travel and active use, 300-320g high-twist cloths (Dormeuil range) offer better crease resistance." },
    ],
  },
  {
    id: 4,
    title: "The Definitive Guide to Black Tie for the Modern Gentleman",
    slug: "black-tie-guide-modern-gentleman",
    category: "style",
    categoryLabel: "Style Guide",
    excerpt: "Black tie is the most codified dress code in menswear. Here is how to navigate it with confidence \u2014 from cloth selection to lapel choice to the details that separate presence from costume.",
    content: `Black tie is not a suggestion. It is a code with specific rules, and the gentleman who understands those rules \u2014 and where to bend them \u2014 commands attention without trying. The difference between a man in a rented tuxedo and one in a bespoke dinner jacket is visible from across the room.

## The dinner jacket: anatomy of evening wear

A proper dinner jacket is not a dark suit. It is a distinct garment with specific construction details:

- **Lapels**: Shawl collar (smooth, continuous curve) or peak lapel (angular, assertive). Notch lapels are strictly for business suits
- **Facing**: Silk satin or grosgrain on the lapels and buttons. This is what catches candlelight and creates the visual distinction from daywear
- **Buttons**: One button, covered in matching silk. Never metal, never multiple
- **Vents**: None. A dinner jacket should drape cleanly without ventilation breaks
- **Pockets**: Jetted (no flaps) with optional besom detail

## Cloth choices for evening

The cloth selection for black tie is narrower than daywear but no less important:

- **Barathea**: The classic choice. A subtly textured wool weave in midnight navy or black that absorbs light beautifully
- **Velvet**: For the gentleman who wants presence. Emerald, oxblood, and midnight are the most distinguished choices. Velvet should be silk-cotton blend for weight and drape
- **Mohair**: Lightweight with a natural lustre. Ideal for warm-weather galas and summer events

## Trousers, shirt, and accessories

- **Trousers**: High-rise with a single silk braid down the outseam. No belt loops \u2014 braces or side adjusters only
- **Shirt**: Marcella (piqué) front, turndown collar or wing collar. French cuffs with silk knots or modest cufflinks
- **Bow tie**: Self-tied, always. Black silk satin or grosgrain to match the lapel facing. Pre-tied bow ties are immediately recognizable
- **Shoes**: Patent leather Oxford or plain-toe pump. Opera pumps for the most formal occasions
- **Pocket square**: White linen or silk, television fold or puff

## Common mistakes to avoid

- Notch lapels on a dinner jacket
- Matching bow tie and pocket square sets
- Black shirts or colored shirts under a dinner jacket
- Belt instead of braces
- Pre-tied bow ties
- Brown or tan shoes

## When to commission bespoke evening wear

If you attend more than two black-tie events per year, a bespoke dinner jacket is worth the investment. Ready-to-wear evening wear is typically the worst-fitting category in menswear \u2014 the proportions are designed for display mannequins, not real bodies.

A bespoke dinner jacket from Suarez is built with the same full-canvas construction as our day suits, with hand-turned grosgrain or satin edges, silk-covered buttons, and a silhouette cut specifically for how you stand and move in formal settings.`,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrC9i_6ZFF8IRpno4CuH_TQim_NsbIDWRNO5_vbcwc_YRQvZqv1ZwB57FzO-awJXN482xqtEyhDOiOfq1qXGxCKF4YviQVkIXuZypsLL-hiskx1sniyfiDyfKR3gjuoYF2ZRZcxvdxFjGU6mbGst-Fh6RDe0v1_guOVjRq0FbJ5oqvufNDQFvsQRZ5HtNNMXx-r5sCeyZY2vW47N98SOtm78fkbU0cpma4b_k0pPkRBjjAYglyb5dFcfYFcYa0jL6g",
    date: "2026-12-05",
    author: "Suarez Clothiers",
    readTime: 8,
    tags: ["black-tie", "evening-wear", "dinner-jacket", "formal"],
    metaTitle: "Black Tie Guide: What to Wear | Suarez Bespoke Clothiers",
    metaDescription: "The definitive black tie guide: dinner jacket anatomy, cloth choices, accessories, and mistakes to avoid. From Suarez Bespoke Clothiers.",
    faqs: [
      { question: "What is the difference between a tuxedo and a dinner jacket?", answer: "They are the same garment. 'Tuxedo' is the American term, 'dinner jacket' is the British. Both refer to evening wear with silk-faced lapels, one-button closure, and no vents." },
      { question: "Should I choose shawl or peak lapels?", answer: "Shawl collar is classic and understated. Peak lapels are more assertive and angular. Both are correct for black tie. Notch lapels are never appropriate for evening wear." },
      { question: "Can I wear a velvet dinner jacket?", answer: "Yes. Velvet dinner jackets in emerald, oxblood, or midnight are distinguished choices for galas and holiday events. Choose silk-cotton blend velvet for proper weight and drape." },
    ],
  },
];

// Spanish translations
const translationsES: Record<string, ArticleTranslation> = {
  "full-canvas-construction-explained": {
    title: "\u00BFQu\u00E9 es la construcci\u00F3n full-canvas y por qu\u00E9 importa?",
    excerpt: "La construcci\u00F3n full-canvas es lo que separa un traje a medida de todo lo dem\u00E1s. As\u00ED es como 35 horas de trabajo manual producen una prenda que se mueve con su cuerpo, no en su contra.",
    content: `La construcci\u00F3n full-canvas es el m\u00E9todo estructural detr\u00E1s de cada traje a medida serio. A diferencia de las alternativas fusionadas (pegadas) o half-canvas, una prenda full-canvas utiliza una capa flotante de crin de caballo y lana que se extiende a lo largo de todo el frente de la chaqueta, moldeada a mano al cuerpo del usuario durante m\u00FAltiples pruebas.

## \u00BFPor qu\u00E9 importa el full-canvas?

La entretela es el esqueleto del traje. Cuando flota libremente entre la tela exterior y el forro, la chaqueta cae naturalmente sobre el pecho y las solapas, adapt\u00E1ndose a su postura con el tiempo. Una chaqueta fusionada, por el contrario, est\u00E1 esencialmente pegada. No puede adaptarse, atrapa el calor, y el adhesivo se degrada en pocos a\u00F1os, causando burbujas y delaminaci\u00F3n.

## C\u00F3mo Suarez construye una chaqueta full-canvas

Cada comisi\u00F3n Suarez sigue la misma secuencia de construcci\u00F3n:

- **28 medidas posturales** tomadas en persona, anotando la inclinaci\u00F3n de hombros, prominencia del pecho y postura natural
- Un **patr\u00F3n en papel** trazado a mano, \u00FAnico para su cuerpo, archivado bajo su nombre
- La entretela de crin se **hilvana a mano** sobre la tela, luego se moldea con plancha caliente para coincidir con la curvatura de su pecho
- El rollo de la solapa se establece mediante **puntadas de relleno**: cientos de peque\u00F1as puntadas a mano que dan a la solapa su curva natural
- Dos pruebas en persona refinan la estructura antes del ensamblaje final

El resultado es una chaqueta que mejora con el uso. La entretela se moldea a su cuerpo con el tiempo, como un zapato de cuero que se adapta. Ninguna prenda fusionada puede replicar esto.

## Full-canvas vs. half-canvas vs. fusionado

| Caracter\u00EDstica | Full-Canvas | Half-Canvas | Fusionado |
|---|---|---|---|
| Pieza de pecho | Crin completa | Solo pecho superior | Entretela pegada |
| Vida \u00FAtil | 15-25 a\u00F1os | 8-12 a\u00F1os | 3-5 a\u00F1os |
| Ca\u00EDda | Natural, mejora con uso | Moderada | R\u00EDgida, se degrada |
| Transpirabilidad | Excelente | Buena | Pobre |

## \u00BFVale la pena la inversi\u00F3n en full-canvas?

Si usted usa trajes regularmente para negocios, puros, cenas o eventos formales, la construcci\u00F3n full-canvas no es un lujo: es el est\u00E1ndar m\u00EDnimo.`,
    metaTitle: "Construcci\u00F3n Full-Canvas Explicada | Suarez Clothiers",
    metaDescription: "\u00BFQu\u00E9 es la construcci\u00F3n full-canvas y por qu\u00E9 importa? Descubra c\u00F3mo 35 horas de trabajo manual crean un traje que se mueve con su cuerpo.",
    tags: ["bespoke", "construcci\u00F3n", "full-canvas", "sastrer\u00EDa"],
    categoryLabel: "El Oficio",
    faqs: [
      { question: "\u00BFQu\u00E9 es la construcci\u00F3n full-canvas?", answer: "La construcci\u00F3n full-canvas utiliza una pieza flotante de crin y lana que se extiende por todo el frente de la chaqueta, moldeada a mano al cuerpo del usuario." },
      { question: "\u00BFCu\u00E1nto dura un traje full-canvas?", answer: "Un traje full-canvas bien construido dura de 15 a 25 a\u00F1os con uso normal. La entretela se moldea a su cuerpo con el tiempo, mejorando el calce." },
    ],
  },
  "how-to-dress-for-cigar-lounge": {
    title: "C\u00F3mo Vestirse para el Sal\u00F3n de Puros: Gu\u00EDa del Caballero",
    excerpt: "El sal\u00F3n de puros exige un tipo espec\u00EDfico de vestimenta: autoridad relajada. As\u00ED se elige tela, construcci\u00F3n y silueta para la sala donde las primeras impresiones se sellan con un Montecristo.",
    content: `El sal\u00F3n de puros no es una sala de juntas ni es un bar. Ocupa un espacio entre la formalidad y la comodidad que exige un enfoque muy espec\u00EDfico de vestimenta.

## La silueta: franela de doble botonadura

La chaqueta de doble botonadura es la elecci\u00F3n natural para el sal\u00F3n. Los paneles frontales superpuestos crean peso visual y estructura que mantiene su forma mientras est\u00E1 sentado. Una configuraci\u00F3n 6x2 es la elecci\u00F3n cl\u00E1sica.

La franela es la tela ideal. Su textura suave y acabado mate absorben la luz en lugar de reflejarla, creando profundidad en ambientes de madera y poca luz.

## Consideraciones de tela para ambientes con humo

- **El peso importa**: Las lanas tropicales ligeras absorben m\u00E1s el humo. Elija telas de 260g+ con tejidos m\u00E1s cerrados
- **Paleta de colores**: Carb\u00F3n, azul marino y tonos tierra disimulan mejor el aroma residual
- **Rayas de tiza o cuadros ventana**: Patrones sutiles a\u00F1aden inter\u00E9s visual sin competir con la riqueza del ambiente

## El conjunto completo de sal\u00F3n

- **Chaqueta**: 6x2 doble botonadura en franela carb\u00F3n o azul marino
- **Pantalones**: Pinza simple con tiro medio, misma tela
- **Camisa**: Cuello abierto en blanco o crudo, sin corbata
- **Zapatos**: Mocasines de gamuza oscura o monk straps
- **Accesorios**: Pa\u00F1uelo de bolsillo en seda tenue, reloj con correa de cuero`,
    metaTitle: "C\u00F3mo Vestirse para el Sal\u00F3n de Puros | Suarez Clothiers",
    metaDescription: "Gu\u00EDa del caballero para vestirse en el sal\u00F3n de puros: tela, silueta y detalles de construcci\u00F3n para la sala donde se sellan las impresiones.",
    tags: ["sal\u00F3n-de-puros", "gu\u00EDa-de-estilo", "doble-botonadura", "franela"],
    categoryLabel: "Gu\u00EDa de Estilo",
    faqs: [
      { question: "\u00BFQu\u00E9 debo usar en un sal\u00F3n de puros?", answer: "Un traje de franela de doble botonadura en carb\u00F3n o azul marino, camisa de cuello abierto sin corbata, mocasines de gamuza oscura y un pa\u00F1uelo de bolsillo tenue." },
    ],
  },
  "loro-piana-vs-dormeuil-choosing-cloth": {
    title: "Loro Piana vs. Dormeuil: C\u00F3mo Elegir Su Tela",
    excerpt: "Dos de las casas textiles m\u00E1s distinguidas del mundo, dos filosof\u00EDas muy diferentes. As\u00ED se elige entre el brillo italiano de Loro Piana y los tejidos de rendimiento de Dormeuil.",
    content: `Elegir la tela es la decisi\u00F3n m\u00E1s personal en una comisi\u00F3n a medida. Determina c\u00F3mo se ve, se siente, cae y rinde el traje a trav\u00E9s de estaciones y escenarios. Dos casas textiles dominan la conversaci\u00F3n al m\u00E1s alto nivel: Loro Piana y Dormeuil.

## Loro Piana: el est\u00E1ndar italiano

Fundada en 1924 en Quarona, Italia, Loro Piana ha construido su reputaci\u00F3n sobre la excelencia en materia prima. La casa controla su propia cadena de suministro desde la fibra hasta la tela terminada.

**Lo que distingue a Loro Piana:**
- Estambre Super 150s a 260g: brillante, tacto sedoso
- Ca\u00EDda natural que fluye con el cuerpo
- Saturaci\u00F3n de color rica, particularmente en azul marino y carb\u00F3n
- Ideal para sala de juntas, cena fina y sal\u00F3n de puros

## Dormeuil: rendimiento ingenieril

Fundada en 1842, Dormeuil es una casa franco-brit\u00E1nica con ra\u00EDces profundas en la tradici\u00F3n textil inglesa.

**Lo que distingue a Dormeuil:**
- Hilos de alta torsi\u00F3n a 310g: resistente a arrugas, recuperaci\u00F3n r\u00E1pida
- Construcci\u00F3n de tejido abierto que respira en climas c\u00E1lidos
- Retenci\u00F3n de forma excepcional durante viajes y d\u00EDas largos
- Ideal para golf, viajes y estilos de vida activos

## \u00BFCu\u00E1l elegir?

La respuesta honesta: depende de c\u00F3mo vive. Si su semana es salas de juntas, restaurantes y sal\u00F3n de puros, el refinamiento de Loro Piana es dif\u00EDcil de superar. Si viaja frecuentemente o juega golf, Dormeuil es la elecci\u00F3n m\u00E1s inteligente.

Muchos clientes de Suarez comisionan ambas: un traje Loro Piana para las noches y un Dormeuil para los d\u00EDas que exigen rendimiento.`,
    metaTitle: "Loro Piana vs Dormeuil: C\u00F3mo Elegir Tela | Suarez",
    metaDescription: "Loro Piana vs Dormeuil: dos casas textiles de elite, dos filosof\u00EDas. Compare peso, ca\u00EDda, rendimiento y encuentre la tela correcta.",
    tags: ["tela", "loro-piana", "dormeuil", "casas-textiles"],
    categoryLabel: "Telas y Casas Textiles",
    faqs: [
      { question: "\u00BFEs Loro Piana mejor que Dormeuil?", answer: "Ninguna es objetivamente mejor. Loro Piana sobresale en brillo visual y suavidad para entornos formales. Dormeuil sobresale en resistencia a arrugas y rendimiento para viajes." },
    ],
  },
  "black-tie-guide-modern-gentleman": {
    title: "La Gu\u00EDa Definitiva de Etiqueta para el Caballero Moderno",
    excerpt: "La etiqueta es el c\u00F3digo de vestimenta m\u00E1s codificado en la moda masculina. As\u00ED se navega con confianza: desde la selecci\u00F3n de tela hasta la elecci\u00F3n de solapa.",
    content: `La etiqueta no es una sugerencia. Es un c\u00F3digo con reglas espec\u00EDficas, y el caballero que entiende esas reglas comanda atenci\u00F3n sin intentarlo.

## La chaqueta de cena: anatom\u00EDa de la ropa de noche

Una chaqueta de cena apropiada no es un traje oscuro. Es una prenda distinta con detalles de construcci\u00F3n espec\u00EDficos:

- **Solapas**: Chal (curva continua y suave) o de pico (angular, asertiva). Las solapas de muesca son estrictamente para trajes de negocios
- **Revestimiento**: Sat\u00E9n de seda o grosgrain en las solapas y botones
- **Botones**: Un bot\u00F3n, forrado en seda a juego. Nunca met\u00E1licos, nunca m\u00FAltiples
- **Aberturas**: Ninguna. Una chaqueta de cena debe caer limpiamente
- **Bolsillos**: De vivo (sin tapas)

## Opciones de tela para la noche

- **Barathea**: La elecci\u00F3n cl\u00E1sica. Un tejido de lana sutilmente texturizado en azul medianoche o negro
- **Terciopelo**: Para el caballero que quiere presencia. Esmeralda, oxblood y medianoche son las opciones m\u00E1s distinguidas
- **Mohair**: Ligero con brillo natural. Ideal para galas de clima c\u00E1lido

## Errores comunes a evitar

- Solapas de muesca en chaqueta de cena
- Conjuntos combinados de corbat\u00EDn y pa\u00F1uelo
- Camisas negras o de color bajo chaqueta de cena
- Cintur\u00F3n en lugar de tirantes
- Corbat\u00EDn pre-atado
- Zapatos marrones o caf\u00E9`,
    metaTitle: "Gu\u00EDa de Etiqueta: Qu\u00E9 Usar | Suarez Clothiers",
    metaDescription: "La gu\u00EDa definitiva de etiqueta: anatom\u00EDa de la chaqueta de cena, opciones de tela, accesorios y errores a evitar.",
    tags: ["etiqueta", "ropa-de-noche", "chaqueta-de-cena", "formal"],
    categoryLabel: "Gu\u00EDa de Estilo",
    faqs: [
      { question: "\u00BFCu\u00E1l es la diferencia entre esmoquin y chaqueta de cena?", answer: "Son la misma prenda. 'Esmoquin' o 'tuxedo' es el t\u00E9rmino americano, 'chaqueta de cena' (dinner jacket) es el brit\u00E1nico." },
      { question: "\u00BFPuedo usar una chaqueta de cena de terciopelo?", answer: "S\u00ED. Las chaquetas de terciopelo en esmeralda, oxblood o medianoche son opciones distinguidas para galas y eventos festivos." },
    ],
  },
};

// Merge translations
export const journalArticles: JournalArticle[] = rawArticles.map((article) => ({
  ...article,
  translations: {
    es: translationsES[article.slug],
  },
}));

export const journalCategories = [
  { value: "all", labelEN: "All", labelES: "Todos" },
  { value: "style", labelEN: "Style Guide", labelES: "Gu\u00EDa de Estilo" },
  { value: "craft", labelEN: "The Craft", labelES: "El Oficio" },
  { value: "cloth", labelEN: "Cloth & Mills", labelES: "Telas y Casas" },
  { value: "lifestyle", labelEN: "Lifestyle", labelES: "Estilo de Vida" },
];
