/* Italiano — traduzione della linea del tempo del prezzo di Epic Cash. */

window.EPIC_LOCALES = window.EPIC_LOCALES || {};

window.EPIC_LOCALES.it = {
  meta: {
    title: 'Epic Cash, lungo la linea del prezzo — dal 2020 a oggi',
    description: 'Sei anni del prezzo di Epic Cash come linea del tempo. Ogni punto sulla linea è un evento: un halving, una falsificazione, un exchange che ha chiuso, un record.'
  },

  ui: {
    langLabel: 'Lingua',
    themeLight: 'Passa al tema chiaro',
    themeDark: 'Passa al tema scuro',
    shareLabel: 'Condividi',
    shareCopied: 'Link copiato',
    shareTitle: 'Copia il link a questa pagina, con la sua scheda di anteprima',

    embedKicker: 'Incorpora',
    embedTitle: 'Metti questa linea del tempo sul tuo sito',
    embedNote: 'Copia il codice qui sotto e incollalo in qualsiasi pagina che accetti HTML. Il riquadro mostra lo stesso grafico e gli stessi eventi, e si tiene aggiornato da solo.',
    embedCodeLabel: 'Codice iframe',
    embedCopy: 'Copia codice',
    embedCopyLink: 'Copia link',
    embedCopied: 'Copiato',
    embedLinkLabel: 'O solo il link',
    embedOpenFull: 'Apri la linea del tempo completa',
    heroNote: 'Una storia del prezzo di Epic Cash, da aprile 2020 a oggi',
    heroH1a: 'Il prezzo della ',
    heroH1em: 'moneta equa',
    heroH1b: ', in una riga.',
    lede: 'Epic Cash è nato con **nessuna vendita di token, nessun premine e nessuna società**: ogni moneta è uscita da una ricompensa di blocco. Questa è quella decisione disegnata come linea del tempo — **la linea è il mercato**, i punti sono i giorni in cui la rete è cambiata sotto: una falsificazione che ha imposto un rollback, quattro halving in sei anni, un exchange sequestrato dalla polizia. Si apre ad aprile 2020 con un anno sullo schermo: scorri e la pagina resta ferma mentre gli anni passano di lato, poi ti lascia andare.',

    statHigh: 'Chiusura più alta',
    statLow: 'Chiusura più bassa',
    statSince: 'Dal primo prezzo',

    chartTitle: 'Sei anni, un anno alla volta',
    chartHint: 'Scorri per viaggiare. La pagina si ferma qui mentre la linea va dal 2020 a oggi, poi continua in basso.',
    chartAria: 'Prezzo di Epic Cash dal 2020 a oggi, un anno per schermo, con {n} eventi annotati',
    stageAria: 'Linea del tempo del prezzo di Epic Cash, dal 2020 a oggi',
    railAria: 'Tutti e sei gli anni: clicca per saltare a un punto',
    keepScrolling: 'continua a scorrere',
    swipeNote: 'scorri di lato',
    today: 'oggi',
    close: 'Chiudi',
    prev: 'Evento precedente',
    next: 'Evento successivo',
    eventListAria: 'Linea del tempo di Epic Cash, tutti gli eventi',
    priceThatDay: '{price} quel giorno',
    beforeFirst: 'prima del primo prezzo',

    connecting: 'connessione…',
    liveStamp: 'in diretta · CoinGecko · {time} UTC',
    liveOffline: 'dati in diretta non disponibili · chiusura del {date}',
    change24h: '{change}% · 24 h',

    foot1: 'Storico dei prezzi: chiusure giornaliere in USD da CoinMarketCap, dal 12 aprile 2020 all’ultima chiusura. Il primo anno è sottile — un piccolo exchange, pochi scambi — quindi un solo giorno può saltare del 40% e tornare. Prezzo in diretta dall’API pubblica di CoinGecko, aggiornato una volta al minuto.',
    foot2: 'Date degli eventi: il whitepaper di Epic Cash e la sua tabella di emissione, le note di epic-supply, le note di rilascio su GitHub per le versioni 2.15.0 e 3.4.0, gli avvisi di quotazione di BitMart e CoinEx, il sequestro di TradeOgre nel 2025 e il whitepaper 2026 del progetto. È una linea del tempo visiva, non un consiglio di investimento.',
    madeWith: 'Fatto con ♥ da',
    noscript: 'Questa linea del tempo si disegna con JavaScript, quindi serve attivarlo.',

    cat: {
      protocol: 'Protocollo',
      price: 'Prezzo',
      exchange: 'Exchange',
      research: 'Ricerca',
      community: 'Comunità'
    },
    months: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']
  },

  events: {
    '2019-09-02': {
      title: 'Un lancio equo, senza premine',
      body: 'Il blocco #1 di Epic è stato estratto il 1° agosto 2019 e la rete si è aperta al pubblico un mese dopo. Nessuna vendita di token, nessun premine, nessuna quota della società: ogni EPIC esistente è uscita da una ricompensa di blocco. Il codice è un fork di Grin, quindi ogni pagamento nasconde mittente, destinatario e importo.'
    },
    '2020-04-13': {
      title: 'Il fondo: un centesimo',
      body: 'Il prezzo più basso che qualsiasi tracker abbia conservato: $0.01249. Quasi nessuno scambiava, e per mesi il valore di mercato dell’intera moneta è stato di poche centinaia di migliaia di dollari.'
    },
    '2020-06-29': {
      title: 'Il primo halving',
      body: 'L’era 2 inizia al blocco 480.960 e la ricompensa scende da 16 EPIC a 8 EPIC per blocco. Epic taglia la ricompensa più in fretta di Bitcoin di proposito: la sua offerta raggiunge i primi 19 anni di Bitcoin in circa nove anni invece di venti.'
    },
    '2021-03-12': {
      title: 'Monete false',
      body: 'Un difetto che Epic ha ereditato da Grin permette di riusare una prova valida su un altro output, così un attaccante può creare EPIC dal nulla. Iniziano le segnalazioni di saldi strani; circa 2,8 milioni di monete false arrivano al principale exchange, ViteX.'
    },
    '2021-03-20': {
      title: 'ViteX ferma gli scambi',
      body: 'Il maggiore mercato per EPIC sospende le contrattazioni. Dentro ViteX le monete false erano già state vendute: la stima del progetto stesso parla di una perdita di circa 6,6 BTC.'
    },
    '2021-04-05': {
      title: 'Il rollback al blocco 861.141',
      body: 'La versione 2.15.0 riporta la catena all’ultimo blocco valido e ogni nodo rifiuta per sempre quelli non validi. È l’unica volta in cui la catena di Epic si è fermata, ed è costata ai miner circa 200.000 EPIC di ricompense.'
    },
    '2021-10-11': {
      title: 'Il secondo halving',
      body: 'L’era 3, al blocco 1.157.760: 8 EPIC diventano 4. Due mesi dopo il prezzo fa qualcosa che il calendario dell’emissione non spiega.'
    },
    '2021-12-11': {
      title: 'Il record: $6.76',
      body: 'EPIC tocca il massimo a $6.76 in un mercato sottile, guidato dai piccoli risparmiatori, circa 540 volte il minimo del 2020. È il prezzo più alto che la moneta abbia mai segnato.'
    },
    '2022-04-04': {
      title: 'BitMart prende EPIC',
      body: 'BitMart apre EPIC/USDT come “quotazione primaria esclusiva”, la prima volta in due anni che un exchange di medie dimensioni tratta la moneta.'
    },
    '2022-07-01': {
      title: 'BitMart lascia EPIC',
      body: 'Tre mesi dopo l’exchange toglie la coppia su richiesta del progetto stesso e dà ai possessori tempo fino a settembre per prelevare. È l’accesso, non la domanda, a decidere il prezzo.'
    },
    '2022-12-29': {
      title: 'Giù del 95%',
      body: 'Dopo il massimo del 2021 il mercato se ne va, e il 2022 chiude a circa $0.33: un calo di circa il 95% e del -90% nell’anno, con la moneta scambiata su un solo piccolo mercato.'
    },
    '2023-06-03': {
      title: 'Il terzo halving',
      body: 'L’era 4, al blocco 2.023.200: 4 EPIC diventano 2. La ricompensa è ora un ottavo di quella iniziale, e più di 16 milioni dei 21 milioni di monete sono già estratte.'
    },
    '2023-06-10': {
      title: 'La divisione del mining è fissata',
      body: 'La versione 3.4.0 congela la quota di ogni algoritmo per tutte le ere successive a questa: 48% ProgPow per le schede grafiche, 48% RandomX per i processori, 4% Cuckatoo per gli ASIC. I miner non possono più discutere sulla ripartizione.'
    },
    '2024-04-03': {
      title: 'Sedici centesimi',
      body: 'Il minimo del 2024: $0.166. Tre anni dopo il record, EPIC si scambia il 97% sotto, senza quotazioni su exchange fuori da una manciata di piccoli siti.'
    },
    '2024-11-15': {
      title: 'TradeOgre, finalmente',
      body: 'Dopo una campagna della comunità iniziata nel 2020, TradeOgre apre un mercato EPIC. In poche settimane diventa il principale book di ordini della moneta.'
    },
    '2025-03-15': {
      title: 'CoinEx arriva e se ne va',
      body: 'CoinEx ha quotato EPIC/USDT a febbraio 2025 e l’ha tolta circa un mese dopo. Marzo è il mese peggiore dell’anno, con un calo del 38%.'
    },
    '2025-08-10': {
      title: 'Il quarto halving',
      body: 'L’era 5, al blocco 3.175.200: 2 EPIC diventano 1. Da qui la ricompensa resta ferma fino al 2028, poi scende a 0.15625, e dopo segue lo stesso calendario di Bitcoin.'
    },
    '2025-09-18': {
      title: 'La polizia sequestra TradeOgre',
      body: 'La polizia federale canadese sequestra e chiude TradeOgre, il più grande mercato rimasto per EPIC. Senza un book di ordini vero, a fine ottobre il prezzo scende a tredici centesimi.'
    },
    '2025-11-23': {
      title: 'Di nuovo a ottanta centesimi',
      body: 'Un mese dopo il minimo, EPIC risale di circa il 480% a $0.80 mentre miner e possessori passano a piccoli mercati peer-to-peer. I volumi restano minimi, quindi il movimento è violento in entrambe le direzioni.'
    },
    '2026-06-23': {
      title: 'Di nuovo diciassette centesimi',
      body: 'La spinta si esaurisce e il 2026 si apre con una discesa a $0.168 a giugno, vicino al minimo del 2024. Resta un solo mercato liquido, NonKYC, che scambia EPIC contro USDT e contro Monero.'
    },
    '2026-08-20': {
      title: 'Il whitepaper 2026',
      body: 'Il progetto pubblica una nuova edizione e fissa il suo nome: Epic Private Internet Cash. Documenta sette anni di mainnet, dà un nome allo scheduler di mining, Feijoada, e ammette che gli atomic swap e il multisig sono ancora ricerca, non codice rilasciato.'
    },
    '2026-11-30': {
      title: 'Il massimo del 2026: $1.09',
      body: 'Una seconda spinta porta EPIC da $0.35 di ottobre a $1.09 a fine novembre, il prezzo migliore dal 2022 e circa 160 volte il minimo del 2020.'
    },
    '2026-12-11': {
      title: 'Ottantuno centesimi, e silenzio',
      body: 'L’ultima chiusura di questa storia: $0.81, con un valore di mercato vicino a 16 milioni di dollari. Sei anni dopo il primo prezzo, la moneta è ancora estratta, ancora privata e ancora scambiata da pochissime persone.'
    }
  }
};
