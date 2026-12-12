/* Valencià — traducció de la línia temporal del preu d’Epic Cash. */

window.EPIC_LOCALES = window.EPIC_LOCALES || {};

window.EPIC_LOCALES.ca = {
  meta: {
    title: 'Epic Cash, al llarg de la línia del preu — 2020 fins a hui',
    description: 'Sis anys del preu d’Epic Cash com una línia temporal. Cada punt de la línia és un fet: un halving, una falsificació, un exchange que va tancar, un rècord.'
  },

  ui: {
    langLabel: 'Idioma',
    themeLight: 'Canviar al tema clar',
    themeDark: 'Canviar al tema fosc',
    shareLabel: 'Comparteix',
    shareCopied: 'Enllaç copiat',
    shareTitle: 'Copia l’enllaç a esta pàgina, amb la seua targeta de previsualització',

    embedKicker: 'Incrustar',
    embedTitle: 'Posa esta línia de temps en la teua web',
    embedNote: 'Copia el codi de baix i pega’l en qualsevol pàgina que accepte HTML. El marc mostra el mateix gràfic i els mateixos fets, i es manté al dia tot sol.',
    embedCodeLabel: 'Codi iframe',
    embedCopy: 'Copiar codi',
    embedCopyLink: 'Copiar enllaç',
    embedCopied: 'Copiat',
    embedLinkLabel: 'O només l’enllaç',
    embedOpenFull: 'Obrir la línia de temps completa',
    heroNote: 'Una història del preu d’Epic Cash, d’abril de 2020 fins a hui',
    heroH1a: 'El preu dels ',
    heroH1em: 'diners justos',
    heroH1b: ', en una línia.',
    lede: 'Epic Cash va nàixer amb **cap venda de tokens, cap premine i cap empresa**: cada moneda va eixir d’una recompensa de bloc. Esta és eixa decisió dibuixada com una línia temporal — **la línia és el mercat**, i els punts són els dies en què la xarxa va canviar per davall: una falsificació que va forçar una reversió de la cadena, quatre halvings en sis anys, un exchange confiscat per la policia. Comença a l’abril de 2020 amb un any en pantalla: fes scroll i la pàgina es queda quieta mentres els anys passen de costat, i després et deixa continuar.',

    statHigh: 'Tancament més alt',
    statLow: 'Tancament més baix',
    statSince: 'Des del primer preu',

    chartTitle: 'Sis anys, un any a la vegada',
    chartHint: 'Fes scroll per viatjar. La pàgina es deté ací mentres la línia recorre de 2020 fins a hui, i després continua cap avall.',
    chartAria: 'Preu d’Epic Cash de 2020 fins a hui, un any per pantalla, amb {n} fets anotats',
    stageAria: 'Línia temporal del preu d’Epic Cash, des de 2020 fins a hui',
    railAria: 'Els sis anys sencers: fes clic per a saltar a un punt',
    keepScrolling: 'continua baixant',
    swipeNote: 'llisca',
    today: 'hui',
    close: 'Tancar',
    prev: 'Fet anterior',
    next: 'Fet següent',
    eventListAria: 'Línia temporal d’Epic Cash, tots els fets',
    priceThatDay: '{price} eixe dia',
    beforeFirst: 'abans del primer preu',

    connecting: 'connectant…',
    liveStamp: 'en directe · CoinGecko · {time} UTC',
    liveOffline: 'sense connexió en directe · es mostra el tancament del {date}',
    change24h: '{change}% · 24 h',

    foot1: 'Història del preu: tancaments diaris en USD de CoinMarketCap, del 12 d’abril de 2020 a l’últim tancament. El primer any és prim — un exchange xicotet, poques operacions — així que un sol dia pot pujar un 40% i tornar. Preu en directe de l’API pública de CoinGecko, actualitzat una vegada per minut.',
    foot2: 'Dates dels fets: el whitepaper d’Epic Cash i la seua taula d’emissió, les notes d’epic-supply, les notes de publicació de GitHub per a les versions 2.15.0 i 3.4.0, els avisos de cotització de BitMart i CoinEx, el decomís de TradeOgre en 2025 i el whitepaper 2026 del projecte. És una línia temporal visual, no assessorament d’inversió.',
    madeWith: 'Fet amb ♥ per',
    noscript: 'Esta línia temporal es dibuixa amb JavaScript, així que cal tindre’l activat.',

    cat: {
      protocol: 'Protocol',
      price: 'Preu',
      exchange: 'Exchange',
      research: 'Recerca',
      community: 'Comunitat'
    },
    months: ['gen', 'feb', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'des']
  },

  events: {
    '2019-09-02': {
      title: 'Un llançament just, sense premine',
      body: 'El bloc número 1 d’Epic es va minar l’1 d’agost de 2019 i la xarxa es va obrir al públic un mes després. Cap venda de tokens, cap premine, cap participació d’empresa: cada EPIC que existix va eixir d’una recompensa de bloc. El codi és un fork de Grin, així que cada pagament amaga qui l’envia, qui el rep i quant.'
    },
    '2020-04-13': {
      title: 'El mínim: un cèntim',
      body: 'El preu més baix que va guardar cap rastrejador: $0.01249. Gairebé ningú no operava, i durant mesos tot el valor de mercat de la moneda va ser d’uns quants cents mil dòlars.'
    },
    '2020-06-29': {
      title: 'El primer halving',
      body: 'L’era 2 comença en el bloc 480,960 i la recompensa baixa de 16 EPIC a 8 EPIC per bloc. Epic retalla la recompensa més de pressa que Bitcoin a propòsit: la seua oferta arriba als primers 19 anys de Bitcoin en uns nou anys en compte de vint.'
    },
    '2021-03-12': {
      title: 'Monedes falsificades',
      body: 'Un defecte que Epic va heretar de Grin permet reutilitzar una prova vàlida en una altra eixida, així que un atacant pot crear EPIC del no-res. Comencen els avisos de saldos estranys; uns 2.8 milions de monedes falsificades arriben a l’exchange principal, ViteX.'
    },
    '2021-03-20': {
      title: 'ViteX deixa de cotitzar',
      body: 'La plataforma més gran per a EPIC atura el mercat. Dins de ViteX, les monedes falsificades ja s’havien venut: l’estimació del mateix projecte situa la pèrdua en uns 6.6 BTC.'
    },
    '2021-04-05': {
      title: 'La reversió fins al bloc 861,141',
      body: 'La versió 2.15.0 fa retrocedir la cadena fins a l’últim bloc vàlid i cada node rebutja els blocs invàlids per sempre. És l’única vegada que la cadena d’Epic es va detindre, i va costar als miners uns 200,000 EPIC en recompenses.'
    },
    '2021-10-11': {
      title: 'El segon halving',
      body: 'L’era 3, en el bloc 1,157,760: 8 EPIC passen a 4. Dos mesos després el preu fa una cosa que el calendari d’emissió no pot explicar.'
    },
    '2021-12-11': {
      title: 'El rècord: $6.76',
      body: 'EPIC arriba al màxim de $6.76 en un mercat prim i mogut per particulars, unes 540 vegades el mínim de 2020. És el preu més alt que la moneda ha marcat mai.'
    },
    '2022-04-04': {
      title: 'BitMart incorpora EPIC',
      body: 'BitMart obri EPIC/USDT com una “cotització primària exclusiva”, la primera vegada en dos anys que un exchange mitjà porta la moneda.'
    },
    '2022-07-01': {
      title: 'BitMart deixa EPIC',
      body: 'Tres mesos després l’exchange retira el parell a petició del mateix projecte, i dona als posseïdors fins a setembre per a retirar. L’accés, no la demanda, continua decidint el preu.'
    },
    '2022-12-29': {
      title: 'Un 95% a baix',
      body: 'Després del màxim de 2021 el mercat se’n va, i 2022 tanca en uns $0.33: una caiguda d’aproximadament el 95% i -90% en l’any, amb la moneda cotitzant en un sol mercat xicotet.'
    },
    '2023-06-03': {
      title: 'El tercer halving',
      body: 'L’era 4, en el bloc 2,023,200: 4 EPIC passen a 2. La recompensa és ara una octava part de la del llançament, i més de 16 milions de les 21 milions de monedes ja estan minades.'
    },
    '2023-06-10': {
      title: 'Es fixa el repartiment de mineria',
      body: 'La versió 3.4.0 fixa la part de cada algoritme per a cada era a partir d’esta: 48% ProgPow per a targetes gràfiques, 48% RandomX per a processadors, 4% Cuckatoo per a ASICs. Els miners ja no poden discutir per la barreja.'
    },
    '2024-04-03': {
      title: 'Setze cèntims',
      body: 'El mínim de 2024: $0.166. Tres anys després del rècord, EPIC cotitza un 97% per davall, sense cap exchange fora d’un grapat de llocs xicotets.'
    },
    '2024-11-15': {
      title: 'TradeOgre, per fi',
      body: 'Després d’una campanya de la comunitat que va començar en 2020, TradeOgre obri un mercat d’EPIC. En poques setmanes es convertix en el llibre d’ordes principal de la moneda.'
    },
    '2025-03-15': {
      title: 'CoinEx arriba i se’n va',
      body: 'CoinEx va cotitzar EPIC/USDT al febrer de 2025 i el va retirar aproximadament un mes després. Març és el pitjor mes de l’any, amb una caiguda del 38%.'
    },
    '2025-08-10': {
      title: 'El quart halving',
      body: 'L’era 5, en el bloc 3,175,200: 2 EPIC passen a 1. A partir d’ací la recompensa es manté fins a 2028, després baixa a 0.15625, i a continuació seguix el mateix calendari que Bitcoin.'
    },
    '2025-09-18': {
      title: 'La policia s’emporta TradeOgre',
      body: 'La policia federal canadenca confisca i tanca TradeOgre, el mercat més gran que quedava per a EPIC. Sense un llibre d’ordes pròpiament dit, el preu cau a tretze cèntims a finals d’octubre.'
    },
    '2025-11-23': {
      title: 'De nou a huitanta cèntims',
      body: 'Un mes després del mínim, EPIC puja uns 480% fins a $0.80 mentres miners i posseïdors es mouen a mercats xicotets entre particulars. El volum continua sent minúscul, així que el moviment és violent en les dos direccions.'
    },
    '2026-06-23': {
      title: 'Dèsset cèntims una altra vegada',
      body: 'La pujada es desfà i 2026 comença amb una caiguda fins a $0.168 al juny, prop del mínim de 2024. Només queda un mercat líquid, NonKYC, que cotitza EPIC contra USDT i contra Monero.'
    },
    '2026-08-20': {
      title: 'El whitepaper de 2026',
      body: 'El projecte publica una nova edició i fixa el seu nom: Epic Private Internet Cash. Documenta set anys de mainnet, dona nom al planificador de mineria Feijoada, i reconeix que els intercanvis atòmics i el multisig encara són recerca, no codi publicat.'
    },
    '2026-11-30': {
      title: 'El màxim de 2026: $1.09',
      body: 'Una segona pujada porta EPIC de $0.35 a l’octubre fins a $1.09 a finals de novembre, el seu millor preu des de 2022 i unes 160 vegades el mínim de 2020.'
    },
    '2026-12-11': {
      title: 'Huitanta-un cèntims, i tranquil·litat',
      body: 'L’últim tancament d’esta història: $0.81, amb un valor de mercat prop de $16 milions. Sis anys després del primer preu, la moneda encara es mina, encara és privada, i encara la compra molt poca gent.'
    }
  }
};
