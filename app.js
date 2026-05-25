/* ============================================================
   ARCHIVO PRT — WORM FANSITE
   app.js — Funcionalidad global + datos embebidos (sin servidor)
   ============================================================ */

/* ─── DATOS EMBEBIDOS (reemplaza los archivos JSON) ──────── */
window.PRT_DATA = {

    personajes: [
      { "id": "skitter", "nombre": "Taylor Hebert", "alias": "Skitter", "poder": "Control de insectos en un radio amplio; visión a través de ellos", "clasificacion": ["Master", "Thinker"], "equipo": "undersiders", "alineacion": "Villano", "descripcion": "Antigua estudiante del instituto Winslow que desencadenó sus poderes tras meses de acoso escolar. Su capacidad para controlar millones de insectos simultáneamente la convierte en una de las parahumanas más peligrosas de Brockton Bay, a pesar de su apariencia ordinaria. Lidera los Undersiders con una inteligencia táctica devastadora.", "emoji": "🕷", "img": "img/personajes/Taylor.jpeg" },

      { "id": "tattletale", "nombre": "Lisa Wilbourn", "alias": "Tattletale", "poder": "Hipercognición: extrae conclusiones y secretos con mínima información", "clasificacion": ["Thinker"], "equipo": "undersiders", "alineacion": "Villano", "descripcion": "La cerebro de los Undersiders. Su poder le permite deducir información que otras personas no podrían obtener, funcionando casi como una forma de leer la mente. Utiliza ese conocimiento con una frialdad calculadora que la hace tan temida como respetada.", "emoji": "🧠", "img": "img/personajes/Lisa.jpeg" },

      { "id": "grue", "nombre": "Brian Laborn", "alias": "Grue", "poder": "Genera oscuridad que absorbe sonido, luz y neutraliza poderes", "clasificacion": ["Trump", "Master"], "equipo": "undersiders", "alineacion": "Villano", "descripcion": "Líder original de los Undersiders. Su oscuridad no es solo visual: suprime sentidos y debilita poderes dentro de su radio. Motivado principalmente por proteger a su hermana menor, Aisha.", "emoji": "🌑","img": "img/personajes/Grue.jpeg" },

      { "id": "bitch", "nombre": "Rachel Lindt", "alias": "Bitch / Perro", "poder": "Transforma y potencia perros hasta convertirlos en bestias gigantes", "clasificacion": ["Master"], "equipo": "undersiders", "alineacion": "Villano", "descripcion": "Se comunica mejor con animales que con personas. Sus perros transformados son bestias acorazadas del tamaño de caballos. Directa, brutal e incomprendida, su alineación villana es más consecuencia del sistema que de sus intenciones.", "emoji": "🐕","img": "img/personajes/Rachel.jpeg" },

      { "id": "regent", "nombre": "Alec Vasil", "alias": "Regent", "poder": "Control corporal de otras personas hasta tomar posesión completa", "clasificacion": ["Master"], "equipo": "undersiders", "alineacion": "Villano", "descripcion": "Hijo del terrible parahumano Heartbreaker. Su actitud despreocupada esconde una crianza llena de trauma. Puede influir en las funciones motrices de otras personas y eventualmente controlarlas completamente.", "emoji": "🎭","img": "img/personajes/Alec.jpeg" },

      { "id": "imp", "nombre": "Aisha Laborn", "alias": "Imp", "poder": "Se vuelve completamente ignorada por la mente consciente de los demás", "clasificacion": ["Stranger"], "equipo": "undersiders", "alineacion": "Villano", "descripcion": "Hermana menor de Grue. Su poder es peculiar: no es invisibilidad sino que hace que los demás literalmente olviden su presencia en tiempo real. Una de las infiltradoras más peligrosas de la ciudad.", "emoji": "👁","img": "img/personajes/Aisha.jpeg" },


      { "id": "armsmaster", "nombre": "Colin Wallis", "alias": "Armsmaster", "poder": "Tinker de rango máximo especializado en miniaturización de tecnología", "clasificacion": ["Tinker"], "equipo": "protectorate", "alineacion": "Héroe", "descripcion": "Director operativo del Protectorado de Brockton Bay. Su alabarda, Halberd, contiene tecnología capaz de neutralizar poderes, proyectar campos de fuerza y generar descargas electromagnéticas. Ambicioso y riguroso hasta el punto de comprometer su ética.", "emoji": "⚔","img": "img/personajes/Colin.jpeg" },

      { "id": "miss-militia", "nombre": "Hannah", "alias": "Miss Militia", "poder": "Manifiesta y alterna entre cualquier arma de fuego o arma fría", "clasificacion": ["Changer", "Striker"], "equipo": "protectorate", "alineacion": "Héroe", "descripcion": "Veterana del Protectorado con décadas de servicio. Su poder le permite materializar cualquier arma que conozca de forma instantánea. Disciplinada, honorable y una de las figuras más respetadas del equipo.", "emoji": "🔫","img": "img/personajes/MissMilitia.jpeg" },

      { "id": "velocity", "nombre": "Keith", "alias": "Velocity", "poder": "Velocidad y reducción de inercia proporcional", "clasificacion": ["Mover"], "equipo": "protectorate", "alineacion": "Héroe", "descripcion": "Miembro del Protectorado con poderes de velocidad. A mayor velocidad, menor es el daño que sufre en impactos, haciendo que sea extremadamente difícil de detener cuando está en movimiento.", "emoji": "⚡","img": "img/personajes/Velocity.jpeg" },


      { "id": "jack slash", "nombre": " Jacob Black", "alias": "Jack Slash", "poder": "Extiende cortes en el espacio de cualquier arma cortante que tenga, posee una intuicion parahumana mejorada gracias a su fragmento", "clasificacion": ["Blaster/Shaker", "Thinker"], "equipo": "slaughter nine", "alineacion": "Villano", "descripcion": "Lider del grupo de villanos mas infame del mundo, un sadico que disfruta causando sufrimiento", "emoji": "🔪 ","img": "img/personajes/JackSlash.jpeg" },

      { "id": "bonesaw", "nombre": "Riley", "alias": "Bonesaw", "poder": "Tinker especializada en la manipulacion biologica", "clasificacion": ["Tinker"], "equipo": "slaughter nine", "alineacion": "Villano", "descripcion": "Miembro mas joven del Matadero Nueve, reclutada luego de que los nueve masacraran a su familia y activando sus poders, la antigua Riley siendo enterrada bajo la nueva personalida de Bonesaw.", "emoji": "🩸","img": "img/personajes/Bonesaw.jpeg" },

      { "id": "crawler", "nombre": "Ned", "alias": "Crawler", "poder": "Regeneracion y creacion de  adapaciones biologicas a cualquier cosa que le haga daño pero que no lo mate", "clasificacion": ["Brute","Changer"], "equipo": "slaughter nine", "alineacion": "Villano", "descripcion": "Miembro del Matadero Nueve, es un masoquista que constantemente busca a alguien y algo que lo pueda matar.", "emoji": "🪳","img": "img/personajes/Crawler.jpeg" },


      { "id": "aegis", "nombre": "Carlos", "alias": "Aegis", "poder": "Adaptación física en tiempo real; invulnerabilidad prácticamente total", "clasificacion": ["Brute", "Mover"], "equipo": "wards", "alineacion": "Héroe", "descripcion": "Líder de los Wards de Brockton Bay. Su cuerpo adapta sus funciones internas para compensar cualquier daño: si pierde la visión, otros órganos asumen esa función. Prácticamente imposible de incapacitar permanentemente.", "emoji": "🛡","img": "img/personajes/Aegis.jpeg" },

      { "id": "shadow-stalker", "nombre": "Sophia Hess", "alias": "Shadow Stalker", "poder": "Transición entre forma sólida y forma de sombra; proyectiles de sombra", "clasificacion": ["Mover", "Striker"], "equipo": "wards", "alineacion": "Héroe", "descripcion": "Miembro de los Wards con una historia oscura. Fue una de las acosadoras de Taylor Hebert en el instituto. Su mentalidad depredadora contrasta con su rol oficial como heroína.", "emoji": "🌘","img": "img/personajes/Shadowstalker.jpeg" },

      { "id": "clockblocker", "nombre": "Dennis", "alias": "Clockblocker", "poder": "Congela en el tiempo cualquier cosa que toque", "clasificacion": ["Striker"], "equipo": "wards", "alineacion": "Héroe", "descripcion": "Uno de los miembros más veteranos de los Wards. Su humor constante contrasta con la peligrosidad de su poder: puede congelar objetos en el tiempo, haciendo que sean completamente indestructibles durante ese período.", "emoji": "⏱","img": "img/personajes/Clockblocker.jpeg" },


      { "id": "lung", "nombre": "Kenta", "alias": "Lung", "poder": "Escalada de poder: escamas, aliento de fuego, fuerza y resistencia crecientes", "clasificacion": ["Changer", "Brute", "Blaster"], "equipo": "azn-bad-boys", "alineacion": "Villano", "descripcion": "Líder fundador de los Azn Bad Boys. Su poder escala cuanto más tiempo combate: comienza como un humano fuerte y termina como un dragón. Considerado uno de los tres o cuatro parahumanos más peligrosos de la ciudad.", "emoji": "🐉","img": "img/personajes/Lung.jpeg" },

      { "id": "oni-lee", "nombre": "Desconocido", "alias": "Oni Lee", "poder": "Teleportación instantánea dejando copias temporales que explotan", "clasificacion": ["Mover", "Blaster"], "equipo": "azn-bad-boys", "alineacion": "Villano", "descripcion": "Lugarteniente de Lung. Su poder de teleportación incluye dejar duplicados temporales con granadas. Se dice que su mente se fue vaciando con cada teletransportación. Actúa más como un autómata que como una persona.", "emoji": "💣","img": "img/personajes/Onilee.jpeg" },


      { "id": "kaiser", "nombre": "Max Anders", "alias": "Kaiser", "poder": "Genera espinas y columnas de acero desde cualquier superficie", "clasificacion": ["Shaker"], "equipo": "empire-ochenta-y-ocho", "alineacion": "Villano", "descripcion": "Líder del Empire 88. De apariencia respetable en el mundo civil, dirige el mayor grupo criminal supremacista de Brockton Bay. Su poder le permite hacer brotar acero del suelo, paredes y techos.", "emoji": "⚙","img": "img/personajes/Kaiser.jpeg" },

      { "id": "hookwolf", "nombre": "Desconocido", "alias": "Hookwolf", "poder": "Transforma su cuerpo en un remolino de ganchos, cuchillas y metal", "clasificacion": ["Changer", "Brute"], "equipo": "empire-ochenta-y-ocho", "alineacion": "Villano", "descripcion": "Miembro líder del Empire 88. Puede transformar su cuerpo en una masa giratoria de metal afilado. Ideología extremista además de poder destructivo.", "emoji": "🪝","img": "img/personajes/Hookwolf.jpeg"  },


      { "id": "behemoth", "nombre": "Behemoth", "alias": "Behemoth", "poder": "Bestia Endbringer terrestre; dinaquinesis (control de todas las formas de energia,calor,sonido,electricidad,ect); regeneración acelerada", "clasificacion": ["Brute", "Shaker", "Blaster"], "equipo": "endbringers", "alineacion": "Amenaza de Extinción", "descripcion": "Primero de los 3 Endbringers, entidades de destrucción casi incontenibles que atacan ciudades del mundo entero y llamado 'El asesino de heroes'." ,"emoji": "🌋","img": "img/personajes/Behemoth.jpeg" },
    
      { "id": "simurgh", "nombre": "Simurgh", "alias": "Simurgh", "poder": "Bestia Endbringer angelical; precognitiva y postcognitiva;telekinetica de gran nivel;puede copiar creaciones tinker; regeneración acelerada", "clasificacion": ["Brute", "Thinker", "Mover","Trump(Tinker)","Shaker"], "equipo": "endbringers", "alineacion": "Amenaza de Extinción", "descripcion": "El tercero de los tres Endbringers: entidades de destrucción casi incontenibles que atacan ciudades del mundo entero. Todas sus aparicienos provocan temor por las 'Bombas Simurgh' que deja atras .", "emoji": "👼","img": "img/personajes/Simurgh.jpeg"  },
    
      { "id": "leviathan", "nombre": "Leviathan", "alias": "Leviathan", "poder": "Bestia Endbringer acuática; control del agua; regeneración acelerada", "clasificacion": ["Brute", "Shaker", "Mover"], "equipo": "endbringers", "alineacion": "Amenaza de Extinción", "descripcion": "El segundo de los tres Endbringers: entidades de destrucción casi incontenibles que atacan ciudades del mundo entero. Leviathan es el acuático. Su ataque a Brockton Bay marcó un antes y un después en la historia de la ciudad.", "emoji": "🌊","img": "img/personajes/Leviathan.jpeg"  },

      { "id": "doctor mathers", "nombre": "Desconocido", "alias": "Doctor Mathers", "poder": "No tiene poder", "clasificacion": ["Ninguna"], "equipo": "caldero", "alineacion": "Villano", "descripcion": "La lider del grupo secreto mas peligroso del mundo.", "emoji": "🔬","img": "img/personajes/DoctorMathers.jpeg" },

      { "id": "contessa", "nombre": "forturna", "alias": "Contessa", "poder": "Posee la capacidad de saber con exacitud los pasos a seguir para cumplir cualquier objetivo que se proponga mientras sea posible", "clasificacion": ["Thinker"], "equipo": "caldero", "alineacion": "Villano", "descripcion": "El hombre del saco de caldero, principal colaborador de la Doctora Mathers.", "emoji": "🎩","img": "img/personajes/Contessa.jpeg" },

      { "id": "numberman", "nombre": "Kurt Wynn", "alias": "Numberman", "poder": "es bueno con los números en un grado ridículo con numerosas aplicaciones.", "clasificacion": ["Thinker"],"equipo": "caldero", "alineacion": "Villano", "descripcion": "Miembro de caldero y ex miembro del Matedero nueve.", "emoji": "🔢","img": "img/personajes/NumberMan.jpeg" },

      { "id": "coil", "nombre": "Thomas Calvert", "alias": "Coil", "poder": "Divide la realidad en dos líneas temporales; colapsa la que no le conviene", "clasificacion": ["Thinker"], "equipo": "independiente", "alineacion": "Villano", "descripcion": "Villano con poder aparentemente modesto pero devastadoramente efectivo. Al poder ejecutar dos planes en paralelo y descartar el que falla, es prácticamente imposible que sus operaciones salgan mal. Controla a los Undersiders desde las sombras.", "emoji": "🐍","img": "img/personajes/Coil.jpeg"  }
    ],

    equipos: [
      { "id": "undersiders", "nombre": "Undersiders", "descripcion": "Un equipo de villanos que opera en Brockton Bay con estrategia y cohesión inusuales. A pesar de su fama criminal, sus miembros tienen un código de honor implícito y vínculos genuinos entre sí.", "afiliacion": "Independiente", "alineacion": "Villano", "ciudad": "Brockton Bay", "colores": ["#FFD52B", "#000000"], "emoji": "🕷","img":"img/equipos/Undersiders.jpeg", "miembros": ["skitter", "tattletale", "grue", "bitch", "regent", "imp"] },

      { "id": "protectorate", "nombre": "Protectorado", "descripcion": "La organización oficial de héroes parahumanos patrocinada por el gobierno. El Protectorado de Brockton Bay opera desde una plataforma marina como base pública.", "afiliacion": "PRT — Gobierno", "alineacion": "Héroe", "ciudad": "Brockton Bay", "colores": ["#6bddff", "#003366"], "emoji": "🛡","img": "img/equipos/Protectorate.jpeg", "miembros": ["armsmaster", "miss-militia", "velocity"] },

      { "id": "slaughter nine", "nombre": "Slaughter Nine", "descripcion": "Grupo de psicopatas parahumanos que disfrutan llevando el caos y desgracia por donde sea que vayan.", "afiliacion": "Ellos mismos", "alineacion": "Villano", "ciudad": "No tiene - grupo nomada", "colores": ["#6bddff", "#003366"], "emoji": "🛡","img": "img/equipos/SlaughterNine.jpeg", "miembros": ["jack slash", "bonesaw", "crawler"] },

      { "id": "wards", "nombre": "Wards", "descripcion": "El programa juvenil del PRT. Los Wards son parahumanos jóvenes que se entrenan bajo supervisión oficial mientras equilibran su vida civil con el trabajo heroico.", "afiliacion": "PRT — Gobierno", "alineacion": "Héroe", "ciudad": "Brockton Bay", "colores": ["#44aaff", "#002244"], "emoji": "⚔","img": "img/equipos/Wards.jpeg", "miembros": ["aegis", "shadow-stalker", "clockblocker"] },

      { "id": "azn-bad-boys", "nombre": "Azn Bad Boys (ABB)", "descripcion": "Facción criminal de origen asiático liderada por Lung. Controla partes significativas del territorio de Brockton Bay mediante miedo y poder bruto.", "afiliacion": "Independiente", "alineacion": "Villano", "ciudad": "Brockton Bay", "colores": ["#ff4444", "#220000"], "emoji": "🐉","img": "img/equipos/Abb.jpeg", "miembros": ["lung", "oni-lee"] },

      { "id": "empire-ochenta-y-ocho", "nombre": "Empire 88", "descripcion": "La facción supremacista más grande de Brockton Bay, liderada por Kaiser. Opera con una fachada de negocios legítimos mientras controla el crimen organizado.", "afiliacion": "Independiente", "alineacion": "Villano", "ciudad": "Brockton Bay", "colores": ["#888888", "#222222"], "emoji": "⚙","img": "img/equipos/E88.jpeg", "miembros": ["kaiser", "hookwolf"] },

      { "id": "endbringers", "nombre": "Endbringers", "descripcion": "No son un equipo sino entidades: tres seres de destrucción que atacan civilizaciones en ciclos regulares. Cada aparición convoca una tregua entre héroes y villanos.", "afiliacion": "Desconocida", "alineacion": "Amenaza de Extinción", "ciudad": "Global", "colores": ["#222222", "#440000"], "emoji": "🌊","img":"img/equipos/Endbringers.jpeg", "miembros": ["behemoth","leviathan","simurgh"] },

      { "id": "cauldron", "nombre": "Caldero", "descripcion": "Organización secreta que otorga poderes mediante pociones de origen desconocido. Sus motivaciones y escala real permanecen clasificadas incluso para el PRT.", "afiliacion": "Ultra Secreta", "alineacion": "Neutro", "ciudad": "Extradimensional", "colores": ["#9933ff", "#1a0033"], "emoji": "⚗","img":"img/equipos/Cauldron.jpeg", "miembros": ["doctor mathers", "contessa", "numberman"] },

      { "id": "independiente", "nombre": "Independientes", "descripcion": "Parahumanos que operan sin afiliación oficial a ningún equipo. Algunos son solitarios por elección, otros por circunstancias.", "afiliacion": "Ninguna", "alineacion": "Neutro", "ciudad": "Variadas", "colores": ["#888888", "#111111"], "emoji": "👤", "miembros": ["coil"] },
    ],

    clasificaciones: [
       {
        "id": "mover",
        "nombre": "Mover",
        "descripcion": "Parahumanos con capacidades de movimiento, velocidad, teletransportación o movilidad excepcional. El número de clasificación indica la peligrosidad de su velocidad o alcance.",
        "descripcion_completa": "Los Mover son parahumanos cuyas habilidades se centran en la capacidad de desplazarse de maneras que van más allá de los límites humanos convencionales. Esto incluye velocidad sobrehumana, teletransportación, vuelo, escalada en superficies imposibles o cualquier forma de movilidad excepcional. La clasificación numérica refleja qué tan peligrosa es esa movilidad: un Mover 1 puede correr más rápido que un humano normal, mientras que un Mover 10+ puede teletransportarse a través de paredes o desplazarse a velocidades imposibles de rastrear. Sus poderes no se limitan únicamente al movimiento propio; algunos Movers pueden proyectar su movilidad sobre objetos o aliados.",
        "trigger": "Los eventos desencadenantes de los Mover suelen involucrar situaciones donde escapar o alcanzar algo es crítico pero imposible. Ser perseguido sin escapatoria, estar atrapado física o emocionalmente, presenciar como alguien a quien amas se aleja para siempre. La sensación de impotencia ante la distancia — ya sea física, emocional o temporal — es el hilo conductor.",
        "subclasificaciones": [
            {
                "nombre": "Mover de velocidad",
                "descripcion": "Incremento de velocidad de movimiento puro, desde correr el doble que un humano hasta velocidades supersónicas."
            },
            {
                "nombre": "Mover de teletransportación",
                "descripcion": "Capacidad de desplazarse instantáneamente a otro punto del espacio, con o sin línea de visión."
            },
            {
                "nombre": "Mover de vuelo",
                "descripcion": "Capacidad de desplazarse en tres dimensiones, superando la gravedad de forma total o parcial."
            },
            {
                "nombre": "Mover de fase",
                "descripcion": "Movimiento a través de sólidos, paredes u obstáculos. Frecuentemente categorizado también como Breaker."
            }
        ],
        "contrarrestar": [
            "Espuma de contención del PRT para bloquear el movimiento físico.",
            "Trampas de área o lazos en zonas de escape previstas.",
            "Equipos de respuesta múltiple para cubrir todos los vectores de escape.",
            "Tecnología Tinker de rastreo de trayectorias y predicción de movimiento.",
            "Neutralizadores de campo o barreras energéticas para Movers de teletransportación."
        ],
        "ejemplos": [
            "Velocity",
            "Oni Lee",
            "Shadow Stalker"
        ],
        "color": "#44ccff",
        "emoji": "💨",
        "imagen": "img/clasificaciones/Mover.jpeg"
    },
    {
        "id": "shaker",
        "nombre": "Shaker",
        "descripcion": "Parahumanos que afectan grandes áreas de forma masiva. Sus poderes alteran el entorno, causando daño o efectos en zonas amplias sin limitarse a un solo objetivo.",
        "descripcion_completa": "Los Shaker son parahumanos cuyas habilidades generan efectos en área significativos, capaces de alterar el campo de batalla de forma masiva. No se trata solo de daño: los Shakers pueden crear zonas de congelación, campos gravitacionales, tormentas de energía, terremotos localizados o cualquier fenómeno que afecte simultáneamente a múltiples objetivos y al entorno físico. Lo que define a un Shaker no es el tipo de efecto, sino su escala: donde un Blaster golpea un objetivo, un Shaker remonta el territorio completo. La clasificación numérica mide el radio de influencia y la potencia del efecto de área.",
        "trigger": "Los triggers de Shaker generalmente involucran sentirse abrumado por fuerzas externas masivas o incontrolables. Un desastre natural, una catástrofe colectiva, ver cómo el mundo entero parece actuar en tu contra. La sensación de que el entorno mismo es tu enemigo, que no hay refugio seguro.",
        "subclasificaciones": [
            {
                "nombre": "Shaker de entorno físico",
                "descripcion": "Altera el terreno directamente: grietas, derrumbes, inundaciones, lluvias de proyectiles."
            },
            {
                "nombre": "Shaker de campo de energía",
                "descripcion": "Genera zonas de energía (calor, frío, electricidad, radiación) que afectan todo lo que entre en ellas."
            },
            {
                "nombre": "Shaker de gravedad/espacio",
                "descripcion": "Altera las propiedades físicas de una zona: gravedad, presión, densidad del aire."
            }
        ],
        "contrarrestar": [
            "Evacuación inmediata del área de efecto; no combatir en su terreno.",
            "Ataques a distancia máxima antes de que el campo se establezca.",
            "Movers veloces para entrar y salir del área de efecto antes de sufrir daño.",
            "Blindaje Tinker resistente al tipo de energía que genera el Shaker.",
            "Identificar y explotar el tiempo de recarga o mantenimiento del poder."
        ],
        "ejemplos": [
            "Kaiser",
            "Clockblocker",
            "Leviathan"
        ],
        "color": "#ff9944",
        "emoji": "🌐",
        "imagen": "img/clasificaciones/Shaker.jpeg"
    },
    {
        "id": "brute",
        "nombre": "Brute",
        "descripcion": "Resistencia, fuerza física o durabilidad sobrehumana. Los Brutes son difíciles de detener mediante fuerza convencional y requieren estrategias específicas.",
        "descripcion_completa": "Los Brute son parahumanos que han desarrollado capacidades físicas que superan con creces los límites humanos en términos de fuerza, resistencia al daño o durabilidad estructural. Pueden absorber impactos que destruirían un edificio, levantar objetos de toneladas o regenerarse de heridas mortales en cuestión de segundos. La clasificación Brute es una de las más comunes entre los Endbringers y parahumanos de primera línea. No todos los Brutes son iguales: algunos priorizan la fuerza bruta, otros la resistencia absoluta, y algunos poseen regeneración activa que los hace casi imposibles de neutralizar de forma permanente.",
        "trigger": "Los triggers Brute están ligados invariablemente al daño físico extremo o a situaciones de amenaza corporal inminente. Palizas prolongadas, accidentes devastadores, torturas. El cuerpo aprende que el mundo físico puede destruirlo y responde haciéndose indestructible. A menudo el trigger ocurre en el límite entre la vida y la muerte.",
        "subclasificaciones": [
            {
                "nombre": "Brute de fuerza",
                "descripcion": "Capacidad de ejercer fuerza física excepcional. El daño que pueden infligir escala con su rating."
            },
            {
                "nombre": "Brute de durabilidad",
                "descripcion": "Resistencia al daño físico, energético o químico. Piel, huesos y tejidos reforzados a nivel sobrehumano."
            },
            {
                "nombre": "Brute regenerativo",
                "descripcion": "Curación acelerada de heridas, desde recuperación rápida hasta regeneración casi completa de tejido."
            }
        ],
        "contrarrestar": [
            "Apuntar a vulnerabilidades específicas: todos los Brutes tienen alguna (ataques internos, energía específica).",
            "Agotar sus recursos mediante ataques sostenidos en lugar de impactos únicos.",
            "Tecnología Tinker diseñada para penetrar resistencias específicas.",
            "Inmovilización química o biológica en lugar de daño físico directo.",
            "Explotar el entorno: caídas desde gran altura, aplastamiento estructural, privación de oxígeno."
        ],
        "ejemplos": [
            "Leviathan",
            "Lung",
            "Aegis",
            "Bonesaw (parcial)"
        ],
        "color": "#ff4444",
        "emoji": "💪",
        "imagen": "img/clasificaciones/Brute.jpeg"
    },
    {
        "id": "breaker",
        "nombre": "Breaker",
        "descripcion": "Parahumanos que pueden alterar sus propias reglas físicas. Sus poderes modifican cómo interactúan con el mundo físico, como volverse intangibles o entrar en estados alterados.",
        "descripcion_completa": "Los Breaker son uno de los tipos más singulares de parahumanos: en lugar de agregar capacidades al cuerpo humano convencional, sus poderes reescriben temporalmente las reglas físicas que aplican a sí mismos. Pueden volverse intangibles, convertirse en energía pura, entrar en estados donde las leyes de la física no aplican de manera normal. Cuando un Breaker activa su poder, esencialmente se 'rompe' del mundo físico convencional para operar bajo un conjunto diferente de reglas. Esto los hace extraordinariamente difíciles de combatir mediante métodos convencionales, ya que las respuestas táctiles normales simplemente no funcionan en su estado alterado.",
        "trigger": "Los triggers Breaker suelen estar vinculados a crisis de identidad profundas, momentos donde la percepción del yo colapsa. Presenciar algo que rompe la comprensión de la realidad, ser confrontado con una verdad sobre uno mismo que destruye la imagen personal, o experimentar una disonancia cognitiva tan severa que la mente literalmente necesita 'salir' de la realidad para procesar.",
        "subclasificaciones": [
            {
                "nombre": "Breaker de intangibilidad",
                "descripcion": "El parahumano puede atravesar materia sólida o volverse inmune al daño físico convencional."
            },
            {
                "nombre": "Breaker de estado energético",
                "descripcion": "Transformación parcial o total en una forma de energía: luz, oscuridad, electricidad."
            },
            {
                "nombre": "Breaker de espacio-tiempo local",
                "descripcion": "El parahumano altera las propiedades físicas de su espacio inmediato: tiempo local, gravedad personal, inercia."
            }
        ],
        "contrarrestar": [
            "Esperar a que el estado Breaker expire: la mayoría tienen una duración limitada.",
            "Identificar si el estado tiene limitaciones de movimiento o percepción reducida.",
            "Ciertos campos energéticos Tinker pueden interrumpir estados Breaker.",
            "Algunos Breakers son vulnerables durante la transición hacia o desde su estado.",
            "Aislar al Breaker para que el estado se agote sin causar daño."
        ],
        "ejemplos": [
            "Grue (estado de oscuridad)",
            "Sundancer",
            "Ballistic"
        ],
        "color": "#aa66ff",
        "emoji": "🔮",
        "imagen": "img/clasificaciones/Breaker.jpeg"
    },
    {
        "id": "master",
        "nombre": "Master",
        "descripcion": "Control, creación o manipulación de agentes externos. Los Masters pueden dominar mentes, crear criaturas o manipular a otros seres. Son clasificados como amenaza psicológica máxima.",
        "descripcion_completa": "Los Master son considerados por el PRT como una de las clasificaciones de mayor prioridad de respuesta, no por su poder físico directo, sino por el multiplicador de fuerza que representan. Un Master no pelea solo: pelea con una red de agentes bajo su control. Estos agentes pueden ser criaturas creadas por el Master, humanos o parahumanos bajo control mental, o entidades de naturaleza incierta. La escala de peligrosidad de un Master depende directamente de cuántos agentes puede controlar simultáneamente y qué tan poderosos son esos agentes. Skitter, con su control sobre millones de artrópodos, es un ejemplo de cómo incluso criaturas pequeñas se vuelven devastadoras a escala masiva.",
        "trigger": "Los triggers Master emergen casi siempre de situaciones de aislamiento extremo, traición o pérdida de agencia social. Ser abandonado, traicionado por seres queridos, sentir que nadie responde a tus necesidades. La mente aprende que los otros son incontrolables e impredecibles, y responde dando al parahumano el control que nunca tuvo. El shard interpreta la soledad como una necesidad de agentes externos.",
        "subclasificaciones": [
            {
                "nombre": "Master de control mental",
                "descripcion": "Control directo sobre la mente de humanos o animales, desde sugestión sutil hasta dominio absoluto."
            },
            {
                "nombre": "Master de minions",
                "descripcion": "Creación o invocación de criaturas o entidades que actúan bajo las órdenes del parahumano."
            },
            {
                "nombre": "Master de swarm",
                "descripcion": "Control sobre grandes cantidades de criaturas pequeñas que actúan como una mente colmena."
            },
            {
                "nombre": "Master de manipulación emocional",
                "descripcion": "Influencia sobre los estados emocionales o motivaciones de otros sin control directo."
            }
        ],
        "contrarrestar": [
            "Protocolo Master/Stranger: aislamiento inmediato de cualquier parahumano sospechoso.",
            "Mantener distancia de los minions en lugar de combatirlos directamente.",
            "Apuntar al Master, no a sus agentes controlados.",
            "Equipos de dos para verificación mutua constante ante posible control mental.",
            "Dispositivos Tinker de detección de influencia parahuman sobre la cognición."
        ],
        "ejemplos": [
            "Skitter",
            "Bitch",
            "Regent",
            "Heartbreaker",
            "Nilbog"
        ],
        "color": "#FFD52B",
        "emoji": "🕸",
        "imagen": "img/clasificaciones/Master.jpeg"
    },
    {
        "id": "tinker",
        "nombre": "Tinker",
        "descripcion": "Ingeniería y tecnología avanzada más allá de la ciencia convencional. Los Tinkers construyen dispositivos imposibles. Su especialidad varía: médica, armamentística, informática.",
        "descripcion_completa": "Los Tinker son posiblemente los parahumanos más peligrosos a largo plazo. Su poder no radica en una habilidad activa directa, sino en la capacidad de comprender y construir tecnología que la humanidad tardará décadas o siglos en alcanzar de forma convencional. Cada Tinker tiene una especialidad derivada de su shard: Armsmaster trabaja con armas y miniaturización, Bonesaw con biología y cirugía, Dragon con IA y sistemas de combate. La limitación es que su tecnología suele ser dependiente del Tinker mismo para su mantenimiento, y rara vez puede ser replicada o comprendida por ingenieros convencionales.",
        "trigger": "Los triggers Tinker emergen de situaciones donde la comprensión o el conocimiento podrían haber cambiado el resultado pero no estaban disponibles. Impotencia intelectual, ver cómo algo falla por falta del conocimiento correcto, no poder resolver un problema crítico a tiempo. El shard responde con acceso a conocimiento técnico más allá de lo humano.",
        "subclasificaciones": [
            {
                "nombre": "Tinker de armamento",
                "descripcion": "Especialización en armas, munición, sistemas de combate y tecnología ofensiva."
            },
            {
                "nombre": "Tinker biomédico",
                "descripcion": "Biotecnología, modificación corporal, medicina avanzada y cirugía. Incluye modificación de parahumanos."
            },
            {
                "nombre": "Tinker de sistemas",
                "descripcion": "IA, redes, comunicaciones, automatización y tecnología de control."
            },
            {
                "nombre": "Tinker de materiales",
                "descripcion": "Creación de materiales con propiedades imposibles: aleaciones ultraresistentes, metamateriales, estructuras cuánticas."
            }
        ],
        "contrarrestar": [
            "Destruir o confiscar el equipamiento del Tinker; sin herramientas, son parahumanos ordinarios.",
            "Cortar el suministro de materiales necesarios para la construcción.",
            "Interferir con el tiempo necesario para construir: los Tinkers necesitan tiempo de preparación.",
            "Tecnología Tinker contra tecnología Tinker: la mejor respuesta suele ser otro Tinker.",
            "Capturar en lugar de neutralizar: su conocimiento es valioso para el PRT o los Protectores."
        ],
        "ejemplos": [
            "Armsmaster",
            "Dragon",
            "Bonesaw",
            "Leet",
            "Über"
        ],
        "color": "#44ffaa",
        "emoji": "⚙",
        "imagen": "img/clasificaciones/Tinker.jpeg"
    },
    {
        "id": "blaster",
        "nombre": "Blaster",
        "descripcion": "Ataques a distancia, proyectiles de energía, rayos u otras formas de daño ranged. El número indica alcance y potencia destructiva.",
        "descripcion_completa": "Los Blaster son parahumanos especializados en infligir daño a distancia mediante proyectiles, rayos, ondas u otras formas de ataque ranged. La diferencia con un Shaker es que el Blaster apunta a objetivos específicos en lugar de afectar un área general. El tipo de proyectil varía enormemente: energía cinética pura, calor, electricidad, manipulación de materia, proyecciones de fuerza. La clasificación numérica refleja la combinación de alcance efectivo y potencia destructiva del ataque. Un Blaster 1 puede dañar objetivos a distancia media con proyectiles de fuerza equivalente a un arma de fuego; un Blaster 8+ puede destruir estructuras desde kilómetros de distancia.",
        "trigger": "Los triggers Blaster suelen emerger de situaciones donde algo amenazante se acercaba y no había forma de detenerlo o alejarlo. El impulso de querer alcanzar algo que está lejos para destruirlo antes de que llegue, la necesidad de crear distancia entre uno mismo y el peligro. También pueden surgir de situaciones de confrontación directa donde la distancia significaba supervivencia.",
        "subclasificaciones": [
            {
                "nombre": "Blaster de energía",
                "descripcion": "Proyecta formas de energía pura: calor, luz, electricidad, fuerza cinética."
            },
            {
                "nombre": "Blaster de materia",
                "descripcion": "Lanza, acelera o genera proyectiles físicos con propiedades especiales."
            },
            {
                "nombre": "Blaster de área expandible",
                "descripcion": "Proyectiles que generan un efecto secundario en el impacto: explosión, congelación, campo de fuerza."
            }
        ],
        "contrarrestar": [
            "Usar cobertura: la mayoría de ataques Blaster requieren línea de visión.",
            "Cerrar distancia rápidamente con Movers para neutralizar la ventaja de alcance.",
            "Reflectores o absorbentes de energía Tinker para ciertos tipos de ataques.",
            "Atacar la fuente de energía o concentración del Blaster.",
            "Distracciones y humo para interrumpir la puntería."
        ],
        "ejemplos": [
            "Lung (avanzado)",
            "Oni Lee",
            "Panacea (limitado)",
            "Vista"
        ],
        "color": "#ff6633",
        "emoji": "🔥",
        "imagen": "img/clasificaciones/blaster.jpeg"
    },
    {
        "id": "thinker",
        "nombre": "Thinker",
        "descripcion": "Capacidades cognitivas mejoradas, predicción, análisis de información o percepción sobrehumana. Los Thinkers son tácticamente los más peligrosos por sus ventajas estratégicas.",
        "descripcion_completa": "Los Thinker son considerados por muchos analistas del PRT como la clasificación más tácticamente peligrosa. No por su capacidad de causar daño directo, sino porque anulan la incertidumbre que es la principal ventaja del PRT. Un Thinker puede predecir movimientos de combate, leer emociones y mentiras, percibir a distancia, procesar información a velocidades sobrehumanas o anticipar el futuro. La clasificación Thinker es la más heterogénea: engloba desde la superinferencia deductiva hasta la precognición genuina. Tattletale con su Thinker 6/7 puede deducir verdades profundas de mínimas pistas; Dinah con su precognición puede calcular probabilidades del futuro.",
        "trigger": "Los triggers Thinker emergen de situaciones de sobrecarga de información o confusión total sobre la realidad. No entender qué está pasando en un momento crítico, ser engañado de forma devastadora, necesitar desesperadamente información que no existe. La mente aprende que conocer es sobrevivir, y el shard responde con capacidades cognitivas ampliadas.",
        "subclasificaciones": [
            {
                "nombre": "Thinker de precognición",
                "descripcion": "Visión parcial o probabilística del futuro cercano o lejano. La más rara y valorada de las subclasificaciones."
            },
            {
                "nombre": "Thinker de análisis",
                "descripcion": "Procesamiento e inferencia de información a velocidad y profundidad sobrehumana."
            },
            {
                "nombre": "Thinker de percepción extendida",
                "descripcion": "Sentidos ampliados en alcance o tipo: ver a través de paredes, sentir parahumanos, percibir mentiras."
            },
            {
                "nombre": "Thinker de combate",
                "descripcion": "Predicción de movimientos en combate, análisis de debilidades, cálculo balístico instantáneo."
            }
        ],
        "contrarrestar": [
            "Imprevisibilidad: actuar de forma irracional o aleatoria para frustrar la predicción.",
            "Sobrecarga de información: demasiados estímulos simultáneos pueden saturar a ciertos Thinkers.",
            "Aislar al Thinker de información: operaciones en silencio de radio, agentes encubiertos.",
            "Los Thinkers suelen ser físicamente frágiles; neutralizar antes de que puedan aplicar sus ventajas.",
            "Confundir con información falsa o engaños elaborados."
        ],
        "ejemplos": [
            "Tattletale",
            "Coil",
            "Skitter",
            "Dinah Alcott",
            "Accord"
        ],
        "color": "#aaddff",
        "emoji": "🧠",
        "imagen": "img/clasificaciones/Thinker.jpeg"
    },
    {
        "id": "striker",
        "nombre": "Striker",
        "descripcion": "Efectos especiales en contacto físico o a muy corto alcance. El impacto puede causar efectos más allá del daño físico: corrupción, alteración de propiedades, efectos de estado.",
        "descripcion_completa": "Los Striker son parahumanos cuyas habilidades se manifiestan en el contacto directo o a distancias extremadamente cortas. A diferencia de los Brutes, los Strikers no necesariamente tienen fuerza o resistencia sobrehumana; su peligrosidad radica en el efecto que produce su toque. Ese efecto puede ser de naturaleza muy variada: desintegración de materia, transmisión de estados alterados, conversión de materiales, activación de efectos de área en el punto de contacto. Muchos Strikers combinan esta clasificación con otras, ya que el toque como vector puede potenciar enormemente clasificaciones como Changer o Brute.",
        "trigger": "Los triggers Striker emergen frecuentemente de situaciones de contacto físico no deseado o necesario. Violencia física de corto alcance, situaciones donde tocar o ser tocado representaba peligro o humillación. El shard convierte el contacto mismo en el arma, transformando la vulnerabilidad del espacio personal en una ventaja táctica.",
        "subclasificaciones": [
            {
                "nombre": "Striker de alteración de materia",
                "descripcion": "El toque modifica las propiedades físicas o químicas de objetos y personas."
            },
            {
                "nombre": "Striker de transmisión de estado",
                "descripcion": "El contacto transfiere un efecto específico: parálisis, congelación, desintegración lenta."
            },
            {
                "nombre": "Striker de área de contacto",
                "descripcion": "El impacto genera un efecto de radio pequeño en el punto de contacto, como una mini-explosión."
            }
        ],
        "contrarrestar": [
            "Mantener distancia; los Strikers son inefectivos sin contacto.",
            "Armadura sellada que impida contacto directo con la piel o el cuerpo.",
            "Proyectiles o ataques a distancia para neutralizar antes de entrar en rango.",
            "Algunos efectos Striker tienen duración limitada; esperar su agotamiento.",
            "Materiales específicos pueden ser inmunes al tipo de efecto del Striker."
        ],
        "ejemplos": [
            "Miss Militia (parcial)",
            "Shadow Stalker",
            "Clockblocker (via contacto)"
        ],
        "color": "#ffcc00",
        "emoji": "👊",
        "imagen": "img/clasificaciones/Striker.jpeg"
    },
    {
        "id": "changer",
        "nombre": "Changer",
        "descripcion": "Transformación corporal. Pueden alterar su forma física, tamaño, composición o apariencia. Difíciles de contener por métodos convencionales.",
        "descripcion_completa": "Los Changer son parahumanos que pueden alterar su forma corporal de maneras que van desde cambios superficiales de apariencia hasta transformaciones radicales que modifican completamente su masa, composición o biología. La escala Changer refleja la profundidad y duración del cambio: un Changer 1 puede modificar su apariencia superficialmente durante horas; un Changer 8+ puede convertirse en algo completamente diferente de forma permanente. Muchos Changers combinan esta clasificación con Brute (masa y durabilidad en forma transformada), Mover (nuevas formas de desplazamiento) o Striker (ataques específicos de la forma transformada). La dificultad de contención radica en que las restricciones físicas convencionales raramente aplican a alguien que puede cambiar de forma.",
        "trigger": "Los triggers Changer casi siempre tienen raíces en problemas de imagen corporal, identidad física o situaciones donde el cuerpo fue una limitación o fuente de trauma. El deseo de ser diferente, el rechazo de la forma propia, o la necesidad de que el cuerpo sea capaz de cosas que no puede. El shard responde literalmente: hace que el cuerpo pueda convertirse en cualquier cosa.",
        "subclasificaciones": [
            {
                "nombre": "Changer de apariencia",
                "descripcion": "Cambios en apariencia superficial: rasgos faciales, coloración, voz, detalles físicos."
            },
            {
                "nombre": "Changer de masa",
                "descripcion": "Cambios en tamaño, peso o volumen corporal, desde miniaturización hasta gigantismo."
            },
            {
                "nombre": "Changer biológico",
                "descripcion": "Transformación de la biología: órganos nuevos, extremidades, características de otras especies."
            },
            {
                "nombre": "Changer de composición",
                "descripcion": "Cambio del material del que está compuesto el cuerpo: metal, energía, gas, materia orgánica alternativa."
            }
        ],
        "contrarrestar": [
            "Identificación biométrica múltiple para detectar Changers en infiltración.",
            "Contenedores adaptativos que se ajusten a cambios de forma.",
            "Ciertos Changers son vulnerables en el momento de la transformación.",
            "Marcadores químicos o radiológicos que persisten a través de cambios de forma.",
            "Protocolos de verificación ante cualquier parahumano de apariencia inusual o desconocida."
        ],
        "ejemplos": [
            "Lung",
            "Miss Militia",
            "Hookwolf",
            "Nilbog (criaturas)"
        ],
        "color": "#88ff44",
        "emoji": "🔄",
        "imagen": "img/clasificaciones/Changer.jpeg"
    },
    {
        "id": "trump",
        "nombre": "Trump",
        "descripcion": "Interacción con otros poderes parahumanos. Los Trump pueden copiarlos, bloquearlos, amplificarlos o suprimirlos. Considerados de respuesta prioritaria por el PRT.",
        "nombre_completo": "Trump",
        "descripcion_completa": "Los Trump representan una meta-clasificación de enorme importancia táctica: su poder no actúa sobre el mundo físico directamente, sino sobre los propios poderes de otros parahumanos. Un Trump puede copiar las habilidades de otros parahumanos, suprimir sus poderes completamente, amplificarlos o combinarlos de formas nuevas. Esta clasificación convierte cualquier enfrentamiento entre parahumanos en algo fundamentalmente diferente, ya que el Trump altera las reglas mismas del combate parahuman. El PRT categoriza a los Trump como respuesta prioritaria porque un Trump bien posicionado puede neutralizar ventajas que de otro modo serían insuperables, o por el contrario, puede hacer que amenazas manejables se vuelvan catastróficas.",
        "trigger": "Los triggers Trump suelen emerger de exposición prolongada a parahumanos o a la cultura parahuman. Alguien que ha vivido en un entorno donde los poderes son omnipresentes, que se siente inferior o impotente frente a ellos. La envidia de los poderes ajenos, la sensación de ser ordinario en un mundo extraordinario. El shard responde con la capacidad de interactuar con los poderes mismos.",
        "subclasificaciones": [
            {
                "nombre": "Trump copiador",
                "descripcion": "Puede replicar los poderes de parahumanos cercanos o que ha tocado, temporal o permanentemente."
            },
            {
                "nombre": "Trump supresor",
                "descripcion": "Bloquea o niega el acceso de otros parahumanos a sus poderes en su área de influencia."
            },
            {
                "nombre": "Trump amplificador",
                "descripcion": "Potencia los poderes de otros parahumanos más allá de su límite normal."
            },
            {
                "nombre": "Trump absorber",
                "descripcion": "Adquiere los poderes de otros parahumanos permanentemente, a menudo debilitando o eliminando al original."
            }
        ],
        "contrarrestar": [
            "Evitar el uso de poderes en su presencia si es un supresor.",
            "No acercarse si es un copiador o absorber: mantenerse fuera de su rango.",
            "Para Trumps amplificadores: neutralizar primero al parahumano amplificado, luego al Trump.",
            "Combatir con agentes no-parahumanos o tecnología convencional fuera de su rango.",
            "Identificación temprana es crítica; un Trump desconocido puede cambiar el resultado de una operación."
        ],
        "ejemplos": [
            "Grue (copia parcial)",
            "Labyrinth (amplifica)",
            "Panacea (manipula biología de poderes)"
        ],
        "color": "#ff66aa",
        "emoji": "🃏",
        "imagen": "img/clasificaciones/Trump.jpeg"
    },
    {
        "id": "stranger",
        "nombre": "Stranger",
        "descripcion": "Infiltración, distorsión de percepción o capacidades de pasar desapercibido. Los Strangers manipulan cómo los perciben, evitan detección o alteran la consciencia de los demás.",
        "descripcion_completa": "Los Stranger son quizás los parahumanos más difíciles de catalogar en el sistema PRT, porque su peligrosidad radica precisamente en que no son detectados. Sus poderes manipulan la percepción de otros: pueden volverse literalmente invisibles a los sentidos, hacer que los demás los olviden momentos después de verlos, crear distracciones cognitivas que desvían la atención, o alterar cómo son percibidos hasta el punto de parecer completamente diferentes personas. El protocolo Master/Stranger del PRT existe precisamente por esta amenaza: cualquier persona podría ser un Stranger sin que nadie lo supiera. La respuesta táctica convencional es casi inútil contra alguien a quien no puedes ver o recordar haber visto.",
        "trigger": "Los triggers Stranger emergen de situaciones donde ser visto o notado era peligroso, o donde la invisibilidad social era el único mecanismo de supervivencia. Bullying severo, vivir en entornos donde llamar la atención era peligroso, trauma derivado de ser observado o expuesto. El deseo de desaparecer, de que nadie te vea. El shard concede exactamente eso.",
        "subclasificaciones": [
            {
                "nombre": "Stranger de invisibilidad",
                "descripcion": "Ocultamiento físico activo: invisibilidad a la luz, camuflaje adaptativo, ocultamiento al radar."
            },
            {
                "nombre": "Stranger de manipulación de memoria",
                "descripcion": "Los observadores no recuerdan haber visto al Stranger, o sus memorias son alteradas activamente."
            },
            {
                "nombre": "Stranger de distorsión de percepción",
                "descripcion": "Altera cómo es percibido: puede parecer otra persona, generar distracciones cognitivas o ser ignorado instintivamente."
            },
            {
                "nombre": "Stranger de ilusión",
                "descripcion": "Crea proyecciones o ilusiones que confunden sobre su posición o identidad real."
            }
        ],
        "contrarrestar": [
            "Sistemas de detección mecánica o electrónica que no dependen de la percepción humana.",
            "Protocolo Master/Stranger: verificación continua de identidad de todos los presentes.",
            "Sistemas de registro automático con IA para detectar discontinuidades en la memoria colectiva.",
            "Animales: muchos poderes Stranger no afectan a perros u otros animales.",
            "Interruptores de hombre muerto y sistemas de respaldo que no requieren consciencia activa."
        ],
        "ejemplos": [
            "Imp",
            "Oni Lee (parcial)",
            "Cherish (parcial)",
            "Bonesaw (infiltración)"
        ],
        "color": "#6666ff",
        "emoji": "👁",
        "imagen": "img/clasificaciones/Stranger.jpeg"
    }
]
};

/* ─── INICIALIZACIÓN ─────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbar();
    initBackToTop();
    initCounters();
    initDropdownMobile();
    highlightActiveNav();
});

function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    const minDelay = 600;
    const start = Date.now();
    window.hideLoader = function () {
        const wait = Math.max(0, minDelay - (Date.now() - start));
        setTimeout(() => {
            loader.classList.add('hidden');
            loader.addEventListener('transitionend', () => loader.remove(), { once: true });
        }, wait);
    };
    if (document.readyState === 'complete') window.hideLoader();
    else window.addEventListener('load', window.hideLoader);
}

function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const hamburger = document.getElementById('hamburger');
    const navMenu   = document.getElementById('nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }
}

function initDropdownMobile() {
    document.querySelectorAll('.nav-dropdown').forEach(item => {
        item.querySelector('.nav-link')?.addEventListener('click', (e) => {
            if (window.innerWidth < 768) { e.preventDefault(); item.classList.toggle('open'); }
        });
    });
}

function highlightActiveNav() {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        if (currentPath.endsWith(href) || currentPath.includes(href.replace('../','').replace('.html',''))) {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
}

function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 300), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initCounters() {
    const counters = document.querySelectorAll('[data-target]');
    if (!counters.length) return;
    const animate = (el) => {
        const target = parseInt(el.getAttribute('data-target'));
        const step = target / (1500 / 16);
        let cur = 0;
        const upd = () => { cur = Math.min(cur + step, target); el.textContent = Math.floor(cur); if (cur < target) requestAnimationFrame(upd); };
        requestAnimationFrame(upd);
    };
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
}

/* ─── HELPERS GLOBALES ────────────────────────────────────── */
function getData(key) { return window.PRT_DATA[key] || []; }

function showError(container, type = 'fetch') {
    const msg = type === 'notfound'
        ? 'Registro no encontrado en la base de datos del PRT.'
        : 'Error al acceder a los registros del PRT. Intente nuevamente más tarde.';
    container.innerHTML = `<div class="error-msg fade-in"><div class="error-icon">⚠</div><h3>ACCESO DENEGADO</h3><p>${msg}</p><a href="../index.html" class="btn btn-ghost" style="margin-top:20px">← Volver al inicio</a></div>`;
}

function buildPlaceholderSVG(text, color1 = '#111111', color2 = '#FFD52B') {
    const abbrev = text.length > 6 ? text.slice(0,2).toUpperCase() : text.toUpperCase();
    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="${color1}"/><polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="${color2}" stroke-width="2" opacity="0.4"/><text x="100" y="115" text-anchor="middle" font-family="Orbitron,monospace" font-size="36" font-weight="bold" fill="${color2}">${abbrev}</text></svg>`)}`;
}

window.PRT = { getData, showError, buildPlaceholderSVG };
