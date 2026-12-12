window.EPIC_LOCALES = window.EPIC_LOCALES || {};
window.EPIC_LOCALES.es = {
  meta: {
    title: 'Epic Cash, a lo largo de la línea del precio — de 2020 a hoy',
    description: 'Seis años del precio de Epic Cash dibujados como una cronología. Cada punto de la línea es un evento: una reducción a la mitad, una falsificación, un exchange que cerró, un récord.'
  },
  ui: {
    langLabel: 'Idioma',
    themeLight: 'Cambiar al tema claro',
    themeDark: 'Cambiar al tema oscuro',
    shareLabel: 'Compartir',
    shareCopied: 'Enlace copiado',
    shareTitle: 'Copia el enlace a esta página, con su tarjeta de previsualización',

    embedKicker: 'Insertar',
    embedTitle: 'Pon esta línea de tiempo en tu web',
    embedNote: 'Copia el código de abajo y pégalo en cualquier página que acepte HTML. El marco muestra el mismo gráfico y los mismos eventos, y se mantiene al día solo.',
    embedCodeLabel: 'Código iframe',
    embedCopy: 'Copiar código',
    embedCopyLink: 'Copiar enlace',
    embedCopied: 'Copiado',
    embedLinkLabel: 'O solo el enlace',
    embedOpenFull: 'Abrir la línea de tiempo completa',
    heroNote: 'Una historia del precio de Epic Cash, de abril de 2020 a hoy',
    heroH1a: 'El precio del ',
    heroH1em: 'dinero justo',
    heroH1b: ', en una línea.',
    lede: 'Epic Cash nació **sin venta de tokens, sin premine y sin empresa**: cada moneda salió de una recompensa de bloque. Esa decisión, dibujada como una cronología: **la línea es el mercado** y los puntos son los días en que la red cambió bajo ella: una falsificación que obligó a retroceder la cadena, cuatro reducciones a la mitad en seis años, un exchange intervenido por la policía. Abre en abril de 2020 con un año en pantalla: desplázate y la página se queda quieta mientras los años pasan de lado, y después te deja seguir.',

    statHigh: 'Cierre más alto',
    statLow: 'Cierre más bajo',
    statSince: 'Desde el primer precio',

    chartTitle: 'Seis años, un año cada vez',
    chartHint: 'Desplázate para viajar. La página se detiene aquí mientras la línea recorre de 2020 a hoy, y después continúa hacia abajo.',
    chartAria: 'Precio de Epic Cash de 2020 a hoy, un año por pantalla, con {n} eventos anotados',
    stageAria: 'Cronología del precio de Epic Cash, desde 2020 hasta hoy',
    railAria: 'Los seis años completos: haz clic para saltar a un punto',
    keepScrolling: 'sigue bajando',
    swipeNote: 'desliza',
    today: 'hoy',
    close: 'Cerrar',
    prev: 'Evento anterior',
    next: 'Evento siguiente',
    eventListAria: 'Cronología de Epic Cash, todos los eventos',
    priceThatDay: '{price} ese día',
    beforeFirst: 'antes del primer precio',

    connecting: 'conectando…',
    liveStamp: 'en vivo · CoinGecko · {time} UTC',
    liveOffline: 'sin conexión en vivo · se muestra el cierre del {date}',
    change24h: '{change}% · 24 h',

    foot1: 'Historial de precios: cierres diarios en USD de CoinMarketCap, del 12 de abril de 2020 al último cierre. El primer año es fino — un solo exchange pequeño, pocas operaciones —, así que un día suelto puede subir o bajar un 40%. Precio en vivo de la API pública de CoinGecko, actualizado una vez por minuto.',
    foot2: 'Fechas de los eventos: el whitepaper de Epic Cash y su tabla de emisión, las notas de epic-supply, las notas de versión de GitHub de las versiones 2.15.0 y 3.4.0, los avisos de listado de BitMart y CoinEx, la incautación de TradeOgre en 2025 y el whitepaper de 2026 del proyecto. Es una cronología visual, no asesoramiento de inversión.',
    madeWith: 'Hecho con ♥ por',
    noscript: 'Esta cronología se dibuja con JavaScript, así que necesita que esté activado.',

    cat: {
      protocol: 'Protocolo',
      price: 'Precio',
      exchange: 'Exchange',
      research: 'Investigación',
      community: 'Comunidad'
    },
    months: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
  },
  events: {
    '2019-09-02': {
      title: 'Un lanzamiento justo, sin premine',
      body: 'El bloque #1 de Epic se minó el 1 de agosto de 2019 y la red se abrió al público un mes después. Sin venta de tokens, sin premine, sin participación de empresa: cada EPIC existente salió de una recompensa de bloque. El código es un fork de Grin, así que cada pago oculta quién lo envía, quién lo recibe y cuánto.'
    },
    '2020-04-13': {
      title: 'El suelo: un centavo',
      body: 'El precio más bajo que guardó cualquier rastreador: $0.01249. Casi nadie operaba, y durante meses todo el valor de mercado de la moneda fueron unos cientos de miles de dólares.'
    },
    '2020-06-29': {
      title: 'La primera reducción a la mitad',
      body: 'La era 2 empieza en el bloque 480.960 y la recompensa baja de 16 EPIC a 8 EPIC por bloque. Epic recorta la recompensa más rápido que Bitcoin a propósito: su oferta alcanza los primeros 19 años de Bitcoin en unos nueve años en vez de veinte.'
    },
    '2021-03-12': {
      title: 'Monedas falsas',
      body: 'Un fallo que Epic heredó de Grin permite reutilizar una prueba válida en otra salida, así que un atacante puede crear EPIC de la nada. Empiezan los informes de saldos extraños; unos 2,8 millones de monedas falsas llegan al principal exchange, ViteX.'
    },
    '2021-03-20': {
      title: 'ViteX detiene las operaciones',
      body: 'El mayor sitio de negociación de EPIC detiene el mercado. Dentro de ViteX, las monedas falsas ya se habían vendido: el cálculo del propio proyecto sitúa la pérdida en unos 6,6 BTC.'
    },
    '2021-04-05': {
      title: 'El retroceso al bloque 861.141',
      body: 'La versión 2.15.0 rebobina la cadena hasta el último bloque válido y cada nodo rechaza los inválidos para siempre. Es la única vez que la cadena de Epic se detuvo, y costó a los mineros unas 200.000 EPIC en recompensas.'
    },
    '2021-10-11': {
      title: 'La segunda reducción a la mitad',
      body: 'La era 3, en el bloque 1.157.760: 8 EPIC pasan a 4. Dos meses después el precio hace algo que el calendario de emisión no puede explicar.'
    },
    '2021-12-11': {
      title: 'El récord: $6.76',
      body: 'EPIC llega a $6.76 en un mercado pequeño y movido por particulares, unas 540 veces su mínimo de 2020. Es el precio más alto que la moneda ha marcado.'
    },
    '2022-04-04': {
      title: 'BitMart incorpora EPIC',
      body: 'BitMart abre EPIC/USDT como «listado principal exclusivo», la primera vez en dos años que un exchange mediano lleva la moneda.'
    },
    '2022-07-01': {
      title: 'BitMart retira EPIC',
      body: 'Tres meses después el exchange retira el par a petición del propio proyecto y da a los tenedores hasta septiembre para retirar sus monedas. El acceso, no la demanda, sigue decidiendo el precio.'
    },
    '2022-12-29': {
      title: 'Un 95% abajo',
      body: 'Después del máximo de 2021 el mercado se va, y 2022 cierra en unos $0.33: una caída de en torno al 95% y del -90% en el año, con la moneda negociándose en un solo sitio pequeño.'
    },
    '2023-06-03': {
      title: 'La tercera reducción a la mitad',
      body: 'La era 4, en el bloque 2.023.200: 4 EPIC pasan a 2. La recompensa es ahora una octava parte de la inicial, y ya están minadas más de 16 millones de las 21 millones de monedas.'
    },
    '2023-06-10': {
      title: 'Se fija el reparto de minería',
      body: 'La versión 3.4.0 congela la cuota de cada algoritmo para todas las eras siguientes: 48% ProgPow para tarjetas gráficas, 48% RandomX para procesadores, 4% Cuckatoo para ASIC. Los mineros ya no pueden discutir por la mezcla.'
    },
    '2024-04-03': {
      title: 'Dieciséis centavos',
      body: 'El mínimo de 2024: $0.166. Tres años después del récord, EPIC se negocia un 97% por debajo, sin listado en ningún exchange fuera de un puñado de sitios pequeños.'
    },
    '2024-11-15': {
      title: 'TradeOgre, por fin',
      body: 'Tras una campaña de la comunidad que empezó en 2020, TradeOgre abre un mercado de EPIC. En pocas semanas se convierte en el principal libro de órdenes de la moneda.'
    },
    '2025-03-15': {
      title: 'CoinEx va y viene',
      body: 'CoinEx listó EPIC/USDT en febrero de 2025 y lo retiró alrededor de un mes después. Marzo es el peor mes del año, con una caída del 38%.'
    },
    '2025-08-10': {
      title: 'La cuarta reducción a la mitad',
      body: 'La era 5, en el bloque 3.175.200: 2 EPIC pasan a 1. A partir de aquí la recompensa se mantiene hasta 2028, luego baja a 0.15625, y después sigue el mismo calendario que Bitcoin.'
    },
    '2025-09-18': {
      title: 'La policía se lleva TradeOgre',
      body: 'La policía federal canadiense incauta y cierra TradeOgre, el mayor sitio que le quedaba a EPIC. Sin un libro de órdenes digno de ese nombre, el precio cae a trece centavos a finales de octubre.'
    },
    '2025-11-23': {
      title: 'De vuelta a ochenta centavos',
      body: 'Un mes después del mínimo, EPIC sube cerca de un 480% hasta $0.80 mientras mineros y tenedores se pasan a pequeños sitios entre particulares. El volumen sigue siendo mínimo, así que el movimiento es violento en las dos direcciones.'
    },
    '2026-06-23': {
      title: 'Diecisiete centavos otra vez',
      body: 'El impulso se apaga y 2026 empieza con una bajada hasta $0.168 en junio, cerca del mínimo de 2024. Solo queda un sitio con liquidez, NonKYC, que negocia EPIC contra USDT y contra Monero.'
    },
    '2026-08-20': {
      title: 'El whitepaper de 2026',
      body: 'El proyecto publica una nueva edición y fija su nombre: Epic Private Internet Cash. Documenta siete años de mainnet, pone nombre al planificador de minería Feijoada y reconoce con franqueza que los swaps atómicos y la multifirma siguen siendo investigación, no código publicado.'
    },
    '2026-11-30': {
      title: 'El máximo de 2026: $1.09',
      body: 'Un segundo impulso lleva EPIC de $0.35 en octubre a $1.09 a finales de noviembre, su mejor precio desde 2022 y unas 160 veces el mínimo de 2020.'
    },
    '2026-12-11': {
      title: 'Ochenta y un centavos, y calma',
      body: 'El último cierre de esta historia: $0.81, con un valor de mercado cercano a $16 millones. Seis años después del primer precio, la moneda sigue minándose, sigue siendo privada y la siguen negociando muy pocas personas.'
    }
  }
};
