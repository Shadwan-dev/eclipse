import { Lesson } from '@/types';

/**
 * Contenido de las lecciones.
 *
 * Criterios editoriales:
 * - Lenguaje claro para estudiantes de 7.º grado, sin infantilizar.
 * - Datos contrastados con fuentes de NASA/ESA y con los textos escolares cubanos.
 * - Se distinguen hechos, modelos, hipótesis y creencias culturales.
 * - Las cifras usan espacio fino para miles y coma decimal (convención cubana).
 */
export const lessons: Lesson[] = [
  // ============================================
  // 1. INTRODUCCIÓN A LA LUNA
  // ============================================
  {
    id: 'intro-luna',
    title: '🌙 Introducción a la Luna',
    subtitle: 'Nuestro vecino celestial más cercano',
    description:
      'Un viaje para descubrir qué es la Luna, cómo se formó, cuáles son sus características y por qué es tan importante para la Tierra.',
    difficulty: 'beginner',
    duration: 25,
    category: 'astronomia',
    objectives: [
      'Definir qué es la Luna y explicar la hipótesis más aceptada sobre su origen',
      'Identificar las características físicas principales de la Luna',
      'Explicar cómo la Luna influye en la Tierra y en la vida',
      'Reconocer la Luna como parte del sistema Tierra-Luna-Sol',
    ],
    prerequisites: [],
    keyConcepts: [
      'Satélite natural',
      'Hipótesis del gran impacto',
      'Gravedad',
      'Mareas',
      'Sistema Tierra-Luna',
    ],
    safetyNote:
      'Para observar la Luna elige un lugar seguro y ve acompañado de un adulto. Nunca mires directamente al Sol.',
    inquiryQuestions: [
      '¿Qué evidencia usarías para explicar cómo se formó la Luna?',
      '¿Cómo influye la Luna en tu vida diaria, aunque no la veas?',
      '¿Por qué crees que la humanidad quiere volver a la Luna en el siglo XXI?',
    ],
    sources: [
      { title: 'NASA Science — Moon: Overview', url: 'https://science.nasa.gov/moon/' },
      { title: 'NASA Science — Moon: Facts', url: 'https://science.nasa.gov/moon/facts/' },
      { title: 'MINED — Ciencias Naturales, 5.º y 7.º grados (textos escolares)' },
    ],
    sections: [
      {
        id: 'sec1',
        title: '¿Qué es la Luna?',
        type: 'theory',
        content: `La Luna es el **único satélite natural de la Tierra** y el quinto satélite más grande del sistema solar. Un satélite natural es un cuerpo que gira alrededor de un planeta; la Luna no está pegada a la Tierra, sino que la acompaña en su órbita alrededor del Sol.

        **Datos fascinantes:**
        • Tiene un diámetro de aproximadamente 3 474 km, unas cuatro veces menor que el de la Tierra.
        • Se encuentra a una distancia promedio de 384 400 km de nosotros.
        • Su gravedad es aproximadamente 1/6 de la gravedad terrestre.
        • No emite luz propia: vemos la luz del Sol que refleja su superficie.
        • La Luna se aleja de la Tierra unos 3,8 cm cada año.

        **¿De dónde salió?**
        La hipótesis más aceptada es la **hipótesis del gran impacto**: hace unos 4 500 millones de años, un cuerpo del tamaño de Marte chocó con la Tierra primitiva. Los restos de ese impacto formaron un disco de material que, con el tiempo, se unió y dio origen a la Luna. Las muestras de rocas lunares recogidas por las misiones Apollo aportan evidencia a favor de esta idea.`,
      },
      {
        id: 'sec2',
        title: 'Características de la Luna',
        type: 'theory',
        content: `**Estructura interna de la Luna:**
        • **Corteza:** la capa más externa, de unos 35 a 50 km de grosor.
        • **Manto:** capa intermedia de roca sólida.
        • **Núcleo:** pequeño núcleo de hierro de unos 700 km de diámetro.

        **Superficie lunar:**
        • **Cráteres:** formados por el impacto de meteoritos y cometas.
        • **Mares:** grandes llanuras oscuras de basalto, roca volcánica.
        • **Montañas:** algunas cumbres superan los 5 000 m; la más alta llega a casi 11 000 m.

        **Sin atmósfera densa:**
        La Luna no tiene una atmósfera como la de la Tierra, solo una capa muy tenue llamada exosfera. Por eso no hay viento ni lluvia que erosionen el paisaje, y el cielo se ve negro incluso de día. En los cráteres de los polos, que nunca reciben luz solar directa, se ha encontrado **hielo de agua**.

        **Temperaturas extremas:**
        Durante el día lunar la superficie puede alcanzar 127 °C y por la noche descender hasta −173 °C. Esta gran diferencia se debe, en parte, a la ausencia de una atmósfera que retenga el calor.`,
      },
      {
        id: 'sec3',
        title: 'La Luna y la Tierra: una relación que nos afecta',
        type: 'theory',
        content: `La Luna juega un papel fundamental en la vida en la Tierra:

        **1. Estabiliza la inclinación terrestre**
        La Luna ayuda a mantener estable el eje de rotación de la Tierra (unos 23,5°), lo que contribuye a climas relativamente estables y estaciones predecibles. Las estaciones se deben a la inclinación del eje y al movimiento de la Tierra alrededor del Sol, no a la distancia a la Luna.

        **2. Genera las mareas**
        La fuerza gravitacional de la Luna, junto con la del Sol, es la principal responsable de las mareas oceánicas. En las costas cubanas se observan mareas de menor amplitud que en otros mares, pero el fenómeno ocurre en todo el planeta.

        **3. Regula la rotación terrestre**
        La Luna frena gradualmente la rotación de la Tierra, alargando los días aproximadamente 1,7 milisegundos por siglo.

        **4. Impacto en los seres vivos**
        Muchos animales, como las tortugas marinas y algunos corales, sincronizan sus ciclos reproductivos o de orientación con la luz de la Luna. El estudio de estos ciclos es un ejemplo de cómo la astronomía se relaciona con la biología.`,
      },
      {
        id: 'sec4',
        title: 'Actividad: Observación Lunar',
        type: 'activity',
        content: `**Actividad práctica:** durante el próximo mes, observa la Luna en al menos siete noches despejadas, a la misma hora si es posible. Dibuja lo que ves y registra:

        • La fecha y la hora de la observación.
        • La posición de la Luna en el cielo.
        • La forma que ves (creciente, llena, etc.).
        • Si el cielo estaba despejado o nublado.
        • ¿Notas cambios en su apariencia? ¿En qué orden aparecen?

        **Pregunta para reflexionar:**
        ¿Por qué crees que la Luna cambia de forma durante el mes? Escribe tu hipótesis antes de estudiar la lección de Fases Lunares.

        **Seguridad:** observa solo la Luna. No mires directamente al Sol, ni siquiera durante un eclipse, sin filtros especiales homologados.`,
      },
    ],
    quiz: {
      passingScore: 60,
      questions: [
        {
          id: 'q1',
          question: '¿Cuál es el diámetro aproximado de la Luna?',
          options: ['3 474 km', '6 371 km', '12 742 km', '1 737 km'],
          correct: 0,
          explanation:
            'La Luna tiene un diámetro de unos 3 474 km, aproximadamente una cuarta parte del diámetro de la Tierra (12 742 km).',
          type: 'multiple-choice',
        },
        {
          id: 'q2',
          question: '¿Por qué siempre vemos la misma cara de la Luna desde la Tierra?',
          options: [
            'Porque la Luna no rota',
            'Porque su rotación está sincronizada con su órbita',
            'Porque la otra cara está siempre a oscuras',
            'Porque la Tierra la cubre',
          ],
          correct: 1,
          explanation:
            'La Luna tarda lo mismo en rotar sobre su eje que en orbitar la Tierra: es una rotación síncrona. La cara oculta también recibe luz del Sol; simplemente no la vemos desde aquí.',
          type: 'multiple-choice',
        },
        {
          id: 'q3',
          question: 'La gravedad de la Luna es igual a la gravedad de la Tierra.',
          options: ['Verdadero', 'Falso'],
          correct: 1,
          explanation:
            'La gravedad lunar es aproximadamente 1/6 de la terrestre. La masa de un cuerpo no cambia; lo que cambia es su peso (la fuerza con que la gravedad lo atrae), que sería unas seis veces menor en la Luna.',
          type: 'true-false',
        },
        {
          id: 'q4',
          question: '¿Qué función importante cumple la Luna en la Tierra?',
          options: [
            'Genera electricidad',
            'Ayuda a estabilizar el eje de rotación de la Tierra',
            'Crea las estaciones del año',
            'Produce oxígeno',
          ],
          correct: 1,
          explanation:
            'La Luna contribuye a estabilizar la inclinación del eje terrestre. Las estaciones se deben a esa inclinación y al movimiento de la Tierra alrededor del Sol, no a la Luna.',
          type: 'multiple-choice',
        },
        {
          id: 'q5',
          question: '¿Cuál es la hipótesis más aceptada sobre el origen de la Luna?',
          options: [
            'Fue capturada por la gravedad terrestre',
            'Se formó a partir de los restos de un gran impacto contra la Tierra primitiva',
            'Surgió del interior de la Tierra',
            'Es un fragmento de otro planeta que pasó cerca',
          ],
          correct: 1,
          explanation:
            'La hipótesis del gran impacto propone que un cuerpo del tamaño de Marte chocó con la Tierra primitiva y los restos formaron la Luna. Las rocas lunares y los modelos informáticos son parte de la evidencia que la sustentan.',
          type: 'multiple-choice',
        },
      ],
    },
    activities: [
      {
        id: 'act1',
        title: 'Diario de Observación Lunar',
        description: 'Observa la Luna durante un mes y registra sus cambios con dibujos y datos.',
        type: 'observation',
        instructions: [
          'Elige un lugar seguro desde donde puedas ver la Luna',
          'Observa la Luna en al menos siete noches despejadas',
          'Dibuja lo que ves en un cuaderno',
          'Anota la fecha, la hora y la fase lunar',
          'Compara tus dibujos al final del mes',
        ],
      },
    ],
  },

  // ============================================
  // 2. FASES LUNARES
  // ============================================
  {
    id: 'fases-lunares',
    title: '🌕 Fases Lunares',
    subtitle: 'El ciclo de la Luna mes a mes',
    description:
      'Descubre por qué la Luna cambia de apariencia a lo largo del mes y cómo este ciclo se relaciona con la geometría del sistema Tierra-Luna-Sol.',
    difficulty: 'beginner',
    duration: 25,
    category: 'astronomia',
    objectives: [
      'Explicar por qué ocurren las fases lunares',
      'Identificar y ordenar las 8 fases principales',
      'Distinguir el mes sideral del mes sinódico',
      'Interpretar la orientación de las fases en el hemisferio norte',
    ],
    prerequisites: ['intro-luna'],
    keyConcepts: [
      'Fases lunares',
      'Ciclo sinódico',
      'Mes sideral',
      'Iluminación',
      'Hemisferio norte',
    ],
    inquiryQuestions: [
      '¿La Luna cambia de forma o solo cambia la porción iluminada que vemos?',
      '¿Por qué la Luna Llena sale aproximadamente al atardecer y se pone al amanecer?',
      '¿Cómo explicarías las fases a un estudiante de 5.º grado usando una pelota y una linterna?',
    ],
    sources: [
      {
        title: 'NASA Science — Lunar Phases and Eclipses',
        url: 'https://science.nasa.gov/moon/lunar-phases-and-eclipses/',
      },
      { title: 'NASA Science — Moon: Overview', url: 'https://science.nasa.gov/moon/' },
    ],
    sections: [
      {
        id: 'sec1',
        title: '¿Qué son las Fases Lunares?',
        type: 'theory',
        content: `Las **fases lunares** son los cambios en la apariencia de la Luna que vemos desde la Tierra a lo largo del mes. La Luna no cambia de forma: lo que cambia es la porción de su mitad iluminada por el Sol que podemos ver.

**El ciclo lunar completo dura aproximadamente 29,5 días** y se llama **ciclo sinódico** o mes sinódico. En cambio, la Luna tarda unos **27,3 días** en dar una vuelta completa alrededor de la Tierra respecto a las estrellas: es el **mes sideral**.

**¿Por qué vemos diferentes formas?**
1. La Luna no emite luz propia: refleja la luz del Sol.
2. El Sol ilumina siempre una mitad de la Luna.
3. Desde la Tierra vemos esa mitad iluminada desde diferentes ángulos a medida que la Luna orbita.
4. Por eso, aunque la mitad iluminada siempre es la misma respecto al Sol, la parte que vemos cambia.

**Una idea clave:** las fases no se deben a la sombra de la Tierra. La sombra terrestre solo produce un eclipse lunar cuando hay Luna Llena y la Luna atraviesa esa sombra.`,
      },
      {
        id: 'sec2',
        title: 'Las 8 Fases Lunares',
        type: 'theory',
        content: `**1. Luna Nueva** 🌑
La Luna está entre el Sol y la Tierra. La cara iluminada queda de espaldas a nosotros y no la vemos; por eso la noche es más oscura.

**2. Luna Creciente** 🌒
Vemos una pequeña porción iluminada que crece cada noche. En el hemisferio norte se ilumina el lado derecho.

**3. Cuarto Creciente** 🌓
Vemos exactamente la mitad de la Luna iluminada. En el hemisferio norte, la mitad derecha.

**4. Gibosa Creciente** 🌔
Más de la mitad de la Luna está iluminada y la parte iluminada sigue creciendo. En el hemisferio norte, la iluminación ocupa la mayor parte del lado derecho.

**5. Luna Llena** 🌕
La Tierra está entre el Sol y la Luna. Vemos toda la cara de la Luna iluminada.

**6. Gibosa Menguante** 🌖
Más de la mitad está iluminada, pero la porción iluminada disminuye. En el hemisferio norte, la iluminación ocupa la mayor parte del lado izquierdo.

**7. Cuarto Menguante** 🌗
Vemos la mitad de la Luna iluminada. En el hemisferio norte, la mitad izquierda.

**8. Luna Menguante** 🌘
Solo vemos una pequeña porción iluminada, que disminuye hasta llegar a la Luna Nueva. En el hemisferio norte se ilumina el lado izquierdo.

**Importante:** las orientaciones descritas corresponden al **hemisferio norte**, donde se encuentra Cuba. En el hemisferio sur se ven invertidas respecto a la izquierda y la derecha.`,
      },
      {
        id: 'sec3',
        title: 'El Ciclo Lunar en la Historia',
        type: 'theory',
        content: `**Importancia de las fases lunares en diferentes culturas:**

**1. Calendarios**
Muchos calendarios antiguos, como el calendario islámico (lunar) y el chino (lunisolar), se basan en el ciclo lunar. En ellos, los meses comienzan cuando se avista la Luna creciente.

**2. Agricultura y tradición**
Muchos agricultores tradicionales han relacionado las fases con la siembra y la cosecha. Sin embargo, **no hay evidencia científica suficiente** de que las fases lunares determinen la productividad de los cultivos. Es un ejemplo de conocimiento tradicional que puede estudiarse, pero que no debe confundirse con un hecho comprobado.

**3. Navegación y pesca**
Durante siglos, marineros y pescadores usaron la Luna como referencia para orientarse y para organizar sus actividades. Las fases también influyen en la iluminación nocturna y en las mareas.

**4. Mitología y arte**
Casi todas las culturas tienen dioses, diosas y leyendas relacionadas con la Luna. Estudiar esos mitos ayuda a comprender la historia y la cultura, pero no sustituye la explicación científica de los fenómenos naturales.`,
      },
      {
        id: 'sec4',
        title: 'Actividad: Crea tu Calendario Lunar',
        type: 'activity',
        content: `**Actividad práctica:** crea tu propio calendario lunar para el próximo mes.

**Materiales:**
• Un calendario mensual en blanco.
• Lápices de colores.
• Una libreta para anotar datos.

**Instrucciones:**
1. Marca en el calendario la fecha de la Luna Nueva y la de la Luna Llena.
2. Cada noche despejada, dibuja la Luna como la ves.
3. Usa siempre un círculo del mismo tamaño para cada dibujo.
4. Anota si el cielo estaba despejado o nublado.
5. Al final del mes, compara tus dibujos con una tabla de fases lunares y comprueba si tu predicción inicial era correcta.

**Pregunta de cierre:** ¿qué parte de tus dibujos varió más: el tamaño del círculo o la porción iluminada? Explica por qué.`,
      },
    ],
    quiz: {
      passingScore: 60,
      questions: [
        {
          id: 'q1',
          question: '¿Cuánto dura un ciclo lunar completo (de Luna Nueva a Luna Nueva)?',
          options: ['24 horas', '27,3 días', '29,5 días', '365 días'],
          correct: 2,
          explanation:
            'El ciclo de fases o mes sinódico dura aproximadamente 29,5 días. El mes sideral dura unos 27,3 días.',
          type: 'multiple-choice',
        },
        {
          id: 'q2',
          question: '¿Qué fase lunar vemos cuando la Luna está entre el Sol y la Tierra?',
          options: ['Luna Llena', 'Luna Nueva', 'Cuarto Creciente', 'Gibosa Menguante'],
          correct: 1,
          explanation:
            'Cuando la Luna está entre el Sol y la Tierra vemos la Luna Nueva: la cara iluminada queda de espaldas a nosotros.',
          type: 'multiple-choice',
        },
        {
          id: 'q3',
          question: 'La cara oculta de la Luna nunca recibe luz del Sol.',
          options: ['Verdadero', 'Falso'],
          correct: 1,
          explanation:
            'La cara oculta también recibe luz solar. No la vemos porque la Luna tarda lo mismo en rotar que en orbitar la Tierra. En Luna Nueva, la cara iluminada es precisamente la cara oculta.',
          type: 'true-false',
        },
        {
          id: 'q4',
          question:
            'En Cuba (hemisferio norte), ¿qué parte de la Luna se ve iluminada en el Cuarto Creciente?',
          options: ['La mitad derecha', 'La mitad izquierda', 'La Luna completa', 'Ninguna parte'],
          correct: 0,
          explanation:
            'En el hemisferio norte, la Luna creciente se ilumina por la derecha y la menguante por la izquierda. En el hemisferio sur ocurre al revés.',
          type: 'multiple-choice',
        },
        {
          id: 'q5',
          question: '¿Cuánto tarda la Luna en completar una vuelta alrededor de la Tierra respecto a las estrellas?',
          options: ['27,3 días', '29,5 días', '24 horas', '365 días'],
          correct: 0,
          explanation:
            'Ese es el mes sideral, unos 27,3 días. El mes sinódico (ciclo de fases) dura 29,5 días porque la Tierra también se desplaza alrededor del Sol.',
          type: 'multiple-choice',
        },
        {
          id: 'q6',
          question: '¿Por qué vemos fases lunares desde la Tierra?',
          options: [
            'Porque la Luna emite luz propia que cambia de intensidad',
            'Porque vemos diferentes porciones de la mitad iluminada por el Sol',
            'Porque la sombra de la Tierra cubre la Luna cada mes',
            'Porque las nubes tapan partes de la Luna',
          ],
          correct: 1,
          explanation:
            'La Luna siempre tiene una mitad iluminada por el Sol. Al orbitar, vemos esa mitad desde ángulos distintos y cambia la porción iluminada visible. La sombra de la Tierra solo interviene en un eclipse lunar.',
          type: 'multiple-choice',
        },
      ],
    },
  },

  // ============================================
  // 3. ECLIPSES SOLARES Y LUNARES
  // ============================================
  {
    id: 'eclipses',
    title: '🌞 Eclipses Solares y Lunares',
    subtitle: 'El gran espectáculo celestial',
    description:
      'Explora los eclipses: qué son, cómo se producen, por qué no ocurren todos los meses y cómo observarlos con seguridad.',
    difficulty: 'intermediate',
    duration: 30,
    category: 'astronomia',
    objectives: [
      'Definir qué es un eclipse y explicar las condiciones necesarias para que ocurra',
      'Diferenciar entre eclipse solar y eclipse lunar, y reconocer sus tipos',
      'Explicar por qué la Luna se ve rojiza en un eclipse lunar total',
      'Aplicar normas de seguridad para observar el Sol',
    ],
    prerequisites: ['fases-lunares'],
    keyConcepts: [
      'Eclipse solar',
      'Eclipse lunar',
      'Umbra',
      'Penumbra',
      'Nodos lunares',
      'Seguridad solar',
    ],
    safetyNote:
      'NUNCA mires directamente al Sol, ni completa ni parcialmente eclipsado, sin filtros homologados (por ejemplo, ISO 12312-2). Las gafas de sol comunes, los cristales ahumados y las radiografías NO protegen. Si no tienes un filtro adecuado, usa un método de proyección o mira la transmisión de una fuente confiable. Los eclipses lunares sí pueden observarse a simple vista sin riesgo.',
    inquiryQuestions: [
      '¿Por qué no hay eclipses todos los meses?',
      '¿Por qué un eclipse solar total solo se ve desde una franja estrecha de la Tierra?',
      '¿Cómo se vería la Tierra desde la Luna durante un eclipse solar?',
      '¿Por qué la Luna se tiñe de rojo durante un eclipse lunar total?',
    ],
    sources: [
      { title: 'NASA Science — Eclipses', url: 'https://science.nasa.gov/eclipses/' },
      {
        title: 'NASA Science — Lunar Phases and Eclipses',
        url: 'https://science.nasa.gov/moon/lunar-phases-and-eclipses/',
      },
      { title: 'NASA — Eye Safety During Solar Eclipses', url: 'https://science.nasa.gov/eclipses/safety/' },
    ],
    sections: [
      {
        id: 'sec1',
        title: '¿Qué es un Eclipse?',
        type: 'theory',
        content: `Un **eclipse** ocurre cuando un cuerpo celeste se interpone entre otro y la fuente de luz que lo ilumina, de modo que uno de ellos queda total o parcialmente oculto.

**Tipos principales:**
1. **Eclipse Solar:** la Luna se interpone entre el Sol y la Tierra.
2. **Eclipse Lunar:** la Tierra se interpone entre el Sol y la Luna.

**¿Por qué no hay eclipses todos los meses?**
La órbita de la Luna está inclinada aproximadamente 5° respecto al plano de la órbita de la Tierra alrededor del Sol (el plano de la eclíptica). La Luna cruza ese plano solo en dos puntos llamados **nodos**. Para que ocurra un eclipse, tiene que ser Luna Nueva o Luna Llena y, además, la Luna debe estar cerca de un nodo. Esa combinación no se repite cada mes, pero sí es predecible con cálculos astronómicos.

**Dato importante:** los eclipses son fenómenos naturales predecibles; no son presagios ni castigos.`,
      },
      {
        id: 'sec2',
        title: 'Eclipse Solar',
        type: 'theory',
        content: `**Eclipse Solar:** ocurre cuando la Luna pasa entre el Sol y la Tierra, bloqueando total o parcialmente la luz solar. Solo puede ocurrir en Luna Nueva.

**Tipos de eclipses solares:**
1. **Total:** la Luna cubre completamente al Sol. El día se oscurece, baja la temperatura y puede verse la corona solar.
2. **Anular:** la Luna está más lejos de la Tierra y se ve más pequeña que el Sol; deja un anillo de luz alrededor de su silueta.
3. **Parcial:** la Luna cubre solo una parte del Sol.

**Datos importantes:**
• La sombra de la Luna proyectada sobre la Tierra tiene una zona central llamada **umbra** y una zona exterior llamada **penumbra**.
• La fase total solo se ve desde una franja estrecha de la superficie terrestre; en otros lugares el eclipse se ve parcial.
• La duración máxima de la totalidad es de unos pocos minutos, aunque todo el fenómeno puede durar varias horas.
• **¡NUNCA mires directamente al Sol sin protección especial!**`

      },
      {
        id: 'sec3',
        title: 'Eclipse Lunar',
        type: 'theory',
        content: `**Eclipse Lunar:** ocurre cuando la Tierra se interpone entre el Sol y la Luna y proyecta su sombra sobre la Luna. Solo puede ocurrir en Luna Llena.

**Tipos de eclipses lunares:**
1. **Total:** la Luna entra completamente en la sombra de la Tierra.
2. **Parcial:** parte de la Luna entra en la umbra de la Tierra.
3. **Penumbral:** la Luna pasa solo por la penumbra de la Tierra; el oscurecimiento es leve y difícil de notar.

**¿Por qué la Luna se vuelve roja?**
La atmósfera de la Tierra dispersa la luz azul y desvía hacia la sombra las longitudes de onda rojas, que terminan iluminando la Luna. Por eso un eclipse lunar total suele verse rojizo, aunque el tono varía según las condiciones de la atmósfera. Este fenómeno es seguro de observar a simple vista.

**Cuidado con una confusión frecuente:** la Luna no se vuelve roja por estar "en llamas" ni por el calor; el color es luz solar filtrada por la atmósfera terrestre.`,
      },
      {
        id: 'sec4',
        title: 'Actividad: Modela un Eclipse',
        type: 'activity',
        content: `**Actividad práctica:** usar una linterna, una pelota pequeña y una pelota grande para modelar un eclipse.

**Materiales:**
• Linterna o lámpara (representa el Sol).
• Pelota de tenis o similar (representa la Luna).
• Pelota más grande (representa la Tierra).

**Instrucciones:**
1. Coloca la "Tierra" en el centro y la linterna a un lado.
2. Coloca la "Luna" entre la luz y la "Tierra" para simular un eclipse solar. Observa la sombra que se proyecta sobre la "Tierra".
3. Coloca la "Tierra" entre la luz y la "Luna" para simular un eclipse lunar. Observa la sombra que cae sobre la "Luna".
4. Mueve la "Luna" un poco hacia arriba o hacia abajo y observa si la sombra deja de caer sobre el otro cuerpo.
5. Dibuja los dos montajes y explica con tus palabras por qué la inclinación de la órbita lunar influye en los eclipses.

**Pregunta de cierre:** en tu modelo, ¿qué representa la inclinación de la órbita de la Luna? ¿Cómo podrías construir un modelo que la incluya?`,
      },
    ],
    quiz: {
      passingScore: 60,
      questions: [
        {
          id: 'q1',
          question: '¿Qué ocurre durante un eclipse solar?',
          options: [
            'La Tierra cubre a la Luna',
            'La Luna cubre al Sol',
            'El Sol cubre a la Luna',
            'La Luna cambia de color',
          ],
          correct: 1,
          explanation:
            'En un eclipse solar, la Luna se interpone entre el Sol y la Tierra y bloquea total o parcialmente la luz solar.',
          type: 'multiple-choice',
        },
        {
          id: 'q2',
          question: '¿Por qué la Luna se ve roja durante un eclipse lunar total?',
          options: [
            'Porque refleja la luz del Sol',
            'Porque la atmósfera de la Tierra filtra y desvía la luz roja hacia la Luna',
            'Porque la Luna está en llamas',
            'Porque es el color natural de la Luna',
          ],
          correct: 1,
          explanation:
            'La atmósfera terrestre dispersa la luz azul y desvía hacia la sombra la luz roja, que ilumina la Luna durante la totalidad.',
          type: 'multiple-choice',
        },
        {
          id: 'q3',
          question: '¿Por qué no hay eclipses todos los meses?',
          options: [
            'Porque la Luna brilla poco',
            'Porque la órbita lunar está inclinada unos 5° y la Luna debe estar cerca de un nodo',
            'Porque la Tierra tarda un año en girar',
            'Porque las nubes lo impiden',
          ],
          correct: 1,
          explanation:
            'La inclinación de la órbita lunar impide que la Luna, la Tierra y el Sol queden alineados en cada Luna Nueva o Llena. Hace falta que la Luna esté cerca de un nodo.',
          type: 'multiple-choice',
        },
        {
          id: 'q4',
          question: '¿Qué tipo de eclipse lunar ocurre cuando la Luna pasa solo por la penumbra de la Tierra?',
          options: ['Total', 'Parcial', 'Penumbral', 'Anular'],
          correct: 2,
          explanation:
            'El eclipse penumbral se produce cuando la Luna solo atraviesa la penumbra; el oscurecimiento es leve. El anular es un tipo de eclipse solar.',
          type: 'multiple-choice',
        },
        {
          id: 'q5',
          question: '¿Cuál es la forma segura de observar un eclipse solar?',
          options: [
            'Mirar directamente al Sol durante poco tiempo',
            'Usar gafas de sol comunes',
            'Usar filtros homologados o un método de proyección',
            'Mirar por un telescopio sin filtro solar',
          ],
          correct: 2,
          explanation:
            'Solo los filtros homologados (por ejemplo, ISO 12312-2) o los métodos de proyección son seguros. Las gafas de sol comunes no bloquean la radiación peligrosa.',
          type: 'multiple-choice',
        },
        {
          id: 'q6',
          question: 'En un eclipse lunar total, ¿en qué orden están alineados los astros?',
          options: [
            'Sol - Luna - Tierra',
            'Sol - Tierra - Luna',
            'Luna - Sol - Tierra',
            'Tierra - Luna - Sol',
          ],
          correct: 1,
          explanation:
            'En un eclipse lunar, la Tierra está entre el Sol y la Luna: Sol - Tierra - Luna. En un eclipse solar el orden es Sol - Luna - Tierra.',
          type: 'multiple-choice',
        },
      ],
    },
  },

  // ============================================
  // 4. MISIONES ESPACIALES
  // ============================================
  {
    id: 'misiones',
    title: '🚀 Misiones Espaciales a la Luna',
    subtitle: 'La odisea humana hacia nuestro satélite',
    description:
      'Un recorrido por la historia de la exploración lunar, desde los primeros intentos hasta las misiones más recientes.',
    difficulty: 'advanced',
    duration: 35,
    category: 'exploracion',
    objectives: [
      'Conocer los hitos principales de la exploración lunar',
      'Identificar las misiones más importantes y sus países',
      'Comprender algunos desafíos técnicos y científicos de la exploración',
      'Valorar el impacto científico y social de las misiones lunares',
    ],
    prerequisites: ['intro-luna'],
    keyConcepts: [
      'Carrera espacial',
      'Apollo',
      'Artemis',
      'Chang’e',
      'Chandrayaan',
      'Exploración lunar',
    ],
    inquiryQuestions: [
      '¿Por qué volver a la Luna si ya estuvimos allí?',
      '¿Qué ventajas y riesgos tiene la presencia humana permanente en la Luna?',
      '¿Quién debería decidir cómo se explora y se usa la Luna?',
      '¿Qué papel puede jugar la observación astronómica desde Cuba en el estudio de la Luna?',
    ],
    sources: [
      {
        title: 'NASA Science — Moon: Exploration',
        url: 'https://science.nasa.gov/moon/exploration/',
      },
      { title: 'NASA — Artemis', url: 'https://www.nasa.gov/artemis/' },
      { title: 'NASA — Apollo 11 Mission', url: 'https://www.nasa.gov/mission/apollo-11/' },
    ],
    sections: [
      {
        id: 'sec1',
        title: 'La Carrera Espacial',
        type: 'theory',
        content: `La exploración lunar es uno de los mayores logros científicos y tecnológicos de la humanidad. Comenzó como una competencia entre Estados Unidos y la Unión Soviética durante la Guerra Fría.

**Hitos importantes:**
• **1959:** Luna 1 (URSS): primer objeto humano que escapó de la gravedad terrestre y pasó cerca de la Luna.
• **1959:** Luna 2 (URSS): primer objeto en impactar la superficie lunar.
• **1959:** Luna 3 (URSS): primeras fotografías de la cara oculta.
• **1964:** Ranger 7 (EE. UU.): primeras imágenes cercanas de la Luna.
• **1966:** Luna 9 (URSS): primer aterrizaje suave en la Luna.
• **1966:** Surveyor 1 (EE. UU.): primer aterrizaje suave estadounidense.
• **1968:** Apollo 8 (EE. UU.): primeros seres humanos en orbitar la Luna.

**Idea clave:** los primeros años combinaron avances en cohetes, comunicaciones, energía y navegación. La exploración espacial impulsó tecnologías que hoy usamos en la vida cotidiana.`,
      },
      {
        id: 'sec2',
        title: 'El Programa Apollo',
        type: 'theory',
        content: `**El programa Apollo fue un hito en la exploración espacial.**

**Misiones clave:**
1. **Apollo 8 (1968):** primeros humanos en orbitar la Luna.
2. **Apollo 11 (1969):** primeros humanos en pisar la Luna. Neil Armstrong y Buzz Aldrin caminaron sobre la superficie mientras Michael Collins permanecía en órbita.
3. **Apollo 13 (1970):** la misión sufrió un accidente y la tripulación regresó sana a la Tierra gracias a un trabajo de ingeniería y cooperación.
4. **Apollo 17 (1972):** última misión tripulada del programa Apollo.

**Datos fascinantes:**
• 12 astronautas caminaron sobre la Luna entre 1969 y 1972.
• Se recolectaron unos 382 kg de rocas y muestras lunares.
• Apollo 11 duró aproximadamente 8 días en total.
• Neil Armstrong fue el primer ser humano en pisar la Luna, el 20 de julio de 1969.

**Pregunta para pensar:** ¿por qué las muestras lunares cambiaron lo que los científicos sabían sobre la Luna y sobre la Tierra?`,
      },
      {
        id: 'sec3',
        title: 'Misiones Modernas y el Futuro',
        type: 'theory',
        content: `**Nuevas misiones y el futuro de la exploración lunar:**

**Programa Artemis (EE. UU.)**
• Objetivo: regresar a humanos a la Luna y establecer una presencia sostenible.
• Artemis II (abril de 2026): cuatro astronautas rodearon la Luna y regresaron a la Tierra, sin alunizar.
• Próximos pasos previstos: Artemis III (2027), pruebas en órbita terrestre; Artemis IV (2028), alunizaje. Las fechas pueden cambiar.
• Se apoya en nuevas tecnologías y en la cooperación internacional.

**Programa Chang’e (China)**
• Chang’e 4 (2019): primer aterrizaje suave en la cara oculta.
• Chang’e 5 (2020): trajo muestras de la cara visible.
• Chang’e 6 (2024): trajo las primeras muestras de la cara oculta.

**Otras misiones**
• Chandrayaan-3 (India, 2023): aterrizaje cerca del polo sur lunar.
• Luna-25 (Rusia, 2023): intento de aterrizaje en la zona polar que fracasó al estrellarse.
• Sondas y orbitadores de varias agencias continúan cartografiando la Luna.

**Tecnologías en investigación:**
• Impresión 3D con recursos locales.
• Uso de agua y otros recursos del regolito.
• Bases lunares permanentes y sistemas de soporte vital.
• Telescopios y observatorios en la cara oculta, protegidos de las interferencias terrestres.

**Toma nota:** la exploración lunar actual es internacional y diversa. Ya no se trata solo de una competencia entre dos países, sino de cooperación, competencia y nuevas responsabilidades sobre el uso del espacio.`,
      },
      {
        id: 'sec4',
        title: 'Actividad: Línea del Tiempo Lunar',
        type: 'activity',
        content: `**Actividad práctica:** crea una línea del tiempo de la exploración lunar.

**Instrucciones:**
1. Investiga al menos 12 eventos importantes de la exploración lunar.
2. Organízalos en orden cronológico.
3. Incluye: fecha, misión, país y logro.
4. Añade imágenes, dibujos o símbolos.
5. Explica por qué elegiste cada evento y qué cambió con él.
6. Incluye al menos una misión de la URSS, una de EE. UU. y una de Asia.

**Pista de trabajo:** puedes usar el libro de texto, enciclopedias y sitios de NASA, ESA o agencias espaciales. Recuerda anotar de dónde tomaste cada dato.

**Pregunta de cierre:** ¿qué diferencia hay entre llegar a la Luna, orbitarla, aterrizar en ella y traer muestras? ¿Por qué cada uno de esos pasos fue un desafío distinto?`,
      },
    ],
    quiz: {
      passingScore: 60,
      questions: [
        {
          id: 'q1',
          question: '¿Quién fue el primer ser humano en pisar la Luna?',
          options: ['Buzz Aldrin', 'Neil Armstrong', 'Michael Collins', 'Yuri Gagarin'],
          correct: 1,
          explanation:
            'Neil Armstrong pisó la Luna el 20 de julio de 1969, durante la misión Apollo 11.',
          type: 'multiple-choice',
        },
        {
          id: 'q2',
          question: '¿Cuántos astronautas han caminado sobre la Luna?',
          options: ['6', '12', '18', '24'],
          correct: 1,
          explanation:
            '12 astronautas, todos del programa Apollo, caminaron sobre la Luna entre 1969 y 1972.',
          type: 'multiple-choice',
        },
        {
          id: 'q3',
          question: '¿Qué misión trajo las primeras muestras de la cara oculta de la Luna?',
          options: ['Chang’e 4', 'Chang’e 5', 'Chang’e 6', 'Chandrayaan-3'],
          correct: 2,
          explanation:
            'Chang’e 6 (China, 2024) trajo las primeras muestras de la cara oculta. Chang’e 4 fue el primer aterrizaje suave en esa cara, en 2019.',
          type: 'multiple-choice',
        },
        {
          id: 'q4',
          question: '¿Qué misión logró un aterrizaje cerca del polo sur lunar en 2023?',
          options: ['Apollo 17', 'Chandrayaan-3', 'Luna-25', 'Surveyor 1'],
          correct: 1,
          explanation:
            'Chandrayaan-3, de la India, aterrizó con éxito cerca del polo sur lunar en 2023. Luna-25, de Rusia, se estrelló en el intento.',
          type: 'multiple-choice',
        },
        {
          id: 'q5',
          question: '¿Cuál es el objetivo principal del programa Artemis?',
          options: [
            'Llevar por primera vez un ser humano a Marte',
            'Regresar a humanos a la Luna y establecer una presencia sostenible',
            'Construir un telescopio en Júpiter',
            'Enviar la primera sonda a Venus',
          ],
          correct: 1,
          explanation:
            'Artemis busca regresar a humanos a la Luna y preparar una presencia sostenible. En 2026, Artemis II llevó astronautas alrededor de la Luna.',
          type: 'multiple-choice',
        },
        {
          id: 'q6',
          question: '¿Qué misión soviética fue el primer objeto humano en impactar la Luna?',
          options: ['Luna 1', 'Luna 2', 'Luna 3', 'Luna 9'],
          correct: 1,
          explanation:
            'Luna 2 impactó la Luna en 1959. Luna 1 pasó cerca ese mismo año, Luna 3 fotografió la cara oculta y Luna 9 logró el primer aterrizaje suave en 1966.',
          type: 'multiple-choice',
        },
      ],
    },
  },

  // ============================================
  // 5. LA LUNA Y LA CULTURA
  // ============================================
  {
    id: 'cultura-lunar',
    title: '🌍 La Luna en las Culturas del Mundo',
    subtitle: 'Mitos, leyendas y significado cultural',
    description:
      'Explora cómo diferentes civilizaciones han visto, interpretado y representado a la Luna a lo largo de la historia, y aprende a distinguir mito, tradición y ciencia.',
    difficulty: 'intermediate',
    duration: 25,
    category: 'cultura',
    objectives: [
      'Conocer la importancia de la Luna en diferentes culturas',
      'Identificar mitos, deidades y festivales lunares',
      'Valorar la diversidad de interpretaciones culturales',
      'Distinguir explicaciones mitológicas de explicaciones científicas',
    ],
    prerequisites: [],
    keyConcepts: ['Mitología', 'Cultura', 'Tradición', 'Festivales', 'Evidencia científica'],
    inquiryQuestions: [
      '¿Qué función cumplen los mitos en las culturas?',
      '¿Cómo podemos distinguir una explicación mitológica de una científica sin despreciar una cultura?',
      '¿Qué elementos de la Luna aparecen en canciones, poemas o dichos populares de tu comunidad?',
    ],
    sources: [
      { title: 'NASA Science — Moon: Overview', url: 'https://science.nasa.gov/moon/' },
      { title: 'MINED — textos escolares de Ciencias Naturales e Historia' },
    ],
    sections: [
      {
        id: 'sec1',
        title: 'Diosas y Dioses de la Luna',
        type: 'theory',
        content: `**Diosas y dioses lunares en diferentes culturas:**

**Mitología griega**
• **Selene:** personificación de la Luna, que conduce su carro por el cielo.
• **Artemisa:** diosa de la caza, asociada también con la Luna; hermana de Apolo, dios del Sol.

**Mitología romana**
• **Diana:** versión romana de Artemisa.
• **Luna:** deidad que da nombre a nuestro satélite.

**Mitología egipcia**
• **Iah:** dios de la Luna.
• **Khonsu:** dios lunar que viaja por el cielo en una barca.

**Culturas de América**
• **Ixchel (maya):** diosa de la Luna, la fertilidad y la medicina.
• **Mama Quilla (inca):** diosa de la Luna y protectora de las mujeres.

**Cultura china**
• **Chang’e:** figura legendaria que vive en la Luna; protagonista del Festival del Medio Otoño.

**Observación:** muchas de estas culturas no separaban la Luna de sus explicaciones sobre la vida, la muerte, la agricultura o el amor. Por eso la Luna ocupa un lugar especial en los mitos.`,
      },
      {
        id: 'sec2',
        title: 'Festivales Lunares',
        type: 'theory',
        content: `**Festivales importantes relacionados con la Luna:**

**Festival del Medio Otoño (China)**
• Se celebra en la noche de Luna Llena del octavo mes del calendario lunar chino, que cae entre septiembre y octubre.
• Se comen pasteles de luna y se cuentan leyendas de Chang’e.

**Poya (Sri Lanka)**
• Festival budista que se celebra en cada Luna Llena.
• Días de meditación y reflexión.

**Eid al-Fitr (Islam)**
• Se celebra al avistar la Luna creciente que marca el fin del Ramadán.
• La observación de la Luna creciente tiene un papel importante en el calendario islámico.

**Holi (India)**
• Se celebra en la Luna Llena del mes de Phalguna, entre febrero y marzo.
• Es un festival de colores y alegría.`,
      },
      {
        id: 'sec3',
        title: 'Arte y Literatura Lunar',
        type: 'theory',
        content: `**La Luna en el arte y la literatura:**

**Literatura**
• Julio Verne, "De la Tierra a la Luna".
• H. G. Wells, "Los primeros hombres en la Luna".
• Poemas, leyendas y canciones populares de muchas culturas.

**Pintura**
• "La noche estrellada", de Vincent van Gogh: la Luna aparece en el paisaje nocturno.
• Obras de artistas de diferentes épocas que usaron la Luna como símbolo de misterio, amor o esperanza.

**Música**
• "Claro de Luna", de Ludwig van Beethoven.
• "Fly Me to the Moon", popularizada por Frank Sinatra.
• "Moon River", de Henry Mancini, cantada por Audrey Hepburn en la película "Desayuno con diamantes".

**Cine**
• "Viaje a la Luna" (1902), de Georges Méliès.
• "Apollo 13" (1995).
• "First Man" (2018).

**Pregunta para pensar:** ¿por qué la Luna aparece tanto en el arte? ¿Qué emociones o ideas representa?`,
      },
      {
        id: 'sec4',
        title: 'Ciencia, mito y creencias',
        type: 'theory',
        content: `Los mitos y las leyendas son parte de la cultura humana: explican el mundo con historias, símbolos y personajes. La ciencia, en cambio, busca explicaciones que puedan comprobarse con observaciones, mediciones y experimentos.

**No son lo mismo, pero pueden coexistir:**
• Un mito puede tener valor cultural, literario o histórico aunque no sea una explicación científica.
• Una creencia popular sobre la Luna (por ejemplo, que influye en el estado de ánimo o en el crecimiento de las plantas) debe contrastarse con evidencia antes de afirmarla como un hecho.
• Los eclipses se pueden predecir con siglos de antelación; no son presagios. La Luna sigue un ciclo regular de fases.

**Actitud científica:** preguntar, buscar datos, comparar fuentes y estar dispuesto a cambiar de opinión cuando la evidencia lo indique. Respetar las culturas no significa renunciar al pensamiento crítico.`,
      },
      {
        id: 'sec5',
        title: 'Actividad: Mi Propio Mito Lunar',
        type: 'activity',
        content: `**Actividad creativa:** escribe tu propio mito sobre la Luna y acompáñalo de una nota científica.

**Instrucciones:**
1. Piensa en cómo explicarías la Luna a alguien que nunca la ha visto.
2. Crea una historia sobre cómo se formó o por qué cambia de forma.
3. Incluye personajes y un mensaje importante.
4. Escribe un cuento, un cómic o un poema breve.
5. Debajo de tu historia, escribe una **nota científica** que explique el fenómeno real con lo que aprendiste en las lecciones.
6. Comparte tu historia y explica qué diferencia hay entre tu mito y la explicación científica.`,
      },
    ],
    quiz: {
      passingScore: 60,
      questions: [
        {
          id: 'q1',
          question: '¿Cómo se llama la diosa de la Luna en la cultura maya?',
          options: ['Selene', 'Diana', 'Ixchel', "Chang'e"],
          correct: 2,
          explanation:
            'Ixchel es la diosa maya de la Luna, asociada con la fertilidad, la medicina y el tejido.',
          type: 'multiple-choice',
        },
        {
          id: 'q2',
          question: '¿Qué se come tradicionalmente en el Festival del Medio Otoño en China?',
          options: ['Dumplings', 'Pasteles de Luna', 'Arroz', 'Té'],
          correct: 1,
          explanation:
            'Los pasteles de Luna son el alimento tradicional de este festival, que se celebra en la Luna Llena del octavo mes lunar.',
          type: 'multiple-choice',
        },
        {
          id: 'q3',
          question: '¿Qué actitud es más científica ante un mito sobre la Luna?',
          options: [
            'Aceptarlo como verdad sin preguntar',
            'Rechazarlo sin escuchar ni analizar',
            'Compararlo con la evidencia y buscar explicaciones verificables',
            'Ignorarlo porque no es útil',
          ],
          correct: 2,
          explanation:
            'La actitud científica consiste en analizar las afirmaciones, compararlas con la evidencia y estar dispuesto a cambiar de opinión. Se puede valorar un mito como patrimonio cultural sin aceptarlo como explicación científica.',
          type: 'multiple-choice',
        },
        {
          id: 'q4',
          question: '¿Qué festival se celebra al avistar la Luna creciente que marca el fin del Ramadán?',
          options: ['Holi', 'Poya', 'Eid al-Fitr', 'Festival del Medio Otoño'],
          correct: 2,
          explanation:
            'Eid al-Fitr se celebra al avistar la Luna creciente que marca el final del Ramadán, el mes de ayuno del Islam.',
          type: 'multiple-choice',
        },
        {
          id: 'q5',
          question: '¿Cuál de estas afirmaciones es un hecho científico comprobado?',
          options: [
            'Las fases lunares cambian el estado de ánimo de las personas',
            'La gravedad de la Luna contribuye a las mareas oceánicas',
            'La Luna Llena hace crecer las plantas más rápido',
            'Los eclipses anuncian desastres naturales',
          ],
          correct: 1,
          explanation:
            'La influencia de la gravedad lunar en las mareas está bien establecida. Las otras afirmaciones son creencias o pseudociencias sin evidencia científica suficiente.',
          type: 'multiple-choice',
        },
        {
          id: 'q6',
          question: '¿Por qué los eclipses no son presagios?',
          options: [
            'Porque son fenómenos naturales que se pueden predecir con cálculos astronómicos',
            'Porque nunca ocurren',
            'Porque solo los ven los científicos',
            'Porque son causados por la vida de las personas',
          ],
          correct: 0,
          explanation:
            'Los eclipses se producen por la alineación de los astros y pueden predecirse con siglos de antelación. Conocer su causa natural no resta valor a su belleza.',
          type: 'multiple-choice',
        },
      ],
    },
  },

  // ============================================
  // 6. GEOLOGÍA LUNAR
  // ============================================
  {
    id: 'geologia-lunar',
    title: '🪨 Geología de la Luna',
    subtitle: 'Las rocas que cuentan la historia del sistema solar',
    description:
      'Explora la composición, estructura y evolución geológica de la Luna a través de sus rocas, cráteres y mares.',
    difficulty: 'advanced',
    duration: 30,
    category: 'ciencia',
    objectives: [
      'Comprender la composición geológica de la Luna',
      'Identificar los principales tipos de rocas lunares',
      'Explicar la formación de cráteres y mares lunares',
      'Relacionar la geología lunar con la historia del sistema solar',
    ],
    prerequisites: ['intro-luna'],
    keyConcepts: ['Rocas', 'Minerales', 'Cráteres', 'Mares', 'Regolito'],
    inquiryQuestions: [
      '¿Qué podemos aprender de las rocas lunares sobre el origen del sistema solar?',
      '¿Por qué la Luna conserva más cráteres que la Tierra?',
      '¿Cómo se formaron los mares lunares?',
    ],
    sources: [
      { title: 'NASA Science — Moon: Geology', url: 'https://science.nasa.gov/moon/geology/' },
      { title: 'NASA Science — Moon: Facts', url: 'https://science.nasa.gov/moon/facts/' },
    ],
    sections: [
      {
        id: 'sec1',
        title: 'Composición de la Luna',
        type: 'theory',
        content: `**Elementos principales de la corteza lunar (composición aproximada por masa):**
• **Oxígeno (O):** 43 %
• **Silicio (Si):** 20 %
• **Aluminio (Al):** 11 %
• **Hierro (Fe):** 10 %
• **Calcio (Ca):** 9 %
• **Magnesio (Mg):** 6 %
• **Titanio (Ti):** 1 %

Estos valores se estiman a partir del análisis de muestras lunares y de datos de sondas. La composición no es igual en todas partes: las tierras altas son ricas en aluminio y calcio, mientras que los mares son más ricos en hierro y titanio.

**Minerales lunares frecuentes:**
• **Feldespato:** mineral común en las tierras altas.
• **Piroxeno:** mineral oscuro presente en los mares.
• **Ilmenita:** mineral rico en titanio.
• **Olivino:** mineral del manto profundo.`,
      },
      {
        id: 'sec2',
        title: 'Las Rocas Lunares',
        type: 'theory',
        content: `**Tipos de rocas lunares:**

1. **Basalto lunar**
• Rocas oscuras de los mares.
• Similar al basalto terrestre.
• Se formó por erupciones de lava hace miles de millones de años.

2. **Brecha lunar**
• Rocas fragmentadas y compactadas.
• Formadas por impactos de meteoritos.
• Contienen fragmentos de otras rocas.

3. **Anortosita**
• Rocas claras de las tierras altas.
• Compuestas principalmente de feldespato.
• Entre las rocas más antiguas de la Luna, con unos 4 500 millones de años.

4. **Regolito (suelo lunar)**
• Capa de polvo, fragmentos de roca y granos de vidrio.
• Formada y pulverizada por millones de impactos de micrometeoritos.
• Contiene recursos como oxígeno, silicio y metales, además de hielo de agua en zonas de sombra permanente.

**Idea clave:** la Luna es un archivo geológico. Al no tener atmósfera densa, agua líquida en la superficie ni tectónica de placas activa, conserva impactos antiguos que en la Tierra fueron borrados por la erosión.`,
      },
      {
        id: 'sec3',
        title: 'Cráteres y Mares Lunares',
        type: 'theory',
        content: `**Cráteres lunares:**
• **Cráteres de impacto:** se formaron por meteoritos y cometas.
• **Tamaños:** desde micrómetros hasta cientos de kilómetros.
• Se han catalogado más de un millón de cráteres; los más grandes forman cuencas de impacto.

**Cuencas de impacto principales:**
• **Cuenca Polo Sur–Aitken:** unos 2 500 km de diámetro; es la mayor de la Luna.
• **Cuenca Imbrium:** unos 1 200 km de diámetro.
• **Cuenca Crisium:** unos 550 km de diámetro.

**Mares lunares:**
• **Mar de la Tranquilidad:** donde aterrizó el Apollo 11.
• **Mar de las Lluvias:** uno de los mayores mares basálticos.
• **Océano de las Tempestades:** la mayor extensión de basalto de la cara visible.
• **Mar de la Fertilidad:** visible desde la Tierra.

**¿Cómo se formaron los mares?**
Los mares son llanuras de basalto formadas por erupciones de lava que rellenaron grandes cuencas de impacto. Se formaron hace unos 3 000 a 3 500 millones de años, después de que la corteza lunar se enfriara lo suficiente.

**Actividad sísmica:** aunque la Luna no tiene tectónica de placas activa, sí registra **lunamotos** leves, detectados por sismómetros.`,
      },
      {
        id: 'sec4',
        title: 'Actividad: Lluvia de Cráteres',
        type: 'activity',
        content: `**Actividad práctica:** simula la formación de cráteres.

**Materiales:**
• Una bandeja con harina o arena fina.
• Canicas o piedritas de diferentes tamaños.
• Una cuchara y una regla.
• Gafas de seguridad (opcional, pero recomendadas).

**Instrucciones:**
1. Alisa la superficie de la harina o arena.
2. Deja caer canicas desde distintas alturas y con diferentes tamaños.
3. Observa y mide el diámetro de los cráteres formados.
4. Registra tus datos en una tabla: tamaño de la canica, altura de caída y diámetro del cráter.
5. Compara los resultados y formula una conclusión sobre la relación entre el tamaño del impacto y el cráter.

**Pregunta de cierre:** ¿por qué la superficie de la Luna conserva tantos cráteres y la de la Tierra, no?`,
      },
    ],
    quiz: {
      passingScore: 60,
      questions: [
        {
          id: 'q1',
          question: '¿Qué tipo de roca es más común en las tierras altas de la Luna?',
          options: ['Basalto', 'Anortosita', 'Granito', 'Mármol'],
          correct: 1,
          explanation:
            'La anortosita es la roca más común de las tierras altas lunares y está compuesta principalmente de feldespato.',
          type: 'multiple-choice',
        },
        {
          id: 'q2',
          question: '¿Cómo se llama la cuenca de impacto más grande de la Luna?',
          options: ['Cuenca Imbrium', 'Cuenca Polo Sur–Aitken', 'Cuenca Crisium', 'Mar de la Tranquilidad'],
          correct: 1,
          explanation:
            'La cuenca Polo Sur–Aitken tiene unos 2 500 km de diámetro y es la mayor de la Luna.',
          type: 'multiple-choice',
        },
        {
          id: 'q3',
          question: '¿Qué es el regolito lunar?',
          options: [
            'Una roca volcánica formada por lava',
            'Una capa de polvo y fragmentos de roca producida por impactos',
            'Un mineral rico en hierro',
            'Un gas que rodea la Luna',
          ],
          correct: 1,
          explanation:
            'El regolito es la capa de polvo, fragmentos de roca y vidrio que cubre la superficie lunar, resultado de millones de impactos de micrometeoritos.',
          type: 'multiple-choice',
        },
        {
          id: 'q4',
          question: '¿Por qué la Luna conserva mejor el registro de impactos antiguos que la Tierra?',
          options: [
            'Porque la Luna es más grande',
            'Porque no tiene atmósfera densa, agua líquida en la superficie ni tectónica de placas activa',
            'Porque está más cerca del Sol',
            'Porque tiene más volcanes activos',
          ],
          correct: 1,
          explanation:
            'En la Tierra, la atmósfera, el agua y la tectónica de placas alteran y borran los cráteres antiguos. La Luna carece de esos procesos, por eso conserva mejor el registro.',
          type: 'multiple-choice',
        },
        {
          id: 'q5',
          question: '¿Cómo se formaron los mares lunares?',
          options: [
            'Por impactos de cometas que trajeron agua',
            'Por erupciones de lava basáltica que rellenaron grandes cuencas',
            'Por la erosión de ríos antiguos',
            'Por la acción del viento solar sobre las rocas',
          ],
          correct: 1,
          explanation:
            'Los mares son llanuras de basalto formadas por erupciones de lava que rellenaron cuencas de impacto hace unos 3 000 a 3 500 millones de años.',
          type: 'multiple-choice',
        },
      ],
    },
  },

  // ============================================
  // 7. CIENCIA EN ACCIÓN (MÉTODO CIENTÍFICO)
  // ============================================
  {
    id: 'ciencia-lunar',
    title: '🔬 Ciencia en acción: investigar la Luna',
    subtitle: 'Cómo se construye y se comprueba el conocimiento científico',
    description:
      'Aprende a observar, preguntar, formular hipótesis y usar modelos para investigar fenómenos lunares. Una lección para pensar como científico.',
    difficulty: 'intermediate',
    duration: 30,
    category: 'ciencia',
    objectives: [
      'Identificar los pasos del método científico y aplicarlos a un fenómeno lunar',
      'Distinguir observación, hipótesis, teoría y modelo',
      'Reconocer los alcances y las limitaciones de las simulaciones',
      'Elaborar una pequeña investigación con datos y conclusiones',
    ],
    prerequisites: [],
    keyConcepts: [
      'Método científico',
      'Hipótesis',
      'Teoría',
      'Modelo',
      'Evidencia',
      'Medición',
    ],
    safetyNote:
      'Si tu investigación incluye observaciones al aire libre, hazlas acompañado de un adulto y en un lugar seguro. No mires al Sol directamente.',
    inquiryQuestions: [
      '¿Qué hace que una explicación sea científica?',
      '¿Qué puede mostrar una simulación y qué no?',
      '¿Cómo cambiarías tu conclusión si aparecieran nuevos datos?',
      '¿Por qué la ciencia necesita comunicar los resultados y revisarlos?',
    ],
    sources: [
      {
        title: 'NASA Science — How Do We Know?',
        url: 'https://science.nasa.gov/learn/basics-of-space-flight/',
      },
      {
        title: 'MINED — Ciencias Naturales, 7.º grado: Introducción al estudio de las ciencias naturales',
      },
      { title: 'NASA Science — Moon: Overview', url: 'https://science.nasa.gov/moon/' },
    ],
    sections: [
      {
        id: 'sec1',
        title: 'La ciencia es un proceso',
        type: 'theory',
        content: `La ciencia no es solo un conjunto de datos: es una forma de investigar y de pensar. El **método científico** se representa a menudo como una secuencia, pero en la práctica es flexible.

**Pasos frecuentes:**
1. **Observar:** notar un hecho o un patrón. Por ejemplo, la Luna cambia de apariencia cada noche.
2. **Preguntar:** formular una pregunta que se pueda investigar. ¿Por qué cambia la porción iluminada de la Luna?
3. **Hipotetizar:** proponer una explicación tentativa que pueda ponerse a prueba.
4. **Predecir:** deducir qué debería observarse si la hipótesis es correcta.
5. **Recoger datos:** observar, medir, experimentar o usar modelos.
6. **Analizar y concluir:** comparar los datos con la predicción y decidir si la hipótesis se apoya o no.
7. **Comunicar y revisar:** compartir los resultados para que otros los verifiquen, los critiquen o los amplíen.

**Vocabulario importante:**
• **Hipótesis:** explicación provisional que se puede comprobar. No es un capricho.
• **Teoría científica:** explicación ampliamente apoyada por muchas pruebas; no es una simple opinión.
• **Ley científica:** enunciado que describe una regularidad de la naturaleza, a menudo con formulación matemática.`,
      },
      {
        id: 'sec2',
        title: 'Modelos y simulaciones',
        type: 'theory',
        content: `Un **modelo** es una representación simplificada de un objeto o proceso. Un mapa, una maqueta del sistema solar y una simulación por computadora son modelos.

**¿Por qué se usan?**
• Permiten estudiar fenómenos demasiado grandes, pequeños, lentos o peligrosos para observarlos directamente.
• Ayudan a visualizar relaciones difíciles de imaginar, como la inclinación de la órbita lunar.
• Permiten probar ideas y hacer predicciones.

**Limitaciones:**
• Todo modelo simplifica la realidad: algunas cosas se exageran, se reducen o se omiten.
• Los resultados de la simulación dependen de los datos y de las reglas que se programaron.
• Un modelo no es una fotografía de la naturaleza; es una herramienta para pensar.

**Aplicación a esta aplicación:** en el simulador de fases, el tamaño de la Tierra, la Luna y las distancias no están a escala. Lo que se representa correctamente es la geometría de la iluminación. En el simulador de eclipses, las proporciones son aproximadas; su función es mostrar la alineación y las zonas de sombra. Cuando uses un modelo, pregúntate siempre: **¿qué representa bien y qué simplifica?**`,
      },
      {
        id: 'sec3',
        title: 'Medir y comparar',
        type: 'theory',
        content: `**Medir** es comparar una magnitud con una unidad. En astronomía, las distancias son tan grandes que se usan unidades especiales.

**Datos útiles para comparar:**
• Diámetro de la Tierra: 12 742 km.
• Diámetro de la Luna: 3 474 km.
• Distancia promedio Tierra-Luna: 384 400 km.

**Cálculos sencillos:**
• ¿Cuántas veces es mayor el diámetro de la Tierra que el de la Luna?
  12 742 ÷ 3 474 ≈ 3,7. La Tierra es aproximadamente 3,7 veces más ancha que la Luna.
• ¿Cuántos diámetros terrestres caben, aproximadamente, entre la Tierra y la Luna?
  384 400 ÷ 12 742 ≈ 30. Entre ambos astros caben, en fila, unos 30 planetas como la Tierra.

**Observar con proporciones:** la Luna se ve en el cielo con un diámetro angular de aproximadamente 0,5°, es decir, medio grado. Por eso puede quedar oculta tras un objeto pequeño que sostengas a la distancia de un brazo extendido. El Sol también se ve con un tamaño aparente parecido, y esa coincidencia es la que permite los eclipses totales y anulares.

**Idea clave:** comparar tamaños y distancias ayuda a comprender proporciones que la intuición exagera o minimiza.`,
      },
      {
        id: 'sec4',
        title: 'El caso del origen de la Luna',
        type: 'theory',
        content: `El origen de la Luna es un buen ejemplo de cómo trabaja la ciencia.

**Hipótesis en competencia:**
• **Fisión:** la Luna se desprendió de la Tierra.
• **Captura:** la Luna se formó en otro lugar y fue atrapada por la gravedad terrestre.
• **Gran impacto:** un cuerpo del tamaño de Marte chocó con la Tierra primitiva y los restos formaron la Luna.

**¿Qué evidencia se usa?**
• La composición de las rocas lunares, comparada con la de las rocas terrestres.
• La proporción de isótopos de oxígeno y otros elementos.
• El momento angular del sistema Tierra-Luna.
• Simulaciones y modelos de la dinámica del impacto.

**¿Por qué se prefiere la hipótesis del gran impacto?**
Porque explica mejor el conjunto de datos: la Luna es pobre en hierro en relación con la Tierra, tiene una composición de isótopos de oxígeno muy parecida a la terrestre y el sistema Tierra-Luna tiene un momento angular compatible con un gran impacto. No obstante, es una hipótesis científica perfectible: se sigue investigando y refinando con nuevos datos.

**Lección de ciencia:** no se trata de "creer" en una hipótesis, sino de evaluar cuánto y cómo explica la evidencia disponible.`,
      },
      {
        id: 'sec5',
        title: 'Actividad: Mi Investigación Lunar',
        type: 'activity',
        content: `**Mini proyecto de indagación:** diseña una investigación pequeña sobre un fenómeno lunar y comunica tus resultados.

**Propuestas de pregunta:**
• ¿Cómo cambia la porción iluminada de la Luna a lo largo de una semana?
• ¿Cambia la hora a la que sale la Luna cada noche?
• ¿Cómo influye el tamaño de un objeto en el cráter que forma al caer sobre arena?
• ¿Qué representan y qué simplifican los simuladores de esta aplicación?

**Pasos:**
1. Elige una pregunta y escribe una hipótesis.
2. Decide qué datos vas a recoger y cómo los vas a registrar en una tabla.
3. Observa o modela durante el tiempo previsto. Para observaciones astronómicas, pide ayuda a un adulto.
4. Analiza los datos: busca patrones, haz comparaciones y calcula promedios si es necesario.
5. Escribe una conclusión que responda a tu pregunta.
6. Comparte tus resultados con la clase y escucha las críticas. Si alguien propone una explicación mejor, revisa tu conclusión.

**Criterios de calidad:**
• La pregunta se puede responder con datos.
• La hipótesis se puede poner a prueba.
• Los datos se registran de forma ordenada y honesta.
• La conclusión se basa en los datos y reconoce sus limitaciones.
• Se citan las fuentes consultadas y se distingue lo observado de lo inferido.`,
      },
    ],
    quiz: {
      passingScore: 60,
      questions: [
        {
          id: 'q1',
          question: '¿Qué es una hipótesis científica?',
          options: [
            'Una suposición sin ninguna base que no se puede comprobar',
            'Una explicación provisional que puede ponerse a prueba con datos',
            'Una teoría definitiva que ya no cambia',
            'Una observación casual',
          ],
          correct: 1,
          explanation:
            'Una hipótesis es una explicación tentativa que debe poder contrastarse con observaciones o experimentos. Puede ser rechazada o modificada.',
          type: 'multiple-choice',
        },
        {
          id: 'q2',
          question: '¿Qué diferencia a una teoría científica de una opinión?',
          options: [
            'Que la teoría se basa en evidencias y se somete a prueba',
            'Que la teoría la propone una autoridad',
            'Que la opinión usa palabras más difíciles',
            'Que la teoría nunca puede cambiar',
          ],
          correct: 0,
          explanation:
            'Una teoría científica es una explicación respaldada por múltiples observaciones y pruebas. Por eso puede corregirse o ampliarse ante nuevas evidencias.',
          type: 'multiple-choice',
        },
        {
          id: 'q3',
          question: 'En un modelo de la Luna, ¿qué significa que las distancias no estén a escala?',
          options: [
            'Que el modelo no sirve para estudiar nada',
            'Que las distancias se representan exageradas o reducidas para poder observar el fenómeno',
            'Que la Luna real está más lejos cada año',
            'Que las distancias son inventadas sin relación con la realidad',
          ],
          correct: 1,
          explanation:
            'Un modelo puede simplificar las distancias para visualizar relaciones. Debe usarse con cuidado y explicar qué está representado y qué está simplificado.',
          type: 'multiple-choice',
        },
        {
          id: 'q4',
          question: 'Un estudiante observa que la Luna se ve más iluminada cada noche. ¿Cuál es la pregunta de investigación más adecuada?',
          options: [
            '¿Por qué la Luna Llena es más bonita?',
            '¿Cómo cambia la porción iluminada de la Luna a lo largo de los días y por qué?',
            '¿Qué día es Luna Llena?',
            '¿La Luna está hecha de queso?',
          ],
          correct: 1,
          explanation:
            'Una buena pregunta científica debe poder responderse con observaciones y datos. La opción correcta plantea cómo cambia el fenómeno y busca una explicación.',
          type: 'multiple-choice',
        },
        {
          id: 'q5',
          question: '¿Qué debe hacer un científico después de obtener datos?',
          options: [
            'Elegir solo los datos que confirman su hipótesis',
            'Analizarlos, compararlos con la predicción y comunicar los resultados',
            'Inventar una conclusión para que parezca interesante',
            'Ocultar los datos negativos',
          ],
          correct: 1,
          explanation:
            'La honestidad es esencial: se analizan todos los datos, se comparan con la predicción y se comunican los resultados, incluidos los que no apoyan la hipótesis.',
          type: 'multiple-choice',
        },
      ],
    },
    activities: [
      {
        id: 'act-investigacion',
        title: 'Mini proyecto de indagación lunar',
        description: 'Investiga una pregunta sobre la Luna y comunica tus resultados.',
        type: 'research',
        instructions: [
          'Elige una pregunta investigable y formula una hipótesis',
          'Diseña una tabla de datos y observa o modela el fenómeno',
          'Analiza los datos y escribe una conclusión basada en la evidencia',
          'Comparte tus resultados y cita las fuentes consultadas',
        ],
      },
    ],
  },
];
