export type ComuneRecord = {
  nome: string;
  slug: string;
  origineStorica: string;
  origineMitologica: string;
  significatoStemma: string;
  fonti: string[];
};

const comuniLecce = [
  "Alessano",
  "Alezio",
  "Alliste",
  "Andrano",
  "Aradeo",
  "Arnesano",
  "Bagnolo del Salento",
  "Botrugno",
  "Calimera",
  "Campi Salentina",
  "Cannole",
  "Caprarica di Lecce",
  "Carmiano",
  "Carpignano Salentino",
  "Casarano",
  "Castri di Lecce",
  "Castrignano de' Greci",
  "Castrignano del Capo",
  "Castro",
  "Cavallino",
  "Collepasso",
  "Copertino",
  "Corigliano d'Otranto",
  "Corsano",
  "Cursi",
  "Cutrofiano",
  "Diso",
  "Gagliano del Capo",
  "Galatina",
  "Galatone",
  "Gallipoli",
  "Giuggianello",
  "Giurdignano",
  "Guagnano",
  "Lecce",
  "Lequile",
  "Leverano",
  "Lizzanello",
  "Maglie",
  "Martano",
  "Martignano",
  "Matino",
  "Melendugno",
  "Melissano",
  "Melpignano",
  "Miggiano",
  "Minervino di Lecce",
  "Monteroni di Lecce",
  "Montesano Salentino",
  "Morciano di Leuca",
  "Muro Leccese",
  "Nardo",
  "Neviano",
  "Nociglia",
  "Novoli",
  "Ortelle",
  "Otranto",
  "Palmariggi",
  "Parabita",
  "Patu",
  "Poggiardo",
  "Porto Cesareo",
  "Presicce-Acquarica",
  "Racale",
  "Ruffano",
  "Salice Salentino",
  "Salve",
  "Sanarica",
  "San Cesario di Lecce",
  "San Donato di Lecce",
  "San Pietro in Lama",
  "San Cassiano",
  "Santa Cesarea Terme",
  "Scorrano",
  "Secli",
  "Sogliano Cavour",
  "Soleto",
  "Specchia",
  "Spongano",
  "Squinzano",
  "Sternatia",
  "Supersano",
  "Surano",
  "Surbo",
  "Taurisano",
  "Taviano",
  "Tiggiano",
  "Trepuzzi",
  "Tricase",
  "Tuglie",
  "Ugento",
  "Uggiano la Chiesa",
  "Veglie",
  "Vernole",
  "Zollino"
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const dettagli: Record<string, Omit<ComuneRecord, "nome" | "slug">> = {
  lecce: {
    origineStorica:
      "Lecce nasce da un importante insediamento messapico e in età romana si afferma come Lupiae. Nel Medioevo cresce sotto Bizantini e Normanni, fino a diventare in età moderna il principale centro politico e culturale del Salento. e ha un fiume sotterraneo che scorre sotto il centro storico, che sfoccia nel bacino artificilae a torre.",
    origineMitologica:
      "Una tradizione locale collega la nascita della città all'eroe Malennio, figura leggendaria che simboleggia le antiche radici pre-romane del territorio.",
    significatoStemma:
      "Lo stemma di Lecce raffigura una lupa passante sotto un albero di leccio, sormontati da cinque torri. Simboleggia il legame con Roma (attraverso la lupa e l'antico nome Lupiae) e la natura locale (il leccio), rappresentando forza, protezione e la continuità storica della città salentina.",
    fonti: [
      "https://it.wikipedia.org/wiki/Lecce",
      "https://archiviostorico.comune.lecce.it/",
      "https://it.wikipedia.org/wiki/Idume"
    ]
  },
  otranto: {
    origineStorica:
      "Otranto è porto antichissimo del Salento: centro messapico, poi romano e bizantino, divenne città chiave nei traffici adriatici. Nel 1480 subì l'assedio ottomano: l'eccidio e la memoria degli 800 martiri segnano la sua storia religiosa e civile.",
    origineMitologica:
      "La tradizione locale racconta Otranto come porta d'Oriente, luogo di approdi eroici e passaggi sacri tra due mondi mediterranei.",
    significatoStemma:
      "Lo stemma di Otranto raffigura una torre (Torre del Serpe) avvolta da un serpente nero, simbolo della leggenda locale in cui un serpente salvò la città bevendo l'olio del faro, disorientando gli invasori turchi. Il simbolo, spesso accompagnato dal motto Civitas Fedelissima Hydrunti, rappresenta la resistenza, la fedeltà e la storia difensiva della città, specialmente dopo l'invasione ottomana del 1480 e il martirio dei suoi abitanti. La torre simboleggia la forza e la protezione, mentre il serpente rappresenta l'astuzia e la salvezza miracolosa, elementi centrali nella narrazione storica e mitologica di Otranto.",
    fonti: [
      "https://it.wikipedia.org/wiki/Otranto",
      "https://it.wikipedia.org/wiki/Martiri_di_Otranto",
      "https://it.wikipedia.org/wiki/Guerra_di_Otranto"

    ]
  },
  gallipoli: {
    origineStorica:
      "Gallipoli, antica Kalè Polis, nasce in ambito magnogreco e si consolida in età medievale e moderna come città-isola fortificata. Tra Sei e Settecento il porto diventa uno dei principali mercati europei dell'olio lampante.",
    origineMitologica:
      "La tradizione popolare lega la città ad un mito di fondazione greca, con eroi navigatori che avrebbero scelto questo approdo naturale.",
    significatoStemma:
      "Lo stemma di Gallipoli raffigura un gallo coronato con la scritta latina Fideliter Excubat (Vigila fedelmente), simbolo di vigilanza e lealtà. Il gallo coronato rappresenta l'eroe cretese Lizio Idomeneo, leggendario fondatore della città, mentre la corona simboleggia l'indipendenza feudale diretta della città. Il motto indica la fedeltà della città ai sovrani nel corso della storia.",
    fonti: [
      "https://it.wikipedia.org/wiki/Gallipoli_(Italia)"
    ]
  },
  nardo: {
    origineStorica:
      "Nardò ha radici antiche tra fase messapica e romana; in età medievale e moderna diventa uno dei principali centri del basso Salento per istituzioni ecclesiastiche, nobiltà e agricoltura.",
    origineMitologica:
      "Una tradizione collega il nome a racconti di ninfe e acque sorgive, elementi simbolici del paesaggio neretino.",
    significatoStemma:
      "Lo stemma di Nardò raffigura un toro rosso coronato su campo d'argento che, raspando il terreno con una zampa, fa scaturire acqua, simboleggiando la fondazione leggendaria della città legata alla risorsa idrica. Il motto latino Tauro non bovi (Toro, non bue) sottolinea la forza e la natura sacra dell'animale, simbolo di vigore e fertilità.",
    fonti: [
      "https://it.wikipedia.org/wiki/Nard%C3%B2"
    ]
  },
  ugento: {
    origineStorica:
      "Ugento è una delle città messapiche più importanti del Capo di Leuca. Le scoperte archeologiche confermano una forte continuità tra fase preromana, età romana e sviluppo medievale.",
    origineMitologica:
      "Secondo la memoria locale, il territorio custodisce culti antichi legati a divinità della fertilità e del mare.",
    significatoStemma:
      "Lo stemma di Ugento raffigura l'eroe mitologico Ercole, simbolo di forza, che regge una clava e una cornucopia (simbolo di abbondanza) mentre viene incoronato dalla Vittoria alata (Nike). L'immagine celebra le antiche origini greche e messapiche della città",
    fonti: [
      "https://it.wikipedia.org/wiki/Ugento"
    ]
  },
  casarano: {
    origineStorica:
      "Casarano nasce come villaggio rurale in età tardoantica e cresce nel Medioevo grazie alla sua posizione nelle vie interne del Capo di Leuca.",
    origineMitologica:
      "Le narrazioni popolari parlano di antiche presenze sacre nelle campagne, poi reinterpretate dal cristianesimo locale.",
    significatoStemma:
      "Lo stemma di Casarano raffigura un serpente verde attorcigliato attorno al tronco di un pino d'Italia su sfondo rosso. Il simbolo rappresenta la prudenza e la saggezza (serpente) unite alla determinazione e nobiltà (pino), spesso interpretate come doti della comunità locale",
    fonti: [
      "https://it.wikipedia.org/wiki/Casarano"
    ]
  },
  poggiardo: {
    origineStorica:
      "Poggiardo è legata direttamente all'antica Vaste, importante centro messapico con mura e necropoli. Il territorio conserva tracce archeologiche di lunga durata, dall'età preromana al Medioevo.",
    origineMitologica:
      "La tradizione locale ricorda il cosiddetto 'tesoro saraceno' come racconto di incursioni e ricchezze nascoste, memoria popolare connessa alle paure costiere dell'età medievale.",
    significatoStemma:
      "Lo stemma di Poggiardo raffigura un bue nero con corna d'oro, fermo su un prato verde in campo azzurro, con una colonna spezzata al suo fianco. Simboleggia la leggendaria fondazione del paese nel V secolo, quando i profughi dei casali distrutti (Puzze, Soranello, Casicalvi) scelsero il luogo dove stabilirsi seguendo il percorso di un bue",
    fonti: [
      "https://it.wikipedia.org/wiki/Poggiardo",
      "https://it.wikipedia.org/wiki/Vaste"
    ]
  },
  melendugno: {
    origineStorica:
      "Melendugno si sviluppa tra entroterra e costa adriatica; il suo territorio include siti di valore archeologico e paesaggistico che testimoniano frequentazioni antiche e continuità insediativa.",
    origineMitologica:
      "La Grotta della Poesia, a Roca, è al centro di racconti e culti antichi: il nome popolare richiama narrazioni leggendarie e tradizioni legate all'acqua come luogo sacro.",
    significatoStemma:
      "Lo stemma del Comune di Melendugno raffigura un pino d'Aleppo con un alveare sul tronco e tre api in volo, simbolo dell'antica e radicata produzione locale di miele. L'emblema, che si trova su uno scudo sannitico, rappresenta il legame con il territorio e la natura, sottolineando la reputazione storica del paese come Città del Miele",
    fonti: [
      "https://it.wikipedia.org/wiki/Melendugno",
      "https://it.wikipedia.org/wiki/Grotta_della_Poesia",
      "https://it.wikipedia.org/wiki/Roca_Vecchia"
    ]
  },
  castro: {
    origineStorica:
      "Castro è un centro costiero di origine antica, importante in età romana e medievale per il porto e il controllo del tratto adriatico meridionale.",
    origineMitologica:
      "La tradizione classica collega Castro all'approdo di Enea dopo la fuga da Troia, episodio raccontato nell'Eneide e radicato nella memoria locale.",
    significatoStemma:
      "Lo stemma del Comune di Castro raffigura un castello rosso a tre torri su sfondo argentato, posizionato sopra un mare azzurro fluttuante. Simboleggia la natura storica di fortezza sul mare della città (dal latino Castrum), con le torri che richiamano la difesa e le lettere C le sue origini e il nome",
    fonti: [
      "https://it.wikipedia.org/wiki/Castro_(Italia)",
      "https://it.wikipedia.org/wiki/Approdo_di_Enea_a_Castro"
    ]
  },
  "santa-cesarea-terme": {
    origineStorica:
      "Santa Cesarea Terme si sviluppa soprattutto in età moderna e contemporanea attorno alle sue acque termali sulfuree e alle ville costiere ottocentesche.",
    origineMitologica:
      "Nelle leggende locali, le grotte e i vapori termali sono legati a racconti di draghi e presenze infernali poi superate dal culto di Santa Cesarea.",
    significatoStemma:
      "Lo stemma di Santa Cesarea Terme, concesso nel 1973, è troncato semipartito e simboleggia la leggenda della Santa, le peculiarità geologiche e la storia del territorio. Raffigura una grotta con mare (le sorgenti sulfuree), un giglio (purezza della Santa), una torre (difesa costiera) e spesso una pianta di tabacco (coltivazione storica locale), con il motto latino Salus per Aquas (Salute attraverso le acque) che sottolinea l'importanza terapeutica delle terme.",
    fonti: [
      "https://it.wikipedia.org/wiki/Santa_Cesarea_Terme"
    ]
  },
  galatina: {
    origineStorica:
      "Galatina cresce in età medievale sotto i Del Balzo Orsini e diventa centro artistico e religioso di primo piano grazie alla Basilica di Santa Caterina d'Alessandria.",
    origineMitologica:
      "La città è associata al fenomeno del tarantismo: la tradizione popolare intreccia mito, guarigione rituale e culto di San Paolo.",
    significatoStemma:
      "Lo stemma di Galatina, su fondo azzurro, raffigura una civetta coronata sovrapposta alle chiavi pontificie incrociate. La civetta simboleggia le origini greche della città (legata al culto di Atena/Minerva), mentre le chiavi di San Pietro indicano il legame storico con lo Stato Pontificio e la concessione di privilegi da parte di Papa Urbano VI. Il motto latino Civitas Fidelis (Città fedele) sottolinea la lealtà della città alla Chiesa e alla sua storia religiosa.",
    fonti: [
      "https://it.wikipedia.org/wiki/Galatina",
      "https://it.wikipedia.org/wiki/Tarantismo"
    ]
  },
  copertino: {
    origineStorica:
      "Copertino si struttura tra Medioevo ed età moderna attorno al castello angioino-aragonese, fulcro politico e militare dell'area.",
    origineMitologica:
      "La memoria cittadina è fortemente legata alla figura spirituale di San Giuseppe da Copertino, divenuta quasi racconto fondativo dell'identità locale.",
    significatoStemma:
      "Lo stemma di Copertino raffigura un albero di pino sradicato su campo d'oro (o talvolta azzurro), affiancato dalle lettere maiuscole C e P. Queste lettere indicano la frase latina Conventio Populorum (Incontro di Popoli), a simboleggiare l'unione di diverse popolazioni rurali in un'unica comunità, rifugiatesi qui durante le invasioni saracene tra il IX e X secolo",
    fonti: [
      "https://it.wikipedia.org/wiki/Copertino",
      "https://it.wikipedia.org/wiki/San_Giuseppe_da_Copertino"
    ]
  },
  galatone: {
    origineStorica:
      "Galatone ha origini antiche e si consolida nel Medioevo come centro agricolo e religioso dell'entroterra ionico.",
    origineMitologica:
      "Le tradizioni popolari collegano il territorio a racconti di santi protettori e antiche pratiche devozionali rurali.",
    significatoStemma:
      "Lo stemma attuale di Galatone è una fiamma di rosso su campo verde (o argento), simbolo di vivacità, fermezza e coraggio del popolo, adottato dopo la resistenza contro l'invasione veneta del 1484. Anticamente, lo stemma raffigurava una pecora con un secchio di latte, richiamando l'origine del nome dal greco gala (latte) e la pastorizia",
    fonti: ["https://it.wikipedia.org/wiki/Galatone"]
  },
  maglie: {
    origineStorica:
      "Maglie diventa tra Otto e Novecento uno dei poli commerciali e culturali più dinamici del Salento, mantenendo radici storiche più antiche nell'entroterra idruntino.",
    origineMitologica:
      "La memoria popolare lega il territorio a racconti di passaggio e di mercanti, trasformati in narrazioni identitarie locali.",
    significatoStemma:
      "Lo stemma di Maglie, definito parlante, rappresenta tre anelletti d'argento intrecciati in campo azzurro, disposti a formare le maglie di una catena. Simboleggia il toponimo stesso e, secondo la tradizione, la fusione di tre antichi casali (San Basilio, Sant'Egidio, San Vito) che originarono la città, rappresentando unità e legame storico",
    fonti: ["https://it.wikipedia.org/wiki/Maglie"]
  },
  martano: {
    origineStorica:
      "Martano è uno dei centri principali della Grecia Salentina, con storia medievale legata al rito bizantino e alla persistenza della cultura grika.",
    origineMitologica:
      "La tradizione locale intreccia racconti agricoli e culti stagionali con l'antica eredità greco-bizantina.",
    significatoStemma:
      "Lo stemma di Martano raffigura un centurione romano (Marzio Pegaseo) che doma un cavallo rampante, simbolo delle origini romane e delle gesta del suo mitico fondatore. È accompagnato dall'epigrafe latina VIRUM IN SILICES VERTIT MARTIUS PEGASEUS AEGIDE, interpretata come Marzio Pegaseo con la sua sapienza/scudo rende l'uomo forte come la pietra, a simboleggiare la forza e la protezione della città. Il motto latino Civitas Fidelis (Città fedele) sottolinea la lealtà della città alla sua storia e alle sue tradizioni culturali.",
    fonti: [
      "https://it.wikipedia.org/wiki/Martano",
      "https://it.wikipedia.org/wiki/Grec%C3%ACa_Salentina"
    ]
  },
  soleto: {
    origineStorica:
      "Soleto è centro storico della Grecìa Salentina; il suo nucleo medievale conserva la celebre Guglia Orsiniana, simbolo dell'età tardogotica in Terra d'Otranto.",
    origineMitologica:
      "Nella tradizione locale, Soleto è luogo di confine culturale tra latino e greco, raccontato anche in chiave leggendaria.",
    significatoStemma:
      "Lo stemma civico di Soleto è caratterizzato da un sole raggiante, simbolo che richiama direttamente il nome della cittadina (dal latino Soletum, talvolta associato a sol), rappresentando luce e antichità. L'emblema riflette l'origine messapica e la storia del borgo, spesso evidenziata anche dalla sigla SOL sulla mappa di Soleto, a sottolineare l'identità locale e il legame con la tradizione storica e culturale del territorio.",
    fonti: ["https://it.wikipedia.org/wiki/Soleto"]
  },
  specchia: {
    origineStorica:
      "Specchia nasce e cresce attorno a un centro fortificato medievale; il toponimo è legato alle antiche 'specchie', cumuli litici del paesaggio salentino.",
    origineMitologica:
      "Le specchie sono spesso entrate in racconti popolari come luoghi di vedetta e siti antichi dai significati quasi sacri.",
    significatoStemma:
      "Lo stemma di Specchia rappresenta un mandorlo fiorito che cresce su un cumulo di pietre (una specchia), sormontato da una corona a cinque torri. Simboleggia l'origine del toponimo, legato alle antiche specchie (cumuli di pietre/vedette neolitiche) e la storica importanza della coltivazione dei mandorli, un tempo fonte di rendita locale",
    fonti: ["https://it.wikipedia.org/wiki/Specchia"]
  },
  tricase: {
    origineStorica:
      "Tricase si sviluppa tra casali medievali e successiva unificazione urbana; in età moderna diventa centro amministrativo del Capo di Leuca.",
    origineMitologica:
      "Il territorio conserva narrazioni legate alla Quercia Vallonea, al mare e alle antiche pratiche rurali della costa sud-adriatica.",
    significatoStemma:
      "Lo stemma di Tricase, diviso in due parti verticali, simboleggia l'origine della città dall'unione di tre casali (tre case su campo rosso) e il legame col territorio, rappresentato da un pino marittimo sormontato da una stella, simbolo di protezione. Le tre case evocano la fondazione comune, talvolta attribuita a Trunco, Manerano e Voluro o Amito Cuti.",
    fonti: ["https://it.wikipedia.org/wiki/Tricase"]
  },
  "minervino-di-lecce": {
    origineStorica:
      "Minervino di Lecce è noto per la presenza dei dolmen e menhir del territorio, importanti testimonianze preistoriche e protostoriche del Salento orientale.",
    origineMitologica:
      "Il toponimo è tradizionalmente collegato a Minerva, collegamento interpretato in chiave storico-leggendaria più che documentaria.",
    significatoStemma:
      "Lo stemma di Minervino di Lecce, su sfondo azzurro, raffigura la dea Minerva in veste bianca, simbolo di saggezza e arti, che regge uno scudo e una lancia, talvolta accompagnata da un dolmen, richiamando la leggenda di un antico tempio pagano dedicato alla dea e la presenza di insediamenti megalitici (Dolmen Li Scusi). Il simbolo rappresenta l'antica eredità culturale del territorio, con un legame mitologico che valorizza le radici storiche e archeologiche di Minervino di Lecce.",
    fonti: [
      "https://it.wikipedia.org/wiki/Minervino_di_Lecce"
    ]
  },
  giurdignano: {
    origineStorica:
      "Giurdignano è uno dei territori più ricchi di monumenti megalitici del Salento; il paesaggio conserva un patrimonio archeologico di rilievo europeo.",
    origineMitologica:
      "Menhir e dolmen hanno alimentato leggende su giganti, culti antichi e luoghi di passaggio rituale.",
    significatoStemma:
      "Lo stemma civico di Giurdignano  è caratterizzato da uno sfondo blu su cui è raffigurata una lettera G sormontata da un cappello, simbolo che riflette la storia antica e l'identità del comune salentino. Il paese è noto come Giardino Megalitico d'Italia per l'alta concentrazione di dolmen e menhir, testimonianze neolitiche",
    fonti: ["https://it.wikipedia.org/wiki/Giurdignano"]
  },
  calimera: {
    origineStorica:
      "Calimera è uno dei centri storici della Grecìa Salentina, con una lunga continuità tra età medievale e moderna e una forte persistenza linguistica grika.",
    origineMitologica:
      "Le tradizioni locali sono legate soprattutto al ciclo agrario e ai riti pasquali; non emerge un mito di fondazione univoco documentato.",
    significatoStemma:
      "Lo stemma di Calimera raffigura un sole raggiante su sfondo blu, simbolo di immortalità, regalità e prosperità. Esso richiama direttamente l'origine greca del nome (Kalos - bello, Emera - giorno), che significa bon giorno o bella contrada, evocando un luogo solatio e ameno, tipico della Grecìa Salentina.",
    fonti: [
      "https://it.wikipedia.org/wiki/Calimera",
      "https://it.wikipedia.org/wiki/Grec%C3%ACa_Salentina"
    ]
  },
  "corigliano-d-otranto": {
    origineStorica:
      "Corigliano d'Otranto è un importante centro della Grecìa Salentina, noto per il castello de' Monti e per la continuità della cultura greco-salentina.",
    origineMitologica:
      "Nella tradizione locale prevalgono racconti legati al castello e alla cultura popolare grika più che miti di fondazione classici.",
    significatoStemma:
      "Lo stemma di Corigliano d'Otranto è caratterizzato da un cuore rosso, spesso associato al nome della città (interpretato popolarmente come cor - cuore) e da un'iscrizione latina che recita In corde vis vitae, traducibile come Nel cuore risiede la forza della vita. Questo emblema simboleggia forza, vita e passione, radicato nella storia e nell'identità del borgo salentino",
    fonti: [
      "https://it.wikipedia.org/wiki/Corigliano_d%27Otranto"
    ]
  },
  sternatia: {
    origineStorica:
      "Sternatia appartiene alla Grecìa Salentina e conserva una rilevante eredità bizantina nella lingua, nella toponomastica e nelle pratiche religiose storiche.",
    origineMitologica:
      "Le narrazioni locali fanno riferimento alla memoria greco-bizantina e ai racconti rurali tradizionali.",
    significatoStemma:
      "Lo stemma di Sternatia raffigura un dragone (o basilisco) inserito in un mappamondo stilizzato, simbolo di forza e unità. Rappresenta la leggendaria unione di sette antiche masserie fortificate che hanno dato origine al centro abitato, simboleggiando la potenza conquistata attraverso questo processo di aggregazione",
    fonti: [
      "https://it.wikipedia.org/wiki/Sternatia"
    ]
  },
  zollino: {
    origineStorica:
      "Zollino è un piccolo centro della Grecìa Salentina, con storia legata alla ruralità e alla persistenza della componente linguistica grika.",
    origineMitologica:
      "Non risultano tradizioni mitologiche cittadine univoche pienamente documentate; prevalgono racconti del mondo agricolo.",
    significatoStemma:
      "Lo stemma del Comune di Zollino, ufficialmente concesso con DPR del 24 febbraio 2003, è descritto come un campo d'azzurro raffigurante un sole splendente d'oro. Questo simbolo, comune anche a Soleto, rappresenta il forte legame storico e di protezione reciproca tra i due centri nel periodo bizantino e medievale",
    fonti: [
      "https://it.wikipedia.org/wiki/Zollino"
    ]
  },
  martignano: {
    origineStorica:
      "Martignano, in Grecìa Salentina, conserva una storia di lungo periodo tra tradizione contadina, influenza bizantina e continuità linguistica grika.",
    origineMitologica:
      "La tradizione popolare locale è più legata a pratiche rituali stagionali che a un mito civico di fondazione.",
    significatoStemma:
      "Lo stemma del Comune di Martignano,  raffigura una martora, agile mammifero un tempo comune nella zona, adottato ufficialmente tra il Cinquecento e il Seicento. Simboleggia l'astuzia, la scaltrezza e l'indomito spirito degli abitanti",
    fonti: ["https://it.wikipedia.org/wiki/Martignano"]
  },
  melpignano: {
    origineStorica:
      "Melpignano è centro storico della Grecìa Salentina, noto per palazzi e tradizioni legate alla pietra leccese e all'identità culturale locale.",
    origineMitologica:
      "La memoria collettiva è fortemente connessa al patrimonio musicale e rituale del territorio, più che a miti classici di fondazione.",
    significatoStemma:
      "Lo stemma di Melpignano, riconosciuto ufficialmente nel 1965, raffigura un albero di pino d'Italia posizionato sopra un favo di miele, il tutto su uno sfondo azzurro. Questo simbolo rappresenta la natura agricola e la ricchezza del territorio locale, unendo l'elemento arboreo a quello dell'apicoltura, tipico della civiltà contadina salentina",
    fonti: [
      "https://it.wikipedia.org/wiki/Melpignano",
      "https://it.wikipedia.org/wiki/La_Notte_della_Taranta"
    ]
  },
  cursi: {
    origineStorica:
      "Cursi è storicamente legata all'estrazione e alla lavorazione della pietra leccese, attività che ha inciso profondamente sull'economia locale.",
    origineMitologica:
      "Le tradizioni popolari del paese sono in prevalenza legate a santi patroni e cicli rurali.",
    significatoStemma:
      "Lo stemma del comune di Cursi,  raffigura un giovane corriere romano (cursor in latino) che tiene in mano un plico di lettere. Questo simbolo rappresenta direttamente l'etimologia del paese, legata alla presunta origine romana e alla figura del corriere",
    fonti: [
      "https://it.wikipedia.org/wiki/Cursi"
    ]
  },
  cutrofiano: {
    origineStorica:
      "Cutrofiano è noto nel Salento per la tradizione della ceramica artistica, con una storia economica legata all'argilla e alle botteghe artigiane.",
    origineMitologica:
      "Non risulta un mito fondativo unico documentato; la cultura locale conserva narrazioni popolari del mondo contadino.",
    significatoStemma:
      "Lo stemma di Cutrofiano raffigura un cavaliere in armatura su un cavallo rampante, simbolo legato alla storica presenza e all'addestramento di cavalli da guerra introdotto dalla famiglia feudale dei Filomarini nel XVII secolo. Lo scudo è contornato da rami di quercia e ulivo, sovrastato da una corona turrita.",
    fonti: [
      "https://it.wikipedia.org/wiki/Cutrofiano"
    ]
  },
  novoli: {
    origineStorica:
      "Novoli cresce come centro agricolo dell'entroterra leccese e consolida nel tempo una forte identità religiosa e comunitaria.",
    origineMitologica:
      "La tradizione più nota è quella devozionale della Fòcara di Sant'Antonio Abate, espressione rituale di lunga durata.",
    significatoStemma:
      "Lo stemma di Novoli , concesso nel 1992, raffigura un tralcio di vite con grappolo d'uva su fondo d'argento, simbolo della vocazione agricola e vitivinicola del territorio. In passato, lo stemma raffigurava la Madonna di Costantinopoli, legata alla devozione locale",
    fonti: [
      "https://it.wikipedia.org/wiki/Novoli_(Italia)",
      "https://it.wikipedia.org/wiki/F%C3%B2cara"
    ]
  },
  leverano: {
    origineStorica:
      "Leverano è storicamente legata alla viticoltura, all'olivicoltura e alla produzione florovivaistica, con sviluppo urbano tra età medievale e moderna.",
    origineMitologica:
      "Le narrazioni tradizionali sono soprattutto di matrice religiosa e agricola.",
    significatoStemma:
      "Lo stemma di Leverano presenta un campo blu con un'imponente torre centrale (simbolo dell'antica torre federiciana) affiancata dalle lettere maiuscole L e B. Queste lettere potrebbero rappresentare l'antico nome del paese, Liberanium o Liberano, oppure l'espressione latina liberanesium beneficientia, che significa con la benedizione dei leveranesi.",
    fonti: ["https://it.wikipedia.org/wiki/Leverano"]
  },
  squinzano: {
    origineStorica:
      "Squinzano è noto per la produzione vitivinicola e per il ruolo economico assunto tra Otto e Novecento nell'area nord della provincia.",
    origineMitologica:
      "Non sono documentate tradizioni mitologiche civiche univoche; prevalgono memorie religiose e rurali.",
    significatoStemma:
      "Lo stemma di Squinzano raffigura un'aquila che sostiene uno scudo con un leone che volge lo sguardo indietro, uscendo da un bosco. Allegoricamente, rappresenta la libertà del paese dall'oppressione di Lecce (ottenuta nel 1560), mentre l'aquila simboleggia le antiche origini romane legate al console Tito Quinzio Flaminio. Il leone, simbolo di forza e coraggio, rappresenta la resistenza e la determinazione della comunità locale. Il motto latino Libertas Squinzanensis (Libertà di Squinzano) sottolinea il valore della libertà conquistata e difesa nel corso della storia del paese.",
    fonti: ["https://it.wikipedia.org/wiki/Squinzano"]
  },
  patu: {
    origineStorica:
      "Patù è legata al sito medievale delle Centopietre e alla storia del Capo di Leuca, in un'area frequentata fin dall'antichità.",
    origineMitologica:
      "La tradizione locale intreccia memorie di santi guerrieri e racconti legati alle antiche vie costiere.",
    significatoStemma:
      "Lo stemma del Comune di Patù, approvato nel 1991, raffigura un gatto d'azzurro seduto su sfondo d'oro, mentre tiene un pesce d'argento in bocca. Questo simbolo insolito evoca la fertilità del territorio e, probabilmente, l'astuzia dei profughi veretini che fondarono il paese nel IX secolo, sopravvivendo grazie alle risorse locali.",
    fonti: ["https://it.wikipedia.org/wiki/Pat%C3%B9"]
  },
  salve: {
    origineStorica:
      "Salve si sviluppa nell'area del basso Capo di Leuca e conserva un forte legame con il paesaggio costiero di Pescoluse e con la storia rurale dell'entroterra.",
    origineMitologica:
      "Le tradizioni locali sono legate alla costa e a racconti popolari di approdi e torri di avvistamento.",
    significatoStemma:
      "Lo stemma del comune di Salve (LE) presenta una S impressa sullo scudo, spesso accompagnata dal motto latino SALVIUS URBIS CONDITOR, che celebra il fondatore leggendario Salvius. Questo simbolo evidenzia le antiche origini della città, legata alla storia romana e messapica della zona, distinguendosi per il riferimento diretto al suo fondatore",
    fonti: ["https://it.wikipedia.org/wiki/Salve_(Italia)"]
  },
  "porto-cesareo": {
    origineStorica:
      "Porto Cesareo nasce come centro costiero legato a pesca e marineria; in età contemporanea si consolida come località adriatico-ionica di rilievo turistico e ambientale.",
    origineMitologica:
      "La cultura locale conserva racconti marini e tradizioni dei pescatori; non è attestato un mito fondativo unico di età antica.",
    significatoStemma:
      "Lo stemma di Porto Cesareo raffigura una sirena bicaudata (con due code) su sfondo azzurro, che simboleggia il legame indissolubile con il mare. La sirena tiene le proprie code speculari, rappresentando la doppia origine storica del territorio (l'antica Sasina e la successiva Caesarea). Sopra di essa appare la scritta Caesarea Communitas",
    fonti: ["https://it.wikipedia.org/wiki/Porto_Cesareo"]
  },
  "presicce-acquarica": {
    origineStorica:
      "Presicce-Acquarica è un comune istituito nel 2019 dalla fusione dei precedenti comuni di Presicce e Acquarica del Capo, entrambi con storia medievale e moderna legata all'agricoltura e ai frantoi ipogei.",
    origineMitologica:
      "Le tradizioni popolari derivano dai due antichi centri e da narrazioni religiose locali più che da miti classici di fondazione.",
    significatoStemma:
      "Lo stemma di Presicce-Acquarica fonde i simboli dei due ex comuni fusi nel 2019, rappresentando l'abbondanza idrica del territorio. Presicce è simboleggiata da un cervo che beve da una fonte, richiamando le falde acquifere, mentre Acquarica è raffigurata da una fontana d'oro con un lungo zampillo, confermando l'importanza dell'acqua.",
    fonti: [
      "https://it.wikipedia.org/wiki/Presicce-Acquarica",
      "https://it.wikipedia.org/wiki/Presicce",
      "https://it.wikipedia.org/wiki/Acquarica_del_Capo"
    ]
  },
  vernole: {
    origineStorica:
      "Vernole comprende un territorio ricco di siti costieri e storico-artistici, tra cui Acaya, borgo fortificato rinascimentale di rilievo nel Salento.",
    origineMitologica:
      "Le tradizioni locali sono legate alla costa adriatica e alla memoria storica dei centri fortificati.",
    significatoStemma:
      "Lo stemma del comune di Vernole raffigura un grande uccello posato sulla chioma di un pino, su sfondo azzurro. L'albero simboleggia immortalità e coesione, richiamando l'unità degli abitanti contro le incursioni dei pirati, mentre l'uccello indica la presenza di feudatari di alto lignaggio capaci di proteggere il territorio. Il motto latino Salus per Aquas (Salute attraverso le acque) sottolinea l'importanza delle risorse idriche e della protezione del territorio, con un riferimento implicito alla storia di difesa contro le incursioni saracene e alla ricchezza naturale del comune.",
    fonti: [
      "https://it.wikipedia.org/wiki/Vernole",
      "https://it.wikipedia.org/wiki/Acaya"
    ]
  },
  veglie: {
    origineStorica:
      "Veglie si sviluppa come centro agricolo dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Veglie sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Veglie, su sfondo blu, raffigura un cannone sormontato da una stella a cinque punte, simbolo di forza, resistenza e prestigio. Il cannone rappresenta la difesa cittadina contro le invasioni (come quella veneziana del 1484 o francese del 1528), mentre la stella simboleggia progresso, giustizia e uguaglianza. ",
    fonti: [
      "https://it.wikipedia.org/wiki/Veglie"
    ]
  },
  alliste: {
    origineStorica:
      "Alliste si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Alliste sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma di Alliste raffigura un paio di ali di cherubino in campo azzurro, sormontate da una grande lettera A romana. Il simbolo rappresenta la leggenda delle origini del paese: nel IX secolo, l'Arcangelo Gabriele avrebbe protetto con le sue ali i profughi di Felline in fuga dai Saraceni, guidandoli verso un luogo sicuro dove fondarono il borgo. La lettera Arichiama il nome del paese e simboleggia la protezione divina e la salvezza, sottolineando l'importanza della fede e della storia locale nella formazione dell'identità di Alliste.",
    fonti: [
      "https://it.wikipedia.org/wiki/Alliste"
    ]
  },
  alessano: {
    origineStorica:
      "Alessano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Alessano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma di Alessano raffigura una croce rossa alata posta su tre colli verdi, simbolo che unisce elementi religiosi e storici. La croce alata rappresenta l'antica sede vescovile (fino al 1818), mentre le ali alludono al bastone di Mercurio, simbolo di pace e prosperità. Lo stemma è sormontato da una corona a cinque torri, tipica del titolo di Città",
    fonti: [
      "https://it.wikipedia.org/wiki/Alessano"
    ]
  },
  alezio: {
    origineStorica:
      "Alezio è un centro storico dell'entroterra leccese, con origini antiche legate alla civiltà messapica e successiva romanizzazione.",
    origineMitologica:
      "La tradizione locale è legata a racconti di eroi e divinità della mitologia classica, più che a un mito fondativo specifico.",
    significatoStemma:
      "Lo stemma di Alezio raffigura una fenice che risorge dalle proprie ceneri, simbolo mitologico di resilienza e rinascita. Questo emblema rappresenta la capacità della città di superare le antiche distruzioni subite nel corso dei secoli, accompagnato dal motto post fata resurgo (rinasco dopo la morte/i fati avversi)",
    fonti: [
      "https://it.wikipedia.org/wiki/Alezio"
    ]  
  },
  arnesano: {
    origineStorica:
      "Arnesano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Arnesano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Arnesano  è costituito da uno sfondo azzurro raffigurante un monte a tre vette d'oro, alla tedesca, con la vetta centrale più alta e larga, cimata da una fiamma rossa. Concesso ufficialmente nel 1988, presenta ornamenti esteriori da Comune, rappresentando storicamente il legame con il territorio salentino.",
    fonti: [
      "https://it.wikipedia.org/wiki/Arnesano"
    ]
},
  aradeo: {
    origineStorica:
      "Aradeo si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Aradeo sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Aradeo è costituito da uno sfondo azzurro raffigurante un altare di marmo su cui poggiano un calice d'argento e un'ostia, affiancati da due candelieri d'argento con ceri accesi. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1978, presenta gli ornamenti esteriori da Comune e simboleggia, attraverso l'immagine dell'altare, l'etimologia popolare del nome della città intesa come Ara Dei (Altare di Dio).",
    fonti: [
      "https://it.wikipedia.org/wiki/Aradeo"
    ]
  },
  racale: {
    origineStorica:
      "Racale si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Racale sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Racale è costituito da uno sfondo d'argento raffigurante una lupa di nero, ferma, intenta ad allattare due bambini di carnagione. L'emblema, che richiama esplicitamente la Lupa Capitolina, simboleggia le leggendarie origini romane del centro, che secondo la tradizione sarebbe stato fondato dal centurione Eraclio. Presenta gli ornamenti esteriori da Città, con un drappo per il gonfalone troncato di nero e di bianco",
    fonti: [
      "https://it.wikipedia.org/wiki/Racale"
    ]
  },
  andrano: {
    origineStorica:
      "Andrano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Andrano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Andrano è costituito da uno sfondo rosso raffigurante un mazzo di sette spighe di frumento d'oro, alternate a sei foglie lineari dello stesso metallo, disposte a ventaglio e legate da un nastro azzurro. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1984, presenta gli ornamenti esteriori da Comune e simboleggia l'indole operosa dei suoi abitanti, tradizionalmente dediti all'agricoltura per tutti i sette giorni della settimana",
      fonti: [
        "https://it.wikipedia.org/wiki/Andrano"
      ]
    },
     "Bagnolo-del-Salento": {
    origineStorica:
      "Bagnolo del Salento si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Bagnolo del Salento sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Bagnolo del Salento è costituito da uno sfondo azzurro raffigurante una sirena bicaudata (a due code) che emerge dalle onde di un mare blu e suona l'arpa. L'emblema richiama la storica abbondanza di acque sorgive e stabilimenti balneari del territorio (da cui deriva il nome latino Balneum), paragonando il richiamo delle antiche fonti terapeutiche a quello leggendario delle sirene. Presenta gli ornamenti esteriori da Comune e una versione lapidea è visibile sulla Colonna di San Giorgio in piazza",
      fonti: [
        "https://it.wikipedia.org/wiki/Bagnolo_del_Salento"
      ]
    },
    Botrugno: {
    origineStorica:
      "Botrugno si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Botrugno sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Botrugno è costituito da uno sfondo d'oro raffigurante un granchio nero montante, accompagnato a destra da un tralcio di vite verde e a sinistra da una stella cometa azzurra con due raggi ondeggianti. Riconosciuto ufficialmente nel 1990, presenta gli ornamenti esteriori da Comune e unisce simboli che richiamano l'etimologia del nome (dal greco botrumai, produrre uva) e l'indole determinata della comunità locale",
      fonti: [
        "https://it.wikipedia.org/wiki/Botrugno"
      ]
    },
     "Campi-Salentina": {
    origineStorica:
      "Campi Salentina si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Campi Salentina sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Campi Salentina è costituito da uno sfondo azzurro raffigurante un covone di spighe di grano d'oro, aperto verso l'alto. Dal 1998, l'emblema presenta gli ornamenti esteriori da Città (con la relativa corona turrita) e simboleggia la storica fertilità del territorio, che in passato valse alla cittadina il titolo di Granaio di Terra d'Otranto.",
      fonti: [
        "https://it.wikipedia.org/wiki/Campi_Salentina"
       ]

      },
      Cannole:{
    origineStorica:
      "Cannole si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Cannole sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Cannole è costituito da uno sfondo d'oro raffigurante una canna di verde, fogliata di sette elementi (quattro a destra e tre a sinistra). Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1987, presenta gli ornamenti esteriori da Comune e richiama direttamente l'etimologia del nome del borgo, derivante dai fitti canneti che un tempo caratterizzavano il territorio",
      fonti: [
        "https://it.wikipedia.org/wiki/Cannole"
      ]
      },
       "Caprarica-di-Lecce":{
    origineStorica:
      "Caprarica di Lecce si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Caprarica di Lecce sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Caprarica di Lecce è storicamente rappresentato da una capra in cima a una collina, spesso descritta come intenta a pascolare o nell'atto di salire. L'attuale emblema, pur richiamando in alcune varianti la storia delle famiglie nobiliari locali (come i Guarino e gli Adorno), mantiene il legame con la simbologia tradizionale che vede nella capra l'etimologia del nome capra-ricca, a testimonianza dell'antica abbondanza di pascoli e produzione di latte nel territorio. Presenta gli ornamenti esteriori da Comune, con un gonfalone costituito da un drappo di verde al palo di bianco.",
      fonti: [
        "https://it.wikipedia.org/wiki/Caprarica_di_Lecce"
      ]
       },
       "muro-leccese":{
    origineStorica:
      "Muro Leccese si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Muro Leccese sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Muro Leccese è costituito da uno scudo troncato: nella parte superiore, di rosso, campeggia una testa di moro di profilo ornata da un serto di alloro; nella parte inferiore, d'argento, è raffigurata una cortina di muro formata da ventidue blocchi di pietra nera disposti su sei fasce. L'emblema, che presenta gli ornamenti esteriori da Città, è un chiaro esempio di stemma parlante che richiama sia le antiche mura messapiche (simbolo del territorio), sia l'ipotesi etimologica legata al termine moro, che potrebbe derivare da un'antica popolazione o da un toponimo preesistente. Il motto latino Muriensis Fides (Fede di Muro) sottolinea l'importanza della comunità e della tradizione locale nella storia del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Muro_Leccese"
      ]
       },
       carmiano: {
    origineStorica:
      "Carmiano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Carmiano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Carmiano è costituito da uno scudo in cui campeggia, racchiuso in un medaglione sormontato da una corona aurea, un albero di pino con al centro della cima verde una stella d'oro. Ai piedi del tronco, a una certa altezza dal terreno, sono presenti due strisce parallele di colore marrone. L'emblema simboleggia la fertilità del territorio (rappresentata dalla stella) e la storica diffusione dei pini nella piana del feudo, mentre le strisce indicano i confini entro cui la pianta svettava maestosa.",
      fonti: [
        "https://it.wikipedia.org/wiki/Carmiano"
      ]
       },
       "carpignano-salentino": {
    origineStorica:
      "Carpignano Salentino si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Carpignano Salentino sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Carpignano Salentino è costituito da uno sfondo azzurro raffigurante un pino ad ombrello sradicato (con le radici in vista), sormontato da una corona marchesale e affiancato dalle lettere maiuscole C e P. L'emblema simboleggia l'identità del popolo di Carpignano (Carpiniani Populus), mentre le iniziali sono state storicamente interpretate anche come riferimento a Camillo Personè o a espressioni latine come Concursus Populi. Presenta gli ornamenti esteriori da Comune, con un gonfalone che riproduce lo stemma su un drappo di colore azzurro, bordato di bianco e caricato da un pino d'oro. Il motto latino Populus Carpinianus (Popolo di Carpignano) sottolinea l'importanza della comunità locale nella storia e nell'identità del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Carpignano_Salentino"
      ]
       },
         "Castri-di-Lecce": {
    origineStorica:
      "Castri di Lecce si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Castri di Lecce sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Castri di Lecce è costituito da uno sfondo d'argento raffigurante un albero di ulivo fruttato, al cui fusto è attorcigliato un tralcio di vite da cui pende un grappolo d'uva nera. Il tutto è nutrito su una pianura verde e sormontato da una stella azzurra a sei punte. Concesso ufficialmente nel 1957, presenta gli ornamenti esteriori da Comune e simboleggia l'unione dei due antichi casali, Castrì Guarino e Castrì Francone, attraverso i simboli della fertilità agricola del territorio.",
      fonti: [
        "https://it.wikipedia.org/wiki/Castri_di_Lecce"
      ]
       },
       "Castrignano-de'-Greci": {
    origineStorica:
      "Castrignano de' Greci si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Castrignano de' Greci sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Castrignano de' Greci è costituito da uno sfondo azzurro raffigurante un castello d'argento, merlato alla guelfa, formato da due torri riunite da una cortina di muro. Il castello è sormontato da una corona d'oro a cinque punte e accompagnato lateralmente da due fronde di palma incrociate in punta. Concesso ufficialmente nel 1990, presenta gli ornamenti esteriori da Comune e simboleggia l'antica funzione difensiva del borgo come presidio militare (da Castrum) all'interno della Grecìa Salentina",
      fonti: [
        "https://it.wikipedia.org/wiki/Castrignano_de'_Greci"
      ]
       },
        "Castrignano-del-Capo": {
    origineStorica:
      "Castrignano del Capo si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Castrignano del Capo sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Castrignano del Capo è costituito da uno sfondo azzurro raffigurante un castello d'argento, chiuso e mattonato di nero, con il fastigio privo di merli. Sopra il castello svettano tre torri finestrate, ciascuna merlata alla guelfa, con quella centrale che si presenta più alta e più larga rispetto alle laterali. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1998, presenta gli ornamenti esteriori da Comune e richiama l'etimologia del nome dal latino Castrum (fortezza), in riferimento all'antico sistema difensivo romano e medievale del borgo. Il castello simboleggia la storica funzione di presidio militare del territorio, mentre le tre torri rappresentano le principali famiglie nobiliari che hanno governato il paese nel corso dei secoli. Il motto latino Castrignani Fortitudo (La forza dei Castrignani) sottolinea l'importanza della comunità locale nella storia e nell'identità del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Castrignano_del_Capo"
      ]
       } ,
       "cavallino": {
    origineStorica:
      "Cavallino si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",  
    origineMitologica:
      "Le tradizioni popolari di Cavallino sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Cavallino è costituito da uno sfondo azzurro raffigurante un Pegaso d'argento. Il cavallo alato è rappresentato slanciato e rivolto verso l'alto, inserito all'interno di un quadrato o scudo sormontato da una corona dorata e circondato da due ramoscelli. Sebbene possa sembrare uno stemma parlante, il cavallo non richiama direttamente il nome del paese; l'etimologia più accreditata lega infatti il toponimo al termine latino gabulum (tassa) o alla radice greca kàbas (vigilanti del dazio).",
      fonti: [
        "https://it.wikipedia.org/wiki/Cavallino_(Italia)"
      ]
       },
       collepasso: {
    origineStorica:
      "Collepasso si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Collepasso sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Collepasso è costituito da uno sfondo azzurro raffigurante cinque colli d'oro, ordinati in fascia e tra loro uniti, su cui poggia un passero al naturale. L'emblema, concesso ufficialmente con Decreto del Presidente della Repubblica nel 1986, è un classico esempio di stemma parlante, dove i colli e il passero richiamano graficamente il nome della città. Presenta gli ornamenti esteriori da Comune, con un drappo per il gonfalone di colore giallo bordato di azzurro e caricato da cinque colli d'oro, ordinati in fascia e tra loro uniti, su cui poggia un passero al naturale. Il motto latino Collepassani Fidelis (I Collepassani sono fedeli) sottolinea l'importanza della comunità locale nella storia e nell'identità del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Collepasso"
      ]
       },
       diso: {
    origineStorica:
      "Diso si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Diso sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Diso è costituito da uno sfondo azzurro raffigurante un agnello pasquale d'argento, con la testa rivolta in maestà (frontale), intento a reggere con la zampa anteriore destra una bandiera bifida dello stesso colore, crociata di rosso. L'agnello è raffigurato passante su una pianura erbosa di verde e simboleggia la storica vocazione del territorio all'allevamento ovino, oltre a richiamare un celebre aneddoto locale che ha dato agli abitanti il soprannome di unagnuli. Presenta gli ornamenti esteriori da Comune, con un gonfalone costituito da un drappo di colore azzurro. Il motto latino Disani Fidelis (I Disani sono fedeli) sottolinea l'importanza della comunità locale nella storia e nell'identità del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Diso"
      ]
       },
       "gaiano-del-Capo": {
    origineStorica:
      "Gaiano del Capo si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Gaiano del Capo sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Gaiano del Capo è costituito da uno sfondo azzurro raffigurante un gallo d'oro, posto in maestà (con la testa rivolta frontalmente) e accompagnato da tre spighe di grano dello stesso metallo. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1987, presenta gli ornamenti esteriori da Comune e sim  boleggia l'identità del popolo di Gaiano (Galiani Populus), mentre le spighe richiamano la storica vocazione agricola del territorio. Il gallo, simbolo di vigilanza e rinascita, sottolinea l'importanza della comunità locale nella storia e nell'identità del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Gaiano_del_Capo"
      ]
       },
       giugianello: {
    origineStorica:
      "Giugianello si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Giugianello sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",  
    significatoStemma:  
      "Lo stemma del Comune di Giuggianello è costituito da uno sfondo azzurro raffigurante due lettere G maiuscole e quattro macine (o ruote di mulino). L'emblema richiama direttamente il nome della città e l'antico casale di Quattromacine, un importante insediamento medievale oggi sito archeologico situato nel territorio comunale. Presenta gli ornamenti esteriori da Comune e simboleggia il legame storico tra l'abitato moderno e le sue origini rurali e produttive",
      fonti: [
        "https://it.wikipedia.org/wiki/Giugianello"
      ]
       },
       guagnano: {
    origineStorica:
      "Guagnano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Guagnano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Guagnano è costituito da uno sfondo azzurro (o celeste) raffigurante un cavallo bianco privo di briglie, fermo o al galoppo su una pianura verde, sovrastato da un maestoso albero di leccio (o talvolta interpretato come pino). Adottato storicamente nel Cinquecento, l'emblema presenta gli ornamenti esteriori da Comune e simboleggia, attraverso il cavallo, i leggendari allevamenti dei Messapi, mentre l'albero richiama i fitti boschi medievali che un tempo caratterizzavano il feudo",    
      fonti: [
        "https://it.wikipedia.org/wiki/Guagnano"
      ]    
        }, 
        lequile: {
    origineStorica:
      "Lequile si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",  
    origineMitologica:  
      "Le tradizioni popolari di Lequile sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Lequile è costituito da uno sfondo azzurro raffigurante un'aquila d'oro rivolta verso sinistra (araldicamente rivoltata), con il volo alzato, allumata e linguata di rosso. Concesso ufficialmente con decreto del Presidente della Repubblica nel 2013, l'emblema è sormontato da una corona all'antica a nove punte e simboleggia le leggendarie origini romane del borgo, fondato secondo la tradizione dal centurione Leculo. Il nome Lequile, infatti, sarebbe una storpiatura del latino Leculeum, a sua volta derivante da Leculo. L'aquila, simbolo di forza e nobiltà, rappresenta la comunità locale e il suo legame con le antiche radici storiche, mentre la corona all'antica sottolinea l'importanza del borgo nella storia della Terra d'Otranto.",
      fonti: [
        "https://it.wikipedia.org/wiki/Lequile"
      ]
       },  
       lizzanello: {  
    origineStorica:
      "Lizzanello si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Lizzanello sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Lizzanello è costituito da uno sfondo azzurro raffigurante una pianta di elce (leccio), ghiandata d'oro e nascente dalla campagna al naturale, con una lupa nera ferma contro il fusto dell'albero. Concesso ufficialmente nel 2002, l'emblema presenta gli ornamenti esteriori da Comune e richiama quasi identicamente lo stemma di Lecce, a conferma della tesi storica che vede nel borgo una Licyanellus (Piccola Lecce) fondata dai profughi della città capoluogo.",
      fonti: [
        "https://it.wikipedia.org/wiki/Lizzanello"
      ]
       },
       matino: {
    origineStorica:
      "Matino si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Matino sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Matino è costituito da un campo di cielo che raffigura un sole d'oro nascente da un monte a tre vette (all'tedesca) di colore verde. Sulla vetta centrale, che cela parzialmente la base del sole, è riportata la lettera maiuscola M in argento. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 2004, presenta gli ornamenti esteriori da Città e simboleggia l'alba (o il mattino), richiamando graficamente sia il nome del comune che la sua posizione collinare",
      fonti: [
        "https://it.wikipedia.org/wiki/Matino"
      ]
       },
       melissano: {
    origineStorica:
      "Melissano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Melissano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Melissano è costituito da uno scudo troncato e semipartito che racchiude diversi simboli legati alla storia e alle tradizioni produttive del territorio. Dal 2003, la città si fregia degli ornamenti esteriori da Città, con la relativa corona turrita.",
      fonti: [
        "https://it.wikipedia.org/wiki/Melissano"
      ]
       },
       miggiano: {
    origineStorica:
      "Miggiano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Miggiano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Miggiano è costituito da uno sfondo azzurro raffigurante un melo al naturale (o talvolta descritto come ulivo) sradicato e posto su una pianura di verde. Dal 2003, la città si fregia degli ornamenti esteriori da Città, con la relativa corona turrita dorata, simboleggiando la fertilità del proprio territorio e la storica dedizione della comunità all'agricoltura",
      fonti
        : [
          "https://it.wikipedia.org/wiki/Miggiano"

        ]
       },
       "monteroni-di-lecce": {
    origineStorica:
      "Monteroni di Lecce si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Monteroni di Lecce sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Monteroni di Lecce è costituito da uno sfondo azzurro raffigurante un monte al naturale a tre vette, sulla cui cima centrale sono posti un ramo di palmizio (in banda) e un albero di olivo (in sbarra), entrambi di verde. Nella parte superiore dello scudo sono presenti due stelle d'argento a otto raggi. Dal 2003, la città presenta gli ornamenti esteriori da Città, con la relativa corona turrita dorata",
      fonti: [
        "https://it.wikipedia.org/wiki/Monteroni_di_Lecce"
      ]
       }, 
       "montesano-salentino": {
    origineStorica:
      "Montesano Salentino si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Montesano Salentino sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Montesano Salentino è costituito da uno sfondo azzurro raffigurante una montagna rocciosa d'argento, di forma pressoché conica e isolata. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 2003, presenta gli ornamenti esteriori da Comune e richiama graficamente l'etimologia del nome del borgo, storicamente associato alla salubrità del clima e alla fertilità delle terre su cui sorge.",
      fonti: [
        "https://it.wikipedia.org/wiki/Montesano_Salentino"
      ]
       },
       "morciano-di-leuca": {
    origineStorica:
      "Morciano di Leuca si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Morciano di Leuca sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Morciano di Leuca è costituito da uno sfondo bianco (argento) raffigurante una fortezza o torre sormontata da altre due torri più piccole, il tutto cimato da una corona. L'emblema è circondato da due rametti di ulivo, simbolo della storica economia agricola del basso Salento e della vasta presenza di frantoi ipogei nel territorio. Presenta gli ornamenti esteriori da Comune e richiama la funzione difensiva che il borgo, un tempo racchiuso in un quadrilatero di mura, svolgeva contro le incursioni nemiche.",
      fonti: [
        "https://it.wikipedia.org/wiki/Morciano_di_Leuca"
      ]
       },
       neviano: {
    origineStorica:
      "Neviano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Neviano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Neviano è costituito da uno sfondo azzurro raffigurante due cime montuose sormontate, quella di sinistra, da un albero (generalmente un ulivo) e, quella di destra, da una torre. Tra le due cime campeggia un sole d'oro raggiante. L'emblema presenta gli ornamenti esteriori da Comune e richiama la posizione del borgo sulle Serre salentine, oltre a fare riferimento alla fertilità e alla forza difensiva del territorio",
      fonti: [
        "https://it.wikipedia.org/wiki/Neviano"
      ]
        },
      nociglia: {
    origineStorica:
      "Nociglia si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Nociglia sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Nociglia è costituito da uno sfondo d'argento raffigurante un albero di noce sradicato, affiancato a sinistra (araldicamente sinistrato) da un giglio gambuto e fiorito di tre pezzi, il tutto posto su una terrazza di verde. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1968, presenta gli ornamenti esteriori da Comune e richiama l'etimologia del nome (dal latino nux-nucis), legata alla storica e abbondante presenza di alberi di noce e gigli selvatici nel territorio. Il motto latino Nucis Fructus (Il frutto della noce) sottolinea l'importanza della comunità locale nella storia e nell'identità del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Nociglia"
      ]
       },
       ortelle: {
    origineStorica:
      "Ortelle si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Ortelle sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Ortelle è costituito da uno sfondo d'argento che raffigura una complessa composizione di elementi architettonici e naturali, simboleggianti la storia e l'identità del borgo e della sua frazione. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1998, presenta gli ornamenti esteriori da Comune e unisce i simboli della comunità locale.",
      fonti: [
        "https://it.wikipedia.org/wiki/Ortelle" 
      ]
        },
        "palmariggi": {
    origineStorica:
      "Palmariggi si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Palmariggi sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Palmariggi è costituito da uno sfondo d'argento raffigurante un ramo di palma di verde posto verticalmente (in palo). Concesso ufficialmente con decreto del Presidente della Repubblica nel 1970, presenta gli ornamenti esteriori da Comune e richiama direttamente l'etimologia del nome della città, legata alla leggenda della Madonna che apparve con una palma per proteggere il borgo dall'invasione dei Turchi nel 1480.",
      fonti: [
        "https://it.wikipedia.org/wiki/Palmariggi"
      ]
       },
       ruffano: {
    origineStorica:
      "Ruffano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Ruffano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Ruffano è costituito da uno sfondo azzurro raffigurante tre collinette verdi poste in fascia, con quella centrale che sprigiona una fiamma rossa. Il tutto è sormontato da una grande lettera R maiuscola d'oro, coronata all'antica. L'emblema simboleggia la posizione geografica del borgo sulle Serre Salentine e utilizza il fuoco come simbolo di purificazione e amore, mentre la lettera richiama l'iniziale del nome della cittadina, legata secondo la tradizione al centurione romano Ruffo. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 2003, presenta gli ornamenti esteriori da Comune e simboleggia l'identità del popolo di Ruffano (Ruffaniani Populus), sottolineando l'importanza della comunità locale nella storia e nell'identità del borgo salentino.",
      fonti: [
        "https://it.wikipedia.org/wiki/Ruffano"
      ]
       },
       "salice-salentino": {
    origineStorica:
      "Salice Salentino si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Salice Salentino sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Salice Salentino è costituito da uno sfondo azzurro raffigurante un albero di salice piangente (o talvolta interpretato come un elce/quercia in versioni storiche) al naturale, sul cui tronco si intreccia una lettera S maiuscola d'oro. Presenta gli ornamenti esteriori da Comune, con una corona gemmata a cinque punte, e simboleggia l'identità del borgo attraverso un classico esempio di stemma parlante che richiama il nome della città e la storica diffusione di queste piante nel territorio.",
      fonti: [
        "https://it.wikipedia.org/wiki/Salice_Salentino"
      ]
       },
       sannarica: {
    origineStorica:
      "Sannarica si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Sannarica sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Sanarica (spesso citato come Sannarica in dialetto o testi antichi) è costituito da uno sfondo azzurro raffigurante cinque torri d'oro poste molto vicine tra loro, quasi a formare la struttura di un'imponente fortezza. Presenta gli ornamenti esteriori da Comune e simboleggia storicamente la risoluzione delle antiche contese territoriali operata da Giovanni Antonio Orsini Del Balzo, il quale fece costruire delle torri per delimitare i confini tra i vari casali.",
      fonti: [
        "https://it.wikipedia.org/wiki/Sannarica" 
      ]
       },
       "San-Cesario-di-Lecce": {
    origineStorica:
      "San Cesario di Lecce si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di San Cesario di Lecce sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di San Cesario di Lecce è costituito da uno sfondo azzurro raffigurante il busto di San Cesario Diacono e Martire, patrono della città. Il Santo è rappresentato con la carnagione al naturale, vestito con una tunica rossa e una dalmatica d'oro, mentre regge con la mano destra una palma del martirio verde e con la sinistra un libro d'oro. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 2012, presenta gli ornamenti esteriori da Città e simboleggia l'identità religiosa e storica della comunità, profondamente legata al culto del martire romano",
      fonti: [
        "https://it.wikipedia.org/wiki/San_Cesario_di_Lecce"
      ]
       },
        "San-Pietro-in-Lama": {
    origineStorica:
      "San Pietro in Lama si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di San Pietro in Lama sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di San Pietro in Lama è costituito da uno sfondo azzurro raffigurante un braccio vestito, uscente dal lato sinistro dello scudo, che regge con la mano di carnagione due chiavi d'oro decussate (incrociate). Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1970, presenta gli ornamenti esteriori da Comune e simboleggia l'identità religiosa del borgo, le cui chiavi richiamano direttamente l'iconografia di San Pietro Apostolo, titolare della parrocchia e patrono della città.",  
      fonti: [
        "https://it.wikipedia.org/wiki/San_Pietro_in_Lama"
      ]
       },
       "San-donato-di-lecce": {
    origineStorica:
      "San Donato di Lecce si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di San Donato di Lecce sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di San Donato di Lecce è costituito da uno sfondo azzurro raffigurante il busto di San Donato Vescovo, patrono della città. Il Santo è rappresentato con la mitra in testa e il pastorale nella mano sinistra, mentre con la destra è in atto di benedire. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1951, presenta gli ornamenti esteriori da Comune e simboleggia la profonda devozione della comunità verso il Santo Martire di Arezzo.",
      fonti: [
        "https://it.wikipedia.org/wiki/San_Donato_di_Lecce"
      ]
       }, 
       "San-Cassiano": {
    origineStorica:
      "San Cassiano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di San Cassiano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di San Cassiano è costituito da uno sfondo azzurro raffigurante il busto di San Cassiano Martire, patrono della città. Il Santo è rappresentato con la carnagione al naturale, vestito con paramenti sacri e sormontato da una corona d'oro, mentre regge con la mano destra la palma del martirio e con la sinistra un libro aperto. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1977, presenta gli ornamenti esteriori da Comune e simboleggia l'identità spirituale del borgo, divenuto autonomo da Botrugno nel 1975.",  
      fonti: [
        "https://it.wikipedia.org/wiki/San_Cassiano"
      ]
        },
        scorrano: {
    origineStorica:
      "Scorrano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Scorrano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Scorrano è costituito da uno sfondo azzurro raffigurante un'aquila al naturale che sorvola tre alberi di quercia. L'emblema presenta gli ornamenti esteriori da Comune e richiama le leggendarie origini romane del borgo: l'aquila simboleggia la fedeltà a Roma, mentre le querce rappresentano la fitta vegetazione che un tempo circondava l'abitato.",
      fonti: [
        "https://it.wikipedia.org/wiki/Scorrano"
      ]
       },
        "spongano": {
      origineStorica:
        "Spongano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
      origineMitologica:
        "Le tradizioni popolari di Spongano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
      significatoStemma:
        "Lo stemma del Comune di Spongano è costituito da uno sfondo rosso (di rosso) raffigurante un fusto di canna d'oro posto verticalmente (in palo), sulla cui sommità è posta una spugna dello stesso metallo. Nella parte superiore dello scudo (in capo) sono presenti tre stelle d'oro a otto raggi, disposte in modo irregolare (male ordinate)",
      fonti: [
        "https://it.wikipedia.org/wiki/Spongano"
      ]
       },
         "Sogliano-Cavour": {
    origineStorica:
      "Sogliano Cavour si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Sogliano Cavour sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Sogliano Cavour è costituito da uno sfondo azzurro raffigurante un sole d'oro raggiante, accompagnato in punta da una luna crescente d'argento. L'emblema presenta gli ornamenti esteriori da Comune e richiama l'etimologia leggendaria del nome del borgo, che si vorrebbe derivato da Solium Jani (trono di Giano) o legato all'adorazione del dio Sole in epoca antica. L'appellativo Cavour fu aggiunto ufficialmente con regio decreto nel 1862 per distinguere il comune da Sogliano al Rubicone e omaggiare lo statista piemontese",
      fonti: [
        "https://it.wikipedia.org/wiki/Sogliano_Cavour"
      ]
       },
       supersano: {
    origineStorica:
      "Supersano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Supersano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Supersano è costituito da uno sfondo viola raffigurante un folto bosco, simbolo del leggendario Bosco Belvedere che un tempo ricopriva il territorio. Nella parte superiore sinistra dello scudo è presente un grappolo d'uva, mentre in quella destra figurano due rami d'ulivo incrociati. Concesso ufficialmente nel 1971, l'emblema presenta gli ornamenti esteriori da Comune e ha sostituito la vecchia insegna che raffigurava una secolare quercia abbattuta all'inizio del Novecento.",
      fonti: [
        "https://it.wikipedia.org/wiki/Supersano"
      ]
       },
        surano: {
      origineStorica:
        "Surano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
      origineMitologica:
        "Le tradizioni popolari di Surano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
      significatoStemma:
        "Lo stemma del Comune di Surano è costituito da uno scudo diviso diagonalmente da una banda trasversale. Presenta gli ornamenti esteriori da Comune e ha sostituito un'arma civica più antica che raffigurava un'aquila con le ali spiegate, simbolo delle presunte origini romane del borgo. L'attuale versione è visibile anche in bassorilievo sulla facciata della Chiesa Madre, dove compare accanto ai blasoni delle famiglie nobiliari che ne sostennero l'erezione",
      fonti: [
        "https://it.wikipedia.org/wiki/Surano"
      ]
       },
       surbo: {
    origineStorica:
      "Surbo si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",  
    origineMitologica:
      "Le tradizioni popolari di Surbo sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Surbo è costituito da uno sfondo azzurro (o grigio-azzurro) raffigurante un albero di sorbo fruttato, alla cui base è presente un lupo (o una lupa). L'emblema presenta gli ornamenti esteriori da Comune, con un drappo per il gonfalone di colore azzurro.",
      fonti: [
        "https://it.wikipedia.org/wiki/Surbo"
      ]
       },
       taurisano: {
    origineStorica:
      "Taurisano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Taurisano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Taurisano è costituito da uno sfondo d'argento raffigurante un toro di nero, fermo su una pianura di verde. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 2003, presenta gli ornamenti esteriori da Comune e simboleggia l'etimologia popolare del nome della città, storicamente interpretata come taurus sanus (toro sano)",
      fonti: [
        "https://it.wikipedia.org/wiki/Taurisano"
      ]
       },
         taviano: {
    origineStorica:
      "Taviano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Taviano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma della Città di Taviano è costituito da uno sfondo rosso raffigurante tre racemi di dattero verdi, disposti a ventaglio e fruttati d'oro. Concesso ufficialmente con Decreto del Presidente della Repubblica nel 1968, presenta gli ornamenti esteriori da Città e simboleggia, attraverso la palma (di cui i racemi sono parte), la vittoria e la rinascita",
      fonti: [
        "https://it.wikipedia.org/wiki/Taviano"
      ]
       },
       trepuzzi: {
    origineStorica:
      "Trepuzzi si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Trepuzzi sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Trepuzzi è costituito da uno sfondo d'argento raffigurante tre pozzi di rosso, murati di nero. Il pozzo centrale è rappresentato più grande e completo di verricello e corda di nero, mentre i due laterali sono di dimensioni minori. Concesso ufficialmente con Decreto del Presidente della Repubblica il 15 luglio 1982, presenta gli ornamenti esteriori da Comune e un gonfalone partito di bianco e di rosso.",
      fonti: [
        "https://it.wikipedia.org/wiki/Trepuzzi"
      ]
       },
       tiggiano: {
    origineStorica:
      "Tiggiano si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Tiggiano sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Tiggiano è costituito da uno sfondo azzurro raffigurante la testa di Giano bifronte d'oro. L'emblema presenta gli ornamenti esteriori da Comune e richiama una delle principali ipotesi etimologiche del nome del borgo, che deriverebbe proprio dal dio romano Giano.",
      fonti: [
        "https://it.wikipedia.org/wiki/Tiggiano"
      ]
       },
        tuglie: {
    origineStorica:
      "Tuglie si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Tuglie sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Tuglie è costituito da uno scudo troncato: nella parte superiore, di azzurro (o di cielo), raffigura una calandra (un uccello simile all'allodola) rivolta, sormontata da tre stelle d'oro a sei raggi; nella parte inferiore, d'argento, presenta quattro pali di rosso. L'emblema presenta gli ornamenti esteriori da Comune, con una corona senza punte e rami di foglie a contorno",
      fonti: [
        "https://it.wikipedia.org/wiki/Tuglie"
      ]
        },
       "uggiano-la-chiesa": {
    origineStorica:
      "Uggiano La Chiesa si sviluppa come centro agricolo e rurale dell'entroterra leccese, con una storia che attraversa età antica, medievale e moderna, legata alla coltivazione e alla pastorizia.",
    origineMitologica:
      "Le tradizioni popolari di Uggiano La Chiesa sono principalmente legate a racconti di santi patroni e a narrazioni rurali, senza un mito fondativo classico documentato.",
    significatoStemma:
      "Lo stemma del Comune di Uggiano la Chiesa è costituito da uno sfondo azzurro raffigurante una chiesa d'argento, chiusa e finestrata di nero, fondata su una pianura di verde. L'edificio è accompagnato a destra da un sole d'oro e a sinistra da una luna d'argento crescente. Concesso ufficialmente nel 1978, presenta gli ornamenti esteriori da Comune e costituisce un esempio di stemma parlante, richiamando nel nome e nel simbolo la centralità della sua antica chiesa parrocchiale rispetto ai casali vicini.",
      fonti: [
        "https://it.wikipedia.org/wiki/Uggiano_La_Chiesa"
      ]
       }, 
       
        

      
        


    
       
        


  };


export const comuni: ComuneRecord[] = comuniLecce
  .filter((nome, index, array) => array.indexOf(nome) === index)
  .map((nome) => {
    const slug = slugify(nome);
    const base = dettagli[slug];

    if (base) {
      return { nome, slug, ...base };
    }

    return {
      nome,
      slug,
      origineStorica: `${nome} ha una storia locale che attraversa età antica, medioevo ed età moderna nel quadro della Terra d'Otranto. Questa scheda è in aggiornamento con dati archivistici specifici del comune.`,
      origineMitologica: `Per ${nome} le tradizioni mitologiche locali sono in corso di verifica puntuale su fonti territoriali e studi demo-etno-antropologici.`,
      significatoStemma: `Il significato araldico dello stemma di ${nome} è in fase di revisione filologica sulla base della blasonatura ufficiale.`,
      fonti: []
    };
  });

export const comuniMap = Object.fromEntries(comuni.map((c) => [c.slug, c]));
