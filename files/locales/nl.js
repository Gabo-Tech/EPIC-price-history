window.EPIC_LOCALES = window.EPIC_LOCALES || {};
window.EPIC_LOCALES.nl = {
  meta: {
    title: 'Epic Cash, langs de prijslijn \u2014 2020 tot nu',
    description: 'Zes jaar Epic Cash-prijs als tijdlijn. Elke stip op de lijn is een gebeurtenis: een halvering, een vervalsing, een beurs die sloot, een record.'
  },
  ui: {
    langLabel: 'Taal',
    themeLight: 'Naar het lichte thema',
    themeDark: 'Naar het donkere thema',
    shareLabel: 'Delen',
    shareCopied: 'Link gekopieerd',
    shareTitle: 'Kopieer de link naar deze pagina, met de voorbeeldkaart',

    embedKicker: 'Insluiten',
    embedTitle: 'Zet deze tijdlijn op je eigen site',
    embedNote: 'Kopieer de code hieronder en plak hem in een pagina die HTML aanvaardt. Het kader toont dezelfde grafiek en dezelfde gebeurtenissen, en blijft vanzelf actueel.',
    embedCodeLabel: 'Iframe-code',
    embedCopy: 'Code kopi\u00ebren',
    embedCopyLink: 'Link kopi\u00ebren',
    embedCopied: 'Gekopieerd',
    embedLinkLabel: 'Of gewoon de link',
    embedOpenFull: 'De volledige tijdlijn openen',
    heroNote: 'Een prijsgeschiedenis van Epic Cash, van april 2020 tot nu',
    heroH1a: 'De prijs van ',
    heroH1em: 'eerlijk geld',
    heroH1b: ', in \u00e9\u00e9n lijn.',
    lede: 'Epic Cash begon met **geen tokenverkoop, geen premine en geen bedrijf**: elke munt kwam uit een blokbeloning. Dat besluit staat hier als tijdlijn \u2014 **de lijn is de markt**, de stippen zijn de dagen waarop het netwerk eronder veranderde: een vervalsing die een rollback afdwong, vier halveringen in zes jaar, een beurs die de politie in beslag nam. Hij opent in april 2020 met een jaar in beeld: scroll en de pagina blijft staan terwijl de jaren zijwaarts passeren, en laat je daarna gaan.',

    statHigh: 'Hoogste slotkoers',
    statLow: 'Laagste slotkoers',
    statSince: 'Sinds de eerste koers',

    chartTitle: 'Zes jaar, een jaar per keer',
    chartHint: 'Scroll om te reizen. De pagina blijft hier staan terwijl de lijn van 2020 tot nu loopt, en gaat daarna verder naar beneden.',
    chartAria: 'Epic Cash-prijs van 2020 tot nu, een jaar per scherm, met {n} toegelichte gebeurtenissen',
    stageAria: 'Tijdlijn van de Epic Cash-prijs, van 2020 tot nu',
    railAria: 'De hele zes jaar: klik om naar een punt te springen',
    keepScrolling: 'blijf scrollen',
    swipeNote: 'veeg opzij',
    today: 'nu',
    close: 'Sluiten',
    prev: 'Vorige gebeurtenis',
    next: 'Volgende gebeurtenis',
    eventListAria: 'Epic Cash-tijdlijn, alle gebeurtenissen',
    priceThatDay: '{price} die dag',
    beforeFirst: 'voor de eerste koers',

    connecting: 'verbinden\u2026',
    liveStamp: 'live \u00b7 CoinGecko \u00b7 {time} UTC',
    liveOffline: 'geen live feed \u00b7 slotkoers van {date}',
    change24h: '{change}% \u00b7 24 uur',

    foot1: 'Prijsgeschiedenis: dagelijkse slotkoersen in USD van CoinMarketCap, van 12 april 2020 tot de laatste slotkoers. Het eerste jaar is dun \u2014 \u00e9\u00e9n kleine beurs, weinig handel \u2014 dus losse dagen springen 40% en weer terug. Live prijs van de publieke CoinGecko-API, \u00e9\u00e9n keer per minuut vernieuwd.',
    foot2: 'Datums van gebeurtenissen: het Epic Cash-whitepaper en de emissietabel, de notities bij epic-supply, de GitHub-releaseopmerkingen bij versie 2.15.0 en 3.4.0, de notificaties van BitMart en CoinEx, de inbeslagname van TradeOgre in 2025 en het whitepaper van 2026. Een visuele tijdlijn, geen beleggingsadvies.',
    madeWith: 'Gemaakt met \u2665 door',
    noscript: 'Deze tijdlijn tekent zich met JavaScript, dus dat moet aan staan.',

    cat: {
      protocol: 'Protocol',
      price: 'Prijs',
      exchange: 'Beurs',
      research: 'Onderzoek',
      community: 'Community'
    },
    months: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
  },

  events: {
    '2019-09-02': {
      title: 'Een eerlijke start, geen premine',
      body: 'Epic-blok #1 werd op 1 augustus 2019 gedolven en een maand later ging het netwerk open voor het publiek. Geen tokenverkoop, geen premine, geen aandeel voor een bedrijf: elke EPIC die bestond kwam uit een blokbeloning. De code is een fork van Grin, dus elke betaling verbergt afzender, ontvanger en bedrag.'
    },
    '2020-04-13': {
      title: 'De bodem: één cent',
      body: 'De laagste prijs die een tracker ooit bijhield: $0.01249. Bijna niemand handelde, en maandenlang was de volledige marktwaarde van de munt een paar honderdduizend dollar.'
    },
    '2020-06-29': {
      title: 'De eerste halvering',
      body: 'Era 2 begint bij blok 480,960 en de beloning zakt van 16 EPIC naar 8 EPIC per blok. Epic verlaagt de beloning bewust sneller dan Bitcoin: het aanbod haalt de eerste 19 jaar van Bitcoin in ongeveer negen jaar in, in plaats van twintig.'
    },
    '2021-03-12': {
      title: 'Valse munten',
      body: 'Een fout die Epic van Grin erfde, laat toe dat één geldig bewijs opnieuw wordt gebruikt voor een andere output, zodat een aanvaller EPIC uit het niets kan maken. Meldingen van vreemde saldo’s beginnen; ongeveer 2,8 miljoen vervalste munten bereiken de belangrijkste beurs, ViteX.'
    },
    '2021-03-20': {
      title: 'ViteX stopt de handel',
      body: 'De grootste handelsplaats voor EPIC legt de markt stil. Binnen ViteX waren de vervalste munten al verkocht: de eigen schatting van het project zet het verlies op ongeveer 6.6 BTC.'
    },
    '2021-04-05': {
      title: 'De rollback naar blok 861,141',
      body: 'Release 2.15.0 spoelt de keten terug naar het laatste geldige blok en elke node verwerpt de ongeldige blokken voorgoed. Het is de enige keer dat de Epic-keten stopte, en het kostte miners ongeveer 200,000 EPIC aan beloningen.'
    },
    '2021-10-11': {
      title: 'De tweede halvering',
      body: 'Era 3, bij blok 1,157,760: 8 EPIC wordt 4. Twee maanden later doet de prijs iets wat het emissieschema niet kan verklaren.'
    },
    '2021-12-11': {
      title: 'Het record: $6.76',
      body: 'EPIC piekt op $6.76 in een dunne markt die door particulieren wordt gedreven, ongeveer 540 keer de bodem van 2020. Het is de hoogste prijs die de munt ooit heeft gehaald.'
    },
    '2022-04-04': {
      title: 'BitMart neemt EPIC op',
      body: 'BitMart opent EPIC/USDT als “exclusieve primaire notering”, de eerste keer in twee jaar dat een middelgrote beurs de munt voert.'
    },
    '2022-07-01': {
      title: 'BitMart laat EPIC vallen',
      body: 'Drie maanden later haalt de beurs het paar van de lijst op eigen verzoek van het project, en houders krijgen tot september om hun munten op te nemen. Toegang, niet vraag, blijft de prijs bepalen.'
    },
    '2022-12-29': {
      title: '95% eraf',
      body: 'Na de top van 2021 verdwijnt de markt, en 2022 sluit op ongeveer $0.33: een daling van ruwweg 95% en -90% voor het jaar, met de munt alleen nog op één kleine handelsplaats.'
    },
    '2023-06-03': {
      title: 'De derde halvering',
      body: 'Era 4, bij blok 2,023,200: 4 EPIC wordt 2. De beloning is nu een achtste van de start, en meer dan 16 miljoen van de 21 miljoen munten zijn al gedolven.'
    },
    '2023-06-10': {
      title: 'De mijnbouwverdeling ligt vast',
      body: 'Versie 3.4.0 bevriest het aandeel van elk algoritme voor elke era na deze: 48% ProgPow voor grafische kaarten, 48% RandomX voor processoren, 4% Cuckatoo voor ASIC’s. Miners kunnen niet meer discussiëren over de mix.'
    },
    '2024-04-03': {
      title: 'Zestien cent',
      body: 'De bodem van 2024: $0.166. Drie jaar na het record noteert EPIC 97% daaronder, zonder notering op een beurs buiten een handvol kleine sites.'
    },
    '2024-11-15': {
      title: 'TradeOgre, eindelijk',
      body: 'Na een campagne van de community die in 2020 begon, opent TradeOgre een EPIC-markt. Binnen weken wordt het het belangrijkste orderboek voor de munt.'
    },
    '2025-03-15': {
      title: 'CoinEx komt en gaat',
      body: 'CoinEx noteerde EPIC/USDT in februari 2025 en haalde het er ongeveer een maand later weer af. Maart is de slechtste maand van het jaar, 38% eraf.'
    },
    '2025-08-10': {
      title: 'De vierde halvering',
      body: 'Era 5, bij blok 3,175,200: 2 EPIC wordt 1. Vanaf hier blijft de beloning gelijk tot 2028, dan zakt hij naar 0.15625, en daarna volgt hij het schema van Bitcoin.'
    },
    '2025-09-18': {
      title: 'De politie neemt TradeOgre over',
      body: 'De Canadese federale politie neemt TradeOgre in beslag en sluit het, de grootste handelsplaats die EPIC nog had. Zonder noemenswaardig orderboek zakt de prijs eind oktober naar dertien cent.'
    },
    '2025-11-23': {
      title: 'Weer tachtig cent',
      body: 'Een maand na de bodem stijgt EPIC ongeveer 480% naar $0.80, terwijl miners en houders naar kleine peer-to-peer-handelsplaatsen trekken. Het volume blijft klein, dus de beweging is heftig in beide richtingen.'
    },
    '2026-06-23': {
      title: 'Weer zeventien cent',
      body: 'De rally vervaagt en 2026 begint met een daling terug naar $0.168 in juni, dicht bij de bodem van 2024. Er is nog maar één liquide handelsplaats over, NonKYC, die EPIC verhandelt tegen USDT en tegen Monero.'
    },
    '2026-08-20': {
      title: 'Het whitepaper van 2026',
      body: 'Het project publiceert een nieuwe editie en legt de naam vast: Epic Private Internet Cash. Het documenteert zeven jaar mainnet, noemt de mijnbouwscheduler Feijoada, en geeft toe dat atomic swaps en multisig nog onderzoek zijn, geen uitgebrachte code.'
    },
    '2026-11-30': {
      title: 'De top van 2026: $1.09',
      body: 'Een tweede rally brengt EPIC van $0.35 in oktober naar $1.09 eind november, de beste prijs sinds 2022 en ongeveer 160 keer de bodem van 2020.'
    },
    '2026-12-11': {
      title: 'Eenentachtig cent, en stil',
      body: 'De laatste slotkoers in deze geschiedenis: $0.81, met een marktwaarde rond $16 miljoen. Zes jaar na de eerste koers wordt de munt nog steeds gedolven, is hij nog steeds privé, en handelen er nog steeds heel weinig mensen in.'
    }
  }
};
