window.EPIC_LOCALES = window.EPIC_LOCALES || {};
window.EPIC_LOCALES.pt = {
  meta: {
    title: 'Epic Cash, ao longo da linha do preço — de 2020 até hoje',
    description: 'Seis anos do preço da Epic Cash desenhados como uma cronologia. Cada ponto da linha é um acontecimento: um halving, uma falsificação, uma exchange que fechou, um recorde.'
  },
  ui: {
    langLabel: 'Idioma',
    themeLight: 'Mudar para o tema claro',
    themeDark: 'Mudar para o tema escuro',
    shareLabel: 'Partilhar',
    shareCopied: 'Ligação copiada',
    shareTitle: 'Copia a ligação para esta página, com o seu cartão de pré-visualização',

    embedKicker: 'Incorporar',
    embedTitle: 'Põe esta linha temporal no teu site',
    embedNote: 'Copia o código abaixo e cola-o em qualquer página que aceite HTML. A moldura mostra o mesmo gráfico e os mesmos acontecimentos, e mantém-se atualizada sozinha.',
    embedCodeLabel: 'Código iframe',
    embedCopy: 'Copiar código',
    embedCopyLink: 'Copiar ligação',
    embedCopied: 'Copiado',
    embedLinkLabel: 'Ou só a ligação',
    embedOpenFull: 'Abrir a linha temporal completa',
    heroNote: 'Uma história do preço da Epic Cash, de abril de 2020 até hoje',
    heroH1a: 'O preço do ',
    heroH1em: 'dinheiro justo',
    heroH1b: ', numa só linha.',
    lede: 'A Epic Cash nasceu **sem venda de tokens, sem premine e sem empresa**: cada moeda saiu de uma recompensa de bloco. Essa decisão, desenhada como uma linha temporal: **a linha é o mercado** e os pontos são os dias em que a rede mudou por baixo dela: uma falsificação que obrigou a recuar a cadeia, quatro halvings em seis anos, uma exchange apreendida pela polícia. Abre em abril de 2020 com um ano no ecrã: desliza e a página fica parada enquanto os anos passam de lado, e depois deixa-te seguir.',

    statHigh: 'Fecho mais alto',
    statLow: 'Fecho mais baixo',
    statSince: 'Desde o primeiro preço',

    chartTitle: 'Seis anos, um ano de cada vez',
    chartHint: 'Desliza para viajar. A página para aqui enquanto a linha percorre de 2020 até hoje, e depois continua para baixo.',
    chartAria: 'Preço da Epic Cash de 2020 até hoje, um ano por ecrã, com {n} acontecimentos anotados',
    stageAria: 'Linha temporal do preço da Epic Cash, desde 2020 até hoje',
    railAria: 'Os seis anos completos: clica para saltar para um ponto',
    keepScrolling: 'continua a descer',
    swipeNote: 'desliza',
    today: 'hoje',
    close: 'Fechar',
    prev: 'Acontecimento anterior',
    next: 'Acontecimento seguinte',
    eventListAria: 'Linha temporal da Epic Cash, todos os acontecimentos',
    priceThatDay: '{price} nesse dia',
    beforeFirst: 'antes do primeiro preço',

    connecting: 'a ligar…',
    liveStamp: 'ao vivo · CoinGecko · {time} UTC',
    liveOffline: 'sem ligação ao vivo · a mostrar o fecho de {date}',
    change24h: '{change}% · 24 h',

    foot1: 'Histórico de preços: fechos diários em USD da CoinMarketCap, de 12 de abril de 2020 até ao último fecho. O primeiro ano é fino — uma pequena exchange, poucas transações — por isso um dia isolado pode subir ou descer 40%. Preço ao vivo da API pública da CoinGecko, atualizado uma vez por minuto.',
    foot2: 'Datas dos acontecimentos: o whitepaper da Epic Cash e a sua tabela de emissão, as notas do epic-supply, as notas de lançamento do GitHub das versões 2.15.0 e 3.4.0, os avisos de listagem da BitMart e da CoinEx, a apreensão da TradeOgre em 2025 e o whitepaper de 2026 do projeto. É uma linha temporal visual, não aconselhamento de investimento.',
    madeWith: 'Feito com ♥ por',
    noscript: 'Esta linha temporal desenha-se com JavaScript, por isso precisa que esteja ativado.',

    cat: {
      protocol: 'Protocolo',
      price: 'Preço',
      exchange: 'Exchange',
      research: 'Investigação',
      community: 'Comunidade'
    },
    months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  },
  events: {
    '2019-09-02': {
      title: 'Um lançamento justo, sem premine',
      body: 'O bloco #1 da Epic foi minerado em 1 de agosto de 2019 e a rede abriu ao público um mês depois. Sem venda de tokens, sem premine, sem quota da empresa: cada EPIC existente saiu de uma recompensa de bloco. O código é um fork do Grin, por isso cada pagamento esconde o remetente, o destinatário e o valor.'
    },
    '2020-04-13': {
      title: 'O fundo: um cêntimo',
      body: 'O preço mais baixo que qualquer rastreador guardou: $0.01249. Quase ninguém transacionava, e durante meses o valor de mercado total da moeda foi de algumas centenas de milhares de dólares.'
    },
    '2020-06-29': {
      title: 'O primeiro halving',
      body: 'A era 2 começa no bloco 480,960 e a recompensa cai de 16 EPIC para 8 EPIC por bloco. A Epic corta a recompensa mais depressa do que o Bitcoin de propósito: o seu fornecimento alcança os primeiros 19 anos do Bitcoin em cerca de nove anos, em vez de vinte.'
    },
    '2021-03-12': {
      title: 'Moedas falsificadas',
      body: 'Uma falha que a Epic herdou do Grin permite reutilizar uma prova válida num outro output, pelo que um atacante pode criar EPIC a partir do nada. Começam os relatos de saldos estranhos; cerca de 2.8 milhões de moedas falsas chegam à principal exchange, a ViteX.'
    },
    '2021-03-20': {
      title: 'A ViteX para de negociar',
      body: 'O maior mercado para EPIC suspende a negociação. Dentro da ViteX, as moedas falsas já tinham sido vendidas: a estimativa do próprio projeto aponta para uma perda de cerca de 6.6 BTC.'
    },
    '2021-04-05': {
      title: 'O recuo até ao bloco 861,141',
      body: 'A versão 2.15.0 recua a cadeia até ao último bloco válido e todos os nós passam a rejeitar os inválidos para sempre. É a única vez que a cadeia da Epic parou, e custou aos mineiros cerca de 200,000 EPIC em recompensas.'
    },
    '2021-10-11': {
      title: 'O segundo halving',
      body: 'Era 3, no bloco 1,157,760: 8 EPIC passam a 4. Dois meses depois, o preço faz algo que o calendário de emissão não explica.'
    },
    '2021-12-11': {
      title: 'O recorde: $6.76',
      body: 'A EPIC atinge o pico de $6.76 num mercado fino, movido por pequenos investidores, cerca de 540 vezes o mínimo de 2020. É o preço mais alto que a moeda alguma vez marcou.'
    },
    '2022-04-04': {
      title: 'A BitMart recebe a EPIC',
      body: 'A BitMart abre o par EPIC/USDT como «listagem primária exclusiva», a primeira vez em dois anos que uma exchange de média dimensão negocia a moeda.'
    },
    '2022-07-01': {
      title: 'A BitMart deixa cair a EPIC',
      body: 'Três meses depois, a exchange retira o par a pedido do próprio projeto e dá aos detentores até setembro para levantar. O acesso, e não a procura, continua a decidir o preço.'
    },
    '2022-12-29': {
      title: 'Menos 95%',
      body: 'Depois do topo de 2021 o mercado vai-se embora, e 2022 fecha perto de $0.33: uma queda de cerca de 95% e de -90% no ano, com a moeda a ser negociada num único mercado pequeno.'
    },
    '2023-06-03': {
      title: 'O terceiro halving',
      body: 'Era 4, no bloco 2,023,200: 4 EPIC passam a 2. A recompensa é agora um oitavo da do lançamento, e mais de 16 milhões das 21 milhões de moedas já estão mineradas.'
    },
    '2023-06-10': {
      title: 'A divisão da mineração fica fixa',
      body: 'A versão 3.4.0 fixa a fatia de cada algoritmo para todas as eras seguintes: 48% ProgPow para placas gráficas, 48% RandomX para processadores, 4% Cuckatoo para ASICs. Os mineiros já não podem discutir a mistura.'
    },
    '2024-04-03': {
      title: 'Dezasseis cêntimos',
      body: 'O mínimo de 2024: $0.166. Três anos depois do recorde, a EPIC negoceia 97% abaixo dele, sem listagem em exchanges fora de um punhado de sites pequenos.'
    },
    '2024-11-15': {
      title: 'A TradeOgre, finalmente',
      body: 'Depois de uma campanha da comunidade que começou em 2020, a TradeOgre abre um mercado de EPIC. Em poucas semanas torna-se o principal livro de ordens da moeda.'
    },
    '2025-03-15': {
      title: 'A CoinEx passa por aqui',
      body: 'A CoinEx listou o par EPIC/USDT em fevereiro de 2025 e retirou-o cerca de um mês depois. Março é o pior mês do ano, com uma queda de 38%.'
    },
    '2025-08-10': {
      title: 'O quarto halving',
      body: 'Era 5, no bloco 3,175,200: 2 EPIC passam a 1. A partir daqui a recompensa mantém-se até 2028, depois cai para 0.15625 e, daí em diante, segue o mesmo calendário do Bitcoin.'
    },
    '2025-09-18': {
      title: 'A polícia leva a TradeOgre',
      body: 'A polícia federal canadiana apreende e fecha a TradeOgre, o maior mercado que restava para a EPIC. Sem um livro de ordens digno desse nome, o preço cai para treze cêntimos no fim de outubro.'
    },
    '2025-11-23': {
      title: 'De volta aos oitenta cêntimos',
      body: 'Um mês depois do mínimo, a EPIC sobe cerca de 480% até $0.80, à medida que mineiros e detentores passam para pequenos mercados entre pares. O volume mantém-se minúsculo, por isso o movimento é violento nos dois sentidos.'
    },
    '2026-06-23': {
      title: 'Dezassete cêntimos outra vez',
      body: 'A subida esvanece-se e 2026 começa com um recuo até $0.168 em junho, perto do mínimo de 2024. Resta apenas um mercado com liquidez, a NonKYC, que negoceia EPIC contra USDT e contra Monero.'
    },
    '2026-08-20': {
      title: 'O whitepaper de 2026',
      body: 'O projeto publica uma nova edição e fixa o nome: Epic Private Internet Cash. Documenta sete anos de mainnet, dá nome ao agendador de mineração Feijoada e admite que as trocas atómicas e a multisig ainda são investigação, não código lançado.'
    },
    '2026-11-30': {
      title: 'O máximo de 2026: $1.09',
      body: 'Uma segunda subida leva a EPIC de $0.35 em outubro para $1.09 no fim de novembro, o seu melhor preço desde 2022 e cerca de 160 vezes o mínimo de 2020.'
    },
    '2026-12-11': {
      title: 'Oitenta e um cêntimos, e tranquilidade',
      body: 'O último fecho desta história: $0.81, com um valor de mercado perto de 16 milhões de dólares. Seis anos depois do primeiro preço, a moeda continua a ser minerada, continua privada e continua a ser negociada por muito pouca gente.'
    }
  }
};
