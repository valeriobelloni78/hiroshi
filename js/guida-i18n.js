/* =============================================================================
   HIROSHI · guida-i18n.js — i testi del manuale, nelle quattro lingue

   Si carica DOPO `i18n.js` e solo dentro `guida.html`: lo strumento non ne ha
   bisogno, e quaranta kilobyte di prosa non devono stare sulla pagina che deve
   aprire un contesto audio in meno di un secondo. Le due tabelle usano lo
   stesso `dice()` e lo stesso `applicaTesti()`, quindi il selettore di lingua
   in testa alla guida è lo stesso codice di quello dello strumento.

   IL TONO È QUELLO DI UN MANUALE, e non è una preferenza di stile: è la
   funzione del documento. Qui non si racconta che cosa si prova ad ascoltare —
   quello lo fa lo strumento — si dice che cosa fa un comando, in che corsa si
   muove, in quale unità, e che cosa cambia nel segnale. Una frase evocativa in
   una tabella di parametri è una riga che chi cerca un numero deve saltare.

   I NOMI DEI COMANDI NON SI RIPETONO QUI. Le etichette vengono da `i18n.js` —
   `fl.attacco`, `par.ritorni`, `timbri.vetro` — perché sono le STESSE parole
   che stanno sui cursori: due copie divergerebbero, e il manuale che chiama
   un comando con un nome che sul pannello non c'è è peggio di nessun manuale.
   Qui stanno solo le descrizioni e le corse.
============================================================================= */

const GUIDA = {

  /* ------------------------------------------------------------- italiano */
  it: {
    "g.titolo":    "Hiroshi · Guida",
    "g.torna":     "Torna allo strumento",
    "g.foot.code": "Il codice su GitHub",
    "g.occhiello": "Manuale d'uso",
    "g.intro":     "Hiroshi è un generatore di ambienti sonori. Lo strumento produce due classi di eventi: impulsi brevi e suoni tenuti. Gli eventi cadono su otto linee cicliche indipendenti. Un campo armonico intona gli eventi, e il campo si sposta lentamente. Un banco d'uscita somma le sorgenti e porta un equalizzatore, un limitatore e un registratore. La terza sorgente riproduce materiale registrato: lo rallenta e ci aggiunge degli effetti.",

    "g.col.par":   "Parametro",
    "g.col.corsa": "Corsa",
    "g.col.fun":   "Funzione",
    "g.col.nome":  "Nome",
    "g.col.desc":  "Sintesi",
    "g.col.valore": "Valore",
    "g.col.periodi": "Periodi",
    "g.corsa.ott":    "0 – 3,2 ott",
    "g.corsa.ottmov": "0 – 2 ott",
    "g.spec.krete":  "Rete",
    "g.spec.kmem":   "Memoria",

    /* 0 · panoramica */
    "g.pan.t": "Catena del segnale",
    "g.pan.catena": "sorgente → normalizzatore → inserto → livello → somma → colore → equalizzatore → limitatore → uscita\nlivello → mandata → riverbero → somma",
    "g.pan.1": "Lo strumento ha tre sorgenti indipendenti. Il tasto ON sotto il canale del mixer spegne una sorgente. Ogni sorgente ha un canale nel banco. Il canale porta un normalizzatore, un inserto, un cursore di livello e una mandata al riverbero comune. La somma dei tre canali passa per il filtro di colore d'insieme, per l'equalizzatore a otto bande e per il limitatore.",
    "g.pan.2": "Il tasto ON spegne il suono. Il modello che genera il suono continua a lavorare.",

    /* 1 · struttura temporale */
    "g.tempo.t": "Struttura temporale",
    "g.tempo.1": "Le linee cicliche sono otto, quattro per classe. Ogni linea ha un periodo suo: da 3 a 30 s per le gocce, da 7 a 60 s per i tessuti. Ogni linea tiene una fase indipendente. Il generatore riempie un giro alla volta e prenota gli eventi con un anticipo di 0,15 s.",
    "g.tempo.2": "I quattro periodi di una classe sono coprimi a due a due. La combinazione delle otto fasi si ripete dopo il minimo comune multiplo dei periodi. Con i valori d'esordio il riallineamento arriva dopo più di sessanta ore.",
    "g.tempo.3": "Ogni linea ha una riga di comandi. La riga mostra la durata del giro, un interruttore di silenziamento e un comando di rigenerazione. Il comando di rigenerazione sostituisce le note di quella linea. Le altre linee non cambiano.",

    /* 2 · gocce */
    "g.gocce.t": "Gocce",
    "g.gocce.1": "Le gocce sono impulsi brevi con inviluppo percussivo. Ogni linea tiene una sequenza di posizioni nel campo armonico. La linea ripete la sequenza a ogni giro. La sequenza cambia solo dopo una sostituzione.",
    "g.gocce.2": "Tre timbri occupano un posto che gli altri non hanno. Bolla muove l'altezza dentro l'evento: l'altezza sale sulla nota, e il campo legge l'altezza d'arrivo. Pelle è il solo timbro del registro basso. Argilla è grana e non nota, e per questo sta tre decibel sotto gli altri.",
    "g.gocce.forma": "Forma del suono",
    "g.gocce.insieme": "Insieme",
    "g.gocce.man": "Manopole",
    "g.gocce.timbri": "I dieci timbri",

    "g.p.attacco":  "Tempo di salita dell'inviluppo.",
    "g.p.coda":     "Tempo di discesa. Questo tempo determina la lunghezza della tacca radiale sul quadrante.",
    "g.p.inarm":    "Scostamento dei parziali dai multipli interi della fondamentale.",
    "g.p.brill":    "Frequenza di taglio del filtro passa-basso. La scala è esponenziale.",
    "g.p.corpo":    "Peso della fondamentale rispetto ai parziali.",
    "g.p.addens":   "Frazione del giro che contiene gli eventi di una frase. A valori bassi gli eventi si raccolgono all'inizio del giro. A valore pieno gli eventi coprono tutto il giro.",
    "g.p.densita":  "Numero massimo di eventi per giro. Lo strumento sorteggia il numero effettivo di ogni frase entro questo limite. Il sorteggio avviene alla nascita della frase.",
    "g.p.spazio":   "Mandata al riverbero comune del canale.",
    "g.p.registro": "Ampiezza della finestra sul campo armonico. A cursore pieno la finestra copre poco più di tre ottave.",
    "g.p.calore":   "Parametro unico del timbro. Ogni timbro interpreta questo valore a modo suo. La corona mostra il valore effettivo dopo l'influenza dell'ora del giorno.",

    "g.tim.vetro":   "Sinusoide con due parziali inarmonici. La coda è lunga.",
    "g.tim.legno":   "Impulso filtrato. La risonanza è media e il decadimento è rapido.",
    "g.tim.onda":    "Triangolare filtrata. L'attacco è morbido. Non ci sono parziali inarmonici.",
    "g.tim.soffio":  "Rumore in una banda stretta. La banda segue l'altezza della nota.",
    "g.tim.corda":   "Dente di sega con filtro passa-basso. Il taglio scende durante la coda. Il timbro non usa una Karplus-Strong: un anello su un nodo di ritardo non scende sotto i 128 campioni. Quel limite fisserebbe l'altezza massima a 375 Hz.",
    "g.tim.metallo": "Sei parziali in rapporti inarmonici fissi. Ogni parziale decade con un tempo suo.",
    "g.tim.canna":   "Quadra filtrata con formante fissa. L'attacco porta del rumore.",
    "g.tim.bolla":   "Sinusoide con glissata ascendente di 40 ms. La glissata arriva sulla nota. L'attacco porta un tic di rumore. L'inarmonicità governa la profondità della salita. A zero la salita non c'è.",
    "g.tim.pelle":   "Membrana. L'altezza scende sulla nota in 35 ms. Sopra l'altezza sta un colpo di rumore passa-basso di 12 ms. Il suono è quasi tutto fondamentale.",
    "g.tim.argilla": "Sferzata di rumore di 25 ms dentro tre passa-banda a Q alto. I filtri sono accordati sulla nota e su due parziali. La coda è la risonanza dei filtri e non un inviluppo.",

    /* 3 · tessuti */
    "g.tess.t": "Tessuti",
    "g.tess.1": "I tessuti sono suoni tenuti. La durata va da pochi secondi a un minuto.",
    "g.tess.2": "I tenuti stanno in quattro registri: fondo, corpo, aria e velo. Lo strumento ripiega per ottave la nota del campo dentro il registro del tenuto. La classe d'altezza resta la stessa e il registro cambia. Nell'aria stanno quattro tenuti: Cavo, Rugiada, Riflesso e Serra.",
    "g.tess.timbri": "I dieci tenuti",

    "g.p.apertura":  "Tempo di salita dell'inviluppo.",
    "g.p.chiusura":  "Tempo di discesa.",
    "g.p.movimento": "Ampiezza del movimento interno.",
    "g.p.tbrill":    "Frequenza di taglio del filtro passa-basso.",
    "g.p.tcorpo":    "Peso della fondamentale rispetto alle bande superiori.",
    "g.p.intreccio": "Durata di una tenuta come frazione del periodo della sua linea.",
    "g.p.livello":   "Livello della classe rispetto al primo piano, in decibel. Questo è un parametro del modello e l'asta del mixer è un comando distinto. La deriva muove il livello di ±9 dB. Un mood lo riscrive.",
    "g.p.tspazio":   "Mandata al riverbero comune del canale.",
    "g.p.tregistro": "Ampiezza della finestra sul campo armonico.",
    "g.p.passo":     "Velocità del movimento interno. L'unità dipende dal tenuto: centesimi di semitono, hertz di battimento o larghezza di banda.",

    "g.ten.bordone":  "Fondamentale con quinta e ottava. L'intonazione deriva molto lentamente.",
    "g.ten.marea":    "Due bande di rumore filtrato. Le due bande si scambiano energia.",
    "g.ten.attrito":  "Dente di sega dentro un filtro passa-basso. La frequenza di taglio oscilla.",
    "g.ten.frangia":  "Due sinusoidi a distanza di pochi hertz. Il battimento è la loro differenza.",
    "g.ten.rugiada":  "Modulazione di frequenza in rapporto di campana, 2,76. Due oscillatori lentissimi muovono l'indice. I parziali nascono e muoiono. L'altezza resta ferma.",
    "g.ten.riflesso": "Una presa diretta e una presa ritardata di 6–18 ms si sommano. Il ritardo scivola lentamente. L'interferenza scava nello spettro un pettine di buchi, e il pettine cammina. La rete non ha retroazione.",
    "g.ten.serra":    "Quattro parziali armonici. Tre oscillatori lentissimi in rapporto irrazionale muovono le ampiezze, e ogni parziale riceve una combinazione diversa. Il tenuto non batte.",
    "g.ten.cavo":     "Tre formanti. Le formanti si spostano fra la posizione della «a» e quella della «u». L'altezza resta ferma e lo spettro si muove.",
    "g.ten.brina":    "Parziali alti. Le ampiezze si accendono e si spengono in modo indipendente.",
    "g.ten.soglia":   "Rumore ad alta frequenza. Varia solo il livello.",

    /* 4 · inserti */
    "g.ins.t": "Inserti",
    "g.ins.1": "Ogni classe ha un inserto sul proprio canale. L'inserto sta fra il normalizzatore e la coppia livello/mandata. La tendina sotto il quadrante sceglie l'effetto. Le tre manopole cambiano funzione con l'effetto.",
    "g.ins.2": "Il riverbero non sta fra gli effetti. Il comando Spazio della corona è già la mandata alla stanza comune.",
    "g.ins.3": "Il cambio di effetto dal vivo passa per una dissolvenza di 30 ms in entrata e in uscita.",

    "g.eff.niente":  "Inserto vuoto. Le tre manopole restano disattivate.",
    "g.eff.eco":     "Linea di ritardo con retroazione. Un passa-basso a 2,8 kHz sta nell'anello. La miscelazione fra secco e ripetizioni è a potenza costante.",
    "g.eff.tremolo": "Modulazione d'ampiezza sui due canali. Lo sfasamento fra destra e sinistra è regolabile.",
    "g.eff.coro":    "Due copie ritardate di 11 e 17 ms. Le due copie si modulano in controfase. La larghezza nasce dalla differenza fra i due lati.",
    "g.eff.filtro":  "Filtro passa-basso risonante. Un oscillatore lento muove il taglio. L'effetto sta in serie e non in miscelazione.",

    "g.pe.tempo":      "Tempo di ritardo.",
    "g.pe.ritorni":    "Guadagno d'anello. Il massimo è 0,80. Sopra questo valore la coda cresce invece di scendere.",
    "g.pe.quantita":   "Miscelazione fra segnale diretto ed effetto.",
    "g.pe.velocita":   "Frequenza dell'oscillatore di modulazione.",
    "g.pe.profondita": "Ampiezza della modulazione.",
    "g.pe.larghezza":  "Sfasamento della modulazione fra i due canali. A 0° il suono pulsa al centro. A 180° il suono si sposta da un lato all'altro.",
    "g.pe.taglio":     "Frequenza di taglio. La scala è esponenziale.",
    "g.pe.risonanza":  "Fattore di merito del filtro.",
    "g.pe.movimento":  "Escursione dell'oscillatore lento sul taglio. L'escursione sta in ottave attorno alla frequenza impostata.",

    /* 5 · paesaggio */
    "g.pae.t": "Paesaggio",
    "g.pae.1": "Il paesaggio riproduce materiale registrato. Il materiale è un file caricato o una presa dal microfono. Lo strumento rallenta il materiale di un fattore fra 1 e 10 e non lo traspone. Il materiale non si conserva: vive finché la pagina resta aperta.",
    "g.pae.2": "Il rallentamento non legge il buffer più piano, perché una lettura più lenta abbassa anche l'altezza. Lo strumento legge la materia a velocità naturale, in finestre che si sovrappongono. A camminare piano è il punto da cui lo strumento prende le finestre. Le finestre sono quattro per istante e le loro campane sono sfasate. Con meno di quattro finestre si sente il confine fra una e l'altra.",
    "g.pae.3": "L'intonazione non traspone il materiale. Lo strumento mette dietro al materiale un banco di passa-banda. I filtri sono accordati sui gradi della collezione corrente, fra 110 e 1500 Hz. Il banco tiene gli indici del campo e non le frequenze. Al passo di quinta i filtri si spostano con una costante lunga, e quattro filtri su cinque riscrivono lo stesso valore.",
    "g.pae.4": "Le due maniglie sopra l'onda scelgono il segmento. L'onda è un pettine di linee verticali, e l'altezza di ogni linea è il picco del materiale in quel punto. Due maniglie rovesciate specchiano il segmento e non lo annullano. Le linee in ambra dentro il segmento sono la finestra di lettura corrente, e camminano con la testa. Nel modo RANDOM un tratteggio verticale segna il punto del prossimo salto.",
    "g.pae.5": "La testa di lettura ha cinque modi. AVANTI porta la testa verso la fine del segmento e poi la riporta al capo. INDIETRO porta la testa verso l'inizio. PENDOLO fa rimbalzare la testa fra i due estremi. FERMO tiene la testa nel punto in cui si trova. RANDOM porta la testa in un punto casuale del segmento. La testa legge da lì in avanti per la durata della sosta, e poi salta di nuovo. In tutti i modi le finestre suonano in avanti a velocità naturale: a cambiare verso è la testa e non il materiale.",

    "g.p.segmento":  "Estremi del segmento percorso, in centesimi della durata del materiale.",
    "g.p.lettura":   "Modo in cui la testa percorre il segmento: avanti, indietro, pendolo, fermo, random.",
    "g.p.sosta":     "Durata di lettura di ciascuna area nel modo RANDOM. La scala è esponenziale. Negli altri quattro modi la manopola resta disattivata.",
    "g.p.guadagno": "Livello del materiale all'ingresso della catena. Il guadagno sta prima dell'intonazione e prima del riverbero, così una registrazione presa da lontano arriva ai risonatori con l'energia per eccitarli. L'asta del mixer è un comando distinto e dosa il paesaggio contro le altre due sorgenti. L'onda disegnata si comprime e si espande con il guadagno, e alle punte le linee si fermano al bordo della fascia.",
    "g.p.rallenta":  "Fattore di rallentamento della testa di lettura.",
    "g.p.velo":      "Durata di una finestra di lettura.",
    "g.p.sparpaglio": "Scarto casuale sul punto di partenza di ogni finestra. A zero le finestre partono tutte dallo stesso punto, e la somma diventa un filtro a pettine.",
    "g.p.accordatura": "Miscelazione fra il materiale crudo e il materiale che passa per il banco risonante.",
    "g.p.fuoco":     "Fattore di merito dei filtri del banco. Sotto 8 i filtri non distinguono più un grado dal semitono accanto. Il guadagno del banco cresce con il fuoco, quindi il livello non si sposta.",
    "g.p.pcoda":     "Tempo di riverberazione della rete interna del paesaggio.",
    "g.p.ptono":     "Frequenza di smorzamento nell'anello del riverbero.",
    "g.p.priverbero": "Miscelazione fra il segnale diretto e la coda.",

    /* 6 · deriva */
    "g.der.t": "Deriva",
    "g.der.1": "Il campo armonico è una pentatonica anemitonica, con i gradi 0, 2, 4, 7 e 9. Lo strumento replica la collezione su cinque ottave, per venticinque altezze. Le due classi leggono lo stesso campo e lo stesso baricentro. Cambia solo l'ampiezza della finestra.",
    "g.der.2": "Ogni 2′ 30″ esatti la collezione si sposta di una quinta. Fra una pentatonica e la sua quinta cambia una nota su cinque, quindi quattro gradi su cinque valgono in tutte e due le collezioni. Lo strumento intona su un grado valido ogni tenuta che attraversa il passo. La tenuta non resta fuori collezione mentre suona.",
    "g.der.3": "Il baricentro è il movimento continuo del campo. Le altezze restano ferme, e a scorrere è il punto attorno al quale lo strumento le sceglie. Sei canali a rapporti irrazionali governano il baricentro, quindi il pezzo non ripassa mai esattamente dove è già stato. La corsia in fondo alla sezione mostra quindici minuti di passato. Le colonne in ambra segnano i punti di inversione.",
    "g.der.4": "Il comando MOTO decide che cosa succede alle idee al passo di quinta.",
    "g.der.5": "Con il MOTO di tutte e due le classi su «ancora» il passo di quinta si ferma. La collezione resta dov'è, e solo una mano la sposta. Al centro del circolo delle quinte compare CAMBIA TONALITÀ. Ogni clic sposta la collezione di una quinta in senso orario. Il conto alla rovescia si congela, e riprende dai secondi che restavano appena una delle due classi torna in deriva. Intanto la lettura «prossima» scrive un trattino e il circolo non segna nessuna meta. Il baricentro continua a muoversi, perché il baricentro muove il campo e non l'armonia. Il salto a mano vale subito e non protegge le tenute già in aria: quelle tengono la loro nota fino alla fine.",

    "g.p.ancora": "Le idee restano quelle del mood. Le altezze seguono il campo e la sequenza resta la stessa.",
    "g.p.deriva": "Le idee si rigenerano a ogni passo di quinta.",

    /* 7 · banco */
    "g.banco.t": "Banco",
    "g.banco.1": "Il banco è l'uscita dello studio. Ogni canale ha un normalizzatore, un cursore di livello e una mandata al riverbero comune, in quest'ordine. La sorgente scrive il normalizzatore, che compensa il numero di voci aperte. Il riverbero riceve quindi il segnale dopo la compensazione.",
    "g.banco.2": "L'equalizzatore ha otto bande a frequenza fissa. La corsa di ogni banda è ±8 dB. La curva sopra le aste è la risposta vera dei filtri. Lo strumento chiede la risposta al grafo audio e non interpola la posizione delle aste.",
    "g.banco.3": "La registrazione dal vivo cattura il banco mentre suona. La presa porta dentro i movimenti dei cursori, quindi il file contiene quello che si è sentito. Il file esce in wav 24 bit stereo, alla frequenza del contesto audio. Nella maggior parte dei casi questa frequenza è 48 kHz.",
    "g.banco.4": "La tendina TRACCE decide che cosa cattura la registrazione. «mix» prende l'uscita dopo il limitatore e scrive un file solo. «sorgenti» apre una presa su ciascuno dei tre canali, dopo il cursore di livello e prima della somma, e scrive tre file. «sorgenti + stanza» aggiunge il ritorno del riverbero comune, che non appartiene a nessun canale perché la mandata è di tutti e tre. Senza quella traccia il multitraccia suona più asciutto del mix. «tutto» aggiunge anche il mix come riferimento. I file di una seduta portano lo stesso nome, con la data e il nome della traccia in fondo.",
    "g.banco.5": "La somma delle tracce delle sorgenti e della traccia della stanza dà l'uscita prima del colore d'insieme, dell'equalizzatore e del limitatore. Quei tre stanno sulla somma e non sui canali. Il tetto della presa è di memoria e non di minuti. La presa sta tutta in RAM, e un quarto d'ora di stereo occupa circa 350 MB. Lo strumento divide quindi i minuti per il numero di tracce: quindici minuti per il file unico, cinque minuti con tre tracce, tre minuti e tre quarti con quattro, tre minuti con cinque. Il tetto scritto sotto la tendina è quello che vale, e la registrazione si ferma da sé quando lo raggiunge. Il browser chiede una volta per seduta il permesso di scaricare più file.",

    "g.p.eq":         "Otto bande: shelf a 20 Hz, campane a 50, 100, 500, 1k, 5k e 10k, shelf a 18 kHz.",
    "g.p.mixer":      "Livello dei tre canali e dell'uscita. Sul canale dei tessuti questo valore si somma in decibel al parametro Livello del modello.",
    "g.p.soglia":   "Soglia del limitatore finale. Una soglia bassa fa lavorare di più il limitatore e schiaccia la dinamica. Il rapporto 20:1 e l'attacco di 3 ms sono fissi.",
    "g.p.rilascio": "Tempo con cui il limitatore lascia andare il guadagno dopo un picco. Un tempo corto rende il fondo denso. Un tempo lungo lo lascia respirare.",
    "g.p.tracce":   "Che cosa cattura la registrazione: il mix solo, le tre sorgenti una per file, le sorgenti con il ritorno del riverbero, o tutto insieme.",
    "g.p.limitatore": "Due stadi in cascata sull'uscita. La lettura dà la riduzione di guadagno istantanea.",
    "g.p.picco":      "Picco del segnale d'uscita. La tenuta scende di 20 dB al secondo.",
    "g.p.registra":   "Presa dal vivo dall'uscita del banco. Il file esce in wav 24 bit stereo.",

    /* 8 · mood */
    "g.mood.t": "Mood",
    "g.mood.1": "Lo strumento ha venti configurazioni complete, dieci per classe. Un mood scrive insieme i parametri, i quattro periodi delle linee e il nome del timbro. La configurazione temporale è parte del carattere quanto il suono. La scrittura è immediata e lo strumento non la liscia: un mood è uno scatto e non un gesto.",
    "g.mood.2": "Ogni timbro compare una volta sola per tabella. I dieci mood di una classe attraversano quindi tutti e dieci i suoni.",

    /* 9 · influenze */
    "g.infl.t": "Influenze esterne",
    "g.infl.1": "Due grandezze dell'orologio di sistema cambiano i valori efficaci. La posizione dei cursori non si muove. L'ora del giorno muove calore, spazio e colore d'insieme delle gocce. La stagione muove registro, apertura, chiusura e passo dei tessuti. Il filetto in colonna dà la posizione della mano. La corona attorno al quadrante dà il valore efficace. La differenza fra i due è l'influenza.",
    "g.infl.2": "Le stagioni sono quelle meteorologiche, cioè blocchi di tre mesi interi: inverno da dicembre a febbraio, primavera da marzo a maggio, estate da giugno ad agosto, autunno da settembre a novembre. Il cambio scatta il primo giorno del mese e non all'equinozio o al solstizio. Il 18 settembre lo strumento è quindi già in autunno. Le fasce orarie sono sei: alba 5-8, mattino 8-12, pomeriggio 12-17, tramonto 17-20, sera 20-23, notturna 23-5.",

    /* 10 · tavola */
    "g.tav.t": "Lettura della tavola",
    "g.tav.1": "Ogni classe ha un quadrante con quattro anelli concentrici, uno per linea. I numerali romani fuori dagli anelli danno il numero della linea. Un punto percorre ogni anello e indica la fase udibile. Questa fase non è quella dello scheduler.",
    "g.tav.2": "Una goccia è una tacca radiale che attraversa l'anello, e la lunghezza della tacca è il registro della nota. Una tenuta è un arco, e la lunghezza dell'arco è il tempo che la nota resta in aria. L'arco è tenue dopo la fine della nota e sta a inchiostro pieno mentre la nota suona.",
    "g.tav.3": "L'ambra segna quattro cose e non di più: il suono di adesso, ogni valore numerico, il punto di inversione del baricentro e l'inizio di una sezione. Quando una goccia suona, un filo la unisce al centro del quadrante. Se due gocce di linee diverse cadono a meno di 0,18 s l'una dall'altra, un secondo filo unisce anche le due gocce.",
    "g.tav.4": "La corona attorno al quadrante dà i valori efficaci dei tre comandi dell'Insieme. I filetti nella colonna danno la posizione della mano. Fra i due stanno la deriva, l'ora e la stagione.",
    "g.tav.5": "Nel pannello Deriva il circolo delle quinte ha due anelli. L'anello esterno porta i dodici nomi, l'arco delle cinque note in uso e il tratteggio della nota che entra al prossimo passo. Sull'anello interno due barrette danno le toniche. La barretta in ambra cresce verso l'esterno e dà la tonica di adesso. La barretta in grigio cresce verso l'interno e dà la tonica del passo che verrà. La lettura Prossima dà in cifre il tempo che manca al passo.",

    /* 11 · specifiche */
    "g.spec.t": "Specifiche",
    "g.spec.1": "L'applicazione non fa richieste di rete. La pagina si apre da un file locale e funziona senza connessione. Il browser decodifica i file audio dell'utente, e questi file non lasciano la macchina.",
    "g.spec.motore":   "Web Audio API, nessuna libreria",
    "g.spec.uscita":   "wav 24 bit stereo, 48 kHz",
    "g.spec.buffer":   "1024 campioni (latencyHint playback)",
    "g.spec.rete":     "nessuna richiesta di rete",
    "g.spec.memoria":  "i materiali del paesaggio non restano fra due aperture",
    "g.spec.lingua":   "lo strumento ricorda la lingua scelta; il tema no, e lo chiede al sistema",
  },

  /* -------------------------------------------------------------- francese
     Lo spazio unificatore stretto davanti ai due punti si scrive `${NNBSP}` e
     non a mano: è invisibile in un editor, e la costante lo rende leggibile. */
  fr: {
    "g.titolo":    "Hiroshi · Guide",
    "g.torna":     "Retour à l'instrument",
    "g.foot.code": "Le code sur GitHub",
    "g.occhiello": "Mode d'emploi",
    "g.intro":     `Hiroshi est un générateur d'ambiances sonores. L'instrument produit deux classes d'événements${NNBSP}: impulsions brèves et sons tenus. Les événements tombent sur huit lignes cycliques indépendantes. Un champ harmonique accorde les événements, et le champ se déplace lentement. Une console de sortie somme les sources et porte un égaliseur, un limiteur et un enregistreur. La troisième source lit un matériau enregistré${NNBSP}: elle le ralentit et y ajoute des effets.`,

    "g.col.par":    "Paramètre",
    "g.col.corsa":  "Course",
    "g.col.fun":    "Fonction",
    "g.col.nome":   "Nom",
    "g.col.desc":   "Synthèse",
    "g.col.valore": "Valeur",
    "g.col.periodi": "Périodes",
    "g.corsa.ott":    "0 – 3,2 oct.",
    "g.corsa.ottmov": "0 – 2 oct.",
    "g.spec.krete":  "Réseau",
    "g.spec.kmem":   "Mémoire",

    "g.pan.t": "Chaîne du signal",
    "g.pan.catena": "source → normalisateur → insert → niveau → somme → couleur → égaliseur → limiteur → sortie\nniveau → départ → réverbération → somme",
    "g.pan.1": "L'instrument a trois sources indépendantes. La touche ON sous la voie de la console coupe une source. Chaque source a une voie dans la console. La voie porte un normalisateur, un insert, un curseur de niveau et un départ vers la réverbération commune. La somme des trois voies passe par le filtre de couleur d'ensemble, par l'égaliseur à huit bandes et par le limiteur.",
    "g.pan.2": "La touche ON coupe le son. Le modèle qui produit le son continue de travailler.",

    "g.tempo.t": "Structure temporelle",
    "g.tempo.1": `Les lignes cycliques sont huit, quatre par classe. Chaque ligne a sa propre période${NNBSP}: de 3 à 30 s pour les gouttes, de 7 à 60 s pour les tissus. Chaque ligne garde une phase indépendante. Le générateur remplit un tour à la fois et réserve les événements avec 0,15 s d'avance.`,
    "g.tempo.2": "Les quatre périodes d'une classe sont premières entre elles deux à deux. La combinaison des huit phases se répète après le plus petit commun multiple des périodes. Avec les valeurs de départ, le réalignement arrive après plus de soixante heures.",
    "g.tempo.3": "Chaque ligne a une rangée de commandes. La rangée montre la durée du tour, un interrupteur de silence et une commande de régénération. La commande de régénération remplace les notes de cette ligne. Les autres lignes ne changent pas.",

    "g.gocce.t": "Gouttes",
    "g.gocce.1": "Les gouttes sont des impulsions brèves à enveloppe percussive. Chaque ligne tient une suite de positions dans le champ harmonique. La ligne répète la suite à chaque tour. La suite ne change qu'après un remplacement.",
    "g.gocce.2": `Trois timbres occupent une place que les autres n'ont pas. Bulle déplace la hauteur à l'intérieur de l'événement${NNBSP}: la hauteur monte sur la note, et le champ lit la hauteur d'arrivée. Peau est le seul timbre du grave. Argile est du grain et non une note, et pour cette raison elle reste trois décibels sous les autres.`,
    "g.gocce.forma": "Forme du son",
    "g.gocce.insieme": "Ensemble",
    "g.gocce.man": "Boutons",
    "g.gocce.timbri": "Les dix timbres",

    "g.p.attacco":  "Temps de montée de l'enveloppe.",
    "g.p.coda":     "Temps de descente. Ce temps détermine la longueur du trait radial sur le cadran.",
    "g.p.inarm":    "Écart des partiels par rapport aux multiples entiers de la fondamentale.",
    "g.p.brill":    "Fréquence de coupure du filtre passe-bas. L'échelle est exponentielle.",
    "g.p.corpo":    "Poids de la fondamentale par rapport aux partiels.",
    "g.p.addens":   "Fraction du tour qui contient les événements d'une phrase. Aux valeurs basses, les événements se rassemblent au début du tour. Au maximum, les événements couvrent tout le tour.",
    "g.p.densita":  "Nombre maximal d'événements par tour. L'instrument tire au sort le nombre réel de chaque phrase sous cette limite. Le tirage a lieu à la naissance de la phrase.",
    "g.p.spazio":   "Départ vers la réverbération commune de la voie.",
    "g.p.registro": "Largeur de la fenêtre sur le champ harmonique. Curseur au maximum, la fenêtre couvre un peu plus de trois octaves.",
    "g.p.calore":   "Paramètre unique du timbre. Chaque timbre interprète cette valeur à sa manière. La couronne montre la valeur effective après l'influence de l'heure du jour.",

    "g.tim.vetro":   "Sinusoïde avec deux partiels inharmoniques. La traîne est longue.",
    "g.tim.legno":   "Impulsion filtrée. La résonance est médium et la décroissance est rapide.",
    "g.tim.onda":    "Triangulaire filtrée. L'attaque est douce. Il n'y a aucun partiel inharmonique.",
    "g.tim.soffio":  "Bruit dans une bande étroite. La bande suit la hauteur de la note.",
    "g.tim.corda":   `Dent de scie avec filtre passe-bas. La coupure descend pendant la traîne. Le timbre n'utilise pas une Karplus-Strong${NNBSP}: une boucle sur un nœud de retard ne descend pas sous 128 échantillons. Cette limite fixerait la hauteur maximale à 375 Hz.`,
    "g.tim.metallo": "Six partiels en rapports inharmoniques fixes. Chaque partiel décroît avec son propre temps.",
    "g.tim.canna":   "Carrée filtrée avec formant fixe. L'attaque porte du bruit.",
    "g.tim.bolla":   "Sinusoïde avec un glissando ascendant de 40 ms. Le glissando arrive sur la note. L'attaque porte un tic de bruit. L'inharmonicité règle la profondeur de la montée. À zéro, la montée n'existe pas.",
    "g.tim.pelle":   "Membrane. La hauteur descend sur la note en 35 ms. Un coup de bruit passe-bas de 12 ms se place au-dessus de la hauteur. Le son est presque toute la fondamentale.",
    "g.tim.argilla": "Giclée de bruit de 25 ms dans trois passe-bande à Q élevé. Les filtres sont accordés sur la note et sur deux partiels. La traîne est la résonance des filtres et non une enveloppe.",

    "g.tess.t": "Tissus",
    "g.tess.1": "Les tissus sont des sons tenus. La durée va de quelques secondes à une minute.",
    "g.tess.2": `Les tenues occupent quatre registres${NNBSP}: fond, corps, air et voile. L'instrument replie par octaves la note du champ dans le registre de la tenue. La classe de hauteur reste la même et le registre change. Quatre tenues vivent dans l'air${NNBSP}: Creux, Rosée, Reflet et Serre.`,
    "g.tess.timbri": "Les dix tenues",

    "g.p.apertura":  "Temps de montée de l'enveloppe.",
    "g.p.chiusura":  "Temps de descente.",
    "g.p.movimento": "Amplitude du mouvement interne.",
    "g.p.tbrill":    "Fréquence de coupure du filtre passe-bas.",
    "g.p.tcorpo":    "Poids de la fondamentale par rapport aux bandes supérieures.",
    "g.p.intreccio": "Durée d'une tenue en fraction de la période de sa ligne.",
    "g.p.livello":   "Niveau de la classe par rapport au premier plan, en décibels. C'est un paramètre du modèle, et la tirette de la console est une commande distincte. La dérive déplace le niveau de ±9 dB. Une humeur le réécrit.",
    "g.p.tspazio":   "Départ vers la réverbération commune de la voie.",
    "g.p.tregistro": "Largeur de la fenêtre sur le champ harmonique.",
    "g.p.passo":     `Vitesse du mouvement interne. L'unité dépend de la tenue${NNBSP}: centièmes de demi-ton, hertz de battement ou largeur de bande.`,

    "g.ten.bordone":  "Fondamentale avec quinte et octave. L'accord dérive très lentement.",
    "g.ten.marea":    "Deux bandes de bruit filtré. Les deux bandes échangent leur énergie.",
    "g.ten.attrito":  "Dent de scie dans un filtre passe-bas. La fréquence de coupure oscille.",
    "g.ten.frangia":  "Deux sinusoïdes séparées de quelques hertz. Le battement est leur différence.",
    "g.ten.rugiada":  "Modulation de fréquence en rapport de cloche, 2,76. Deux oscillateurs très lents déplacent l'indice. Les partiels naissent et meurent. La hauteur reste fixe.",
    "g.ten.riflesso": "Une prise directe et une prise retardée de 6–18 ms sont sommées. Le retard glisse lentement. L'interférence creuse dans le spectre un peigne de trous, et le peigne se déplace. Le réseau n'a aucune réinjection.",
    "g.ten.serra":    "Quatre partiels harmoniques. Trois oscillateurs très lents en rapport irrationnel déplacent les amplitudes, et chaque partiel reçoit une combinaison différente. La tenue ne bat pas.",
    "g.ten.cavo":     `Trois formants. Les formants se déplacent entre la position du «${NNBSP}a${NNBSP}» et celle du «${NNBSP}ou${NNBSP}». La hauteur reste fixe et le spectre se déplace.`,
    "g.ten.brina":    "Partiels aigus. Les amplitudes s'allument et s'éteignent indépendamment.",
    "g.ten.soglia":   "Bruit haute fréquence. Seul le niveau varie.",

    "g.ins.t": "Inserts",
    "g.ins.1": "Chaque classe a un insert sur sa voie. L'insert se place entre le normalisateur et le couple niveau/départ. Le menu sous le cadran choisit l'effet. Les trois boutons changent de fonction avec l'effet.",
    "g.ins.2": "La réverbération n'est pas parmi les effets. La commande Espace de la couronne est déjà le départ vers la salle commune.",
    "g.ins.3": "Le changement d'effet en cours de lecture passe par un fondu de 30 ms à la descente et à la remontée.",

    "g.eff.niente":  "Insert vide. Les trois boutons restent désactivés.",
    "g.eff.eco":     "Ligne de retard avec réinjection. Un passe-bas à 2,8 kHz se place dans la boucle. Le mélange entre le direct et les répétitions est à puissance constante.",
    "g.eff.tremolo": "Modulation d'amplitude sur les deux canaux. Le déphasage entre la droite et la gauche est réglable.",
    "g.eff.coro":    "Deux copies retardées de 11 et 17 ms. Les deux copies sont modulées en opposition de phase. La largeur naît de la différence entre les deux côtés.",
    "g.eff.filtro":  "Filtre passe-bas résonant. Un oscillateur lent déplace la coupure. L'effet est en série et n'est pas mélangé.",

    "g.pe.tempo":      "Temps de retard.",
    "g.pe.ritorni":    "Gain de boucle. Le maximum est 0,80. Au-delà de cette valeur, la traîne croît au lieu de descendre.",
    "g.pe.quantita":   "Mélange entre signal direct et effet.",
    "g.pe.velocita":   "Fréquence de l'oscillateur de modulation.",
    "g.pe.profondita": "Amplitude de la modulation.",
    "g.pe.larghezza":  "Déphasage de la modulation entre les deux canaux. À 0° le son pulse au centre. À 180° le son passe d'un côté à l'autre.",
    "g.pe.taglio":     "Fréquence de coupure. L'échelle est exponentielle.",
    "g.pe.risonanza":  "Facteur de qualité du filtre.",
    "g.pe.movimento":  "Excursion de l'oscillateur lent sur la coupure. L'excursion est en octaves autour de la fréquence réglée.",

    "g.pae.t": "Paysage",
    "g.pae.1": `Le paysage lit un matériau enregistré. Le matériau est un fichier chargé ou une prise au microphone. L'instrument ralentit le matériau d'un facteur entre 1 et 10 et ne le transpose pas. Le matériau n'est pas conservé${NNBSP}: il vit tant que la page reste ouverte.`,
    "g.pae.2": "Le ralenti ne lit pas le tampon plus lentement, car une lecture plus lente baisse aussi la hauteur. L'instrument lit la matière à vitesse naturelle, dans des fenêtres qui se recouvrent. Ce qui avance lentement est le point d'où l'instrument prend les fenêtres. Il y a quatre fenêtres à chaque instant, et leurs cloches sont décalées. Avec moins de quatre fenêtres, on entend la limite de l'une à l'autre.",
    "g.pae.3": "L'accord ne transpose pas le matériau. L'instrument place derrière le matériau un banc de passe-bandes. Les filtres sont accordés sur les degrés de la collection courante, entre 110 et 1500 Hz. Le banc tient les indices du champ et non les fréquences. Au pas de quinte, les filtres se déplacent avec une constante longue, et quatre filtres sur cinq réécrivent la même valeur.",
    "g.pae.4": "Les deux poignées au-dessus de l'onde choisissent le segment. L'onde est un peigne de lignes verticales, et la hauteur de chaque ligne est la crête du matériau à cet endroit. Deux poignées inversées reflètent le segment et ne l'annulent pas. Les lignes en ambre à l'intérieur du segment sont la fenêtre de lecture courante, et elles avancent avec la tête. En mode ALÉATOIRE, un pointillé vertical marque le point du prochain saut.",
    "g.pae.5": `La tête de lecture a cinq modes. AVANT porte la tête vers la fin du segment, puis la ramène au début. ARRIÈRE porte la tête vers le début. PENDULE fait rebondir la tête entre les deux bornes. ARRÊT garde la tête où elle se trouve. ALÉATOIRE porte la tête à un point au hasard du segment. La tête lit vers l'avant pendant la durée de la halte, puis saute de nouveau. Dans tous les modes, les fenêtres sonnent vers l'avant à vitesse naturelle${NNBSP}: c'est la tête qui change de sens, pas le matériau.`,

    "g.p.segmento":  "Bornes du segment parcouru, en centièmes de la durée du matériau.",
    "g.p.lettura":   "Façon dont la tête parcourt le segment : avant, arrière, pendule, arrêt, aléatoire.",
    "g.p.sosta":     "Durée de lecture de chaque zone en mode ALÉATOIRE. L'échelle est exponentielle. Dans les quatre autres modes, le bouton reste désactivé.",
    "g.p.guadagno": "Niveau du matériau à l'entrée de la chaîne. Le gain se place avant l'accord et avant la réverbération, pour qu'une prise faite de loin arrive aux résonateurs avec de quoi les exciter. La tirette de la console est une commande distincte et dose le paysage face aux deux autres sources. L'onde dessinée se comprime et se dilate avec le gain, et aux crêtes les lignes s'arrêtent au bord de la bande.",
    "g.p.rallenta":  "Facteur de ralentissement de la tête de lecture.",
    "g.p.velo":      "Durée d'une fenêtre de lecture.",
    "g.p.sparpaglio": "Écart aléatoire sur le point de départ de chaque fenêtre. À zéro, toutes les fenêtres partent du même point, et la somme devient un filtre en peigne.",
    "g.p.accordatura": "Mélange entre le matériau brut et le matériau qui passe par le banc résonant.",
    "g.p.fuoco":     "Facteur de qualité des filtres du banc. Sous 8, les filtres ne distinguent plus un degré du demi-ton voisin. Le gain du banc croît avec le foyer, donc le niveau ne se déplace pas.",
    "g.p.pcoda":     "Temps de réverbération du réseau interne du paysage.",
    "g.p.ptono":     "Fréquence d'amortissement dans la boucle de réverbération.",
    "g.p.priverbero": "Mélange entre le signal direct et la traîne.",

    "g.der.t": "Dérive",
    "g.der.1": "Le champ harmonique est une pentatonique anhémitonique, avec les degrés 0, 2, 4, 7 et 9. L'instrument réplique la collection sur cinq octaves, soit vingt-cinq hauteurs. Les deux classes lisent le même champ et le même barycentre. Seule la largeur de la fenêtre change.",
    "g.der.2": "Toutes les 2′ 30″ exactement, la collection se déplace d'une quinte. Entre une pentatonique et sa quinte, une note sur cinq change, donc quatre degrés sur cinq valent dans les deux collections. L'instrument accorde sur un degré valide chaque tenue qui traverse le pas. La tenue ne reste pas hors collection pendant qu'elle sonne.",
    "g.der.3": "Le barycentre est le mouvement continu du champ. Les hauteurs restent en place, et ce qui glisse est le point autour duquel l'instrument les choisit. Six canaux en rapports irrationnels gouvernent le barycentre, donc la pièce ne repasse jamais exactement où elle est déjà passée. La piste en bas de section montre quinze minutes de passé. Les colonnes en ambre marquent les points d'inversion.",
    "g.der.4": "La commande MARCHE décide de ce qui arrive aux idées au pas de quinte.",
    "g.der.5": `Avec la MARCHE des deux classes sur «${NNBSP}ancre${NNBSP}», le pas de quinte s'arrête. La collection reste où elle est, et seule une main la déplace. Au centre du cycle des quintes apparaît CHANGER DE TONALITÉ. Chaque clic déplace la collection d'une quinte dans le sens horaire. Le compte à rebours se fige, et repart des secondes qui restaient dès qu'une des deux classes revient en dérive. Entre-temps, la lecture «${NNBSP}prochaine${NNBSP}» affiche un tiret et le cycle ne marque aucune cible. Le barycentre continue de bouger, car le barycentre déplace le champ et non l'harmonie. Le saut à la main vaut aussitôt et ne protège pas les tenues déjà en l'air${NNBSP}: celles-là gardent leur note jusqu'au bout.`,

    "g.p.ancora": "Les idées restent celles qu'a fixées l'humeur. Les hauteurs suivent le champ et la suite reste la même.",
    "g.p.deriva": "Les idées se régénèrent à chaque pas de quinte.",

    "g.banco.t": "Console",
    "g.banco.1": "La console est la sortie du studio. Chaque voie a un normalisateur, un curseur de niveau et un départ vers la réverbération commune, dans cet ordre. La source écrit le normalisateur, qui compense le nombre de voix ouvertes. La réverbération reçoit donc le signal après la compensation.",
    "g.banco.2": "L'égaliseur a huit bandes à fréquence fixe. La course de chaque bande est de ±8 dB. La courbe au-dessus des tirettes est la réponse réelle des filtres. L'instrument demande cette réponse au graphe audio et n'interpole pas la position des tirettes.",
    "g.banco.3": "L'enregistrement en direct capte la console pendant qu'elle sonne. La prise contient les mouvements des curseurs, donc le fichier garde ce que l'on a entendu. Le fichier sort en wav 24 bits stéréo, à la fréquence du contexte audio. Dans la plupart des cas, cette fréquence est 48 kHz.",
    "g.banco.4": `Le menu PISTES décide de ce que capte l'enregistrement. «${NNBSP}mix${NNBSP}» prend la sortie après le limiteur et écrit un seul fichier. «${NNBSP}sources${NNBSP}» ouvre une prise sur chacune des trois voies, après le curseur de niveau et avant la somme, et écrit trois fichiers. «${NNBSP}sources + salle${NNBSP}» ajoute le retour de la réverbération commune, qui n'appartient à aucune voie puisque le départ est celui des trois. Sans cette piste, le multipiste sonne plus sec que le mix. «${NNBSP}tout${NNBSP}» ajoute aussi le mix comme référence. Les fichiers d'une séance portent le même nom, avec la date et le nom de la piste à la fin.`,
    "g.banco.5": `La somme des pistes des sources et de la piste de la salle donne la sortie avant la couleur d'ensemble, l'égaliseur et le limiteur. Ces trois-là sont sur la somme et non sur les voies. Le plafond de la prise est celui de la mémoire et non des minutes. La prise tient entièrement en RAM, et un quart d'heure de stéréo occupe environ 350 Mo. L'instrument divise donc les minutes par le nombre de pistes${NNBSP}: quinze minutes pour le fichier unique, cinq minutes avec trois pistes, trois minutes quarante-cinq avec quatre, trois minutes avec cinq. Le plafond écrit sous le menu est celui qui vaut, et l'enregistrement s'arrête de lui-même quand il l'atteint. Le navigateur demande une fois par séance l'autorisation de télécharger plusieurs fichiers.`,

    "g.p.eq":         `Huit bandes${NNBSP}: shelf à 20 Hz, cloches à 50, 100, 500, 1k, 5k et 10k, shelf à 18 kHz.`,
    "g.p.mixer":      "Niveau des trois voies et de la sortie. Sur la voie des tissus, cette valeur s'ajoute en décibels au paramètre Niveau du modèle.",
    "g.p.soglia":   "Seuil du limiteur final. Un seuil bas fait travailler davantage le limiteur et écrase la dynamique. Le rapport 20:1 et l'attaque de 3 ms sont fixes.",
    "g.p.rilascio": "Temps que met le limiteur à relâcher le gain après une crête. Un temps court rend le fond dense. Un temps long le laisse respirer.",
    "g.p.tracce":   `Ce que capte l'enregistrement${NNBSP}: le mix seul, les trois sources une par fichier, les sources avec le retour de la réverbération, ou tout ensemble.`,
    "g.p.limitatore": "Deux étages en cascade sur la sortie. La lecture donne la réduction de gain instantanée.",
    "g.p.picco":      "Crête du signal de sortie. Le maintien descend de 20 dB par seconde.",
    "g.p.registra":   "Prise en direct sur la sortie de la console. Le fichier sort en wav 24 bits stéréo.",

    "g.mood.t": "Humeurs",
    "g.mood.1": `L'instrument a vingt configurations complètes, dix par classe. Une humeur écrit ensemble les paramètres, les quatre périodes des lignes et le nom du timbre. La configuration temporelle fait partie du caractère autant que le son. L'écriture est immédiate et l'instrument ne la lisse pas${NNBSP}: une humeur est un plan de coupe et non un geste.`,
    "g.mood.2": "Chaque timbre apparaît une seule fois par tableau. Les dix humeurs d'une classe traversent donc les dix sons.",

    "g.infl.t": "Influences extérieures",
    "g.infl.1": "Deux grandeurs de l'horloge du système changent les valeurs effectives. La position des curseurs ne bouge pas. L'heure du jour déplace chaleur, espace et couleur d'ensemble des gouttes. La saison déplace registre, émergence, fondu et allure des tissus. Le curseur en colonne donne la position de la main. La couronne autour du cadran donne la valeur effective. L'écart entre les deux est l'influence.",
    "g.infl.2": `Les saisons sont les saisons météorologiques, c'est-à-dire des blocs de trois mois entiers${NNBSP}: hiver de décembre à février, printemps de mars à mai, été de juin à août, automne de septembre à novembre. Le changement tombe le premier jour du mois et non à l'équinoxe ni au solstice. Le 18 septembre, l'instrument est donc déjà en automne. Les tranches horaires sont six${NNBSP}: aube 5-8, matin 8-12, après-midi 12-17, crépuscule 17-20, soir 20-23, nuit 23-5.`,

    "g.tav.t": "Lecture de la planche",
    "g.tav.1": "Chaque classe a un cadran avec quatre anneaux concentriques, un par ligne. Les chiffres romains hors des anneaux donnent le numéro de la ligne. Un point parcourt chaque anneau et indique la phase audible. Cette phase n'est pas celle de l'ordonnanceur.",
    "g.tav.2": "Une goutte est un trait radial qui traverse l'anneau, et la longueur du trait est le registre de la note. Une tenue est un arc, et la longueur de l'arc est le temps que la note reste en l'air. L'arc est ténu après la fin de la note et passe à l'encre pleine pendant qu'elle sonne.",
    "g.tav.3": `L'ambre marque quatre choses et pas davantage${NNBSP}: le son de maintenant, chaque valeur numérique, le point d'inversion du barycentre et le début d'une section. Quand une goutte sonne, un fil la relie au centre du cadran. Si deux gouttes de lignes différentes tombent à moins de 0,18 s l'une de l'autre, un second fil relie aussi les deux gouttes.`,
    "g.tav.4": "La couronne autour du cadran donne les valeurs effectives des trois commandes de l'Ensemble. Les curseurs en colonne donnent la position de la main. Entre les deux se trouvent la dérive, l'heure et la saison.",
    "g.tav.5": "Dans le panneau Dérive, le cycle des quintes a deux anneaux. L'anneau extérieur porte les douze noms, l'arc des cinq notes en usage et le pointillé de la note qui entre au prochain pas. Sur l'anneau intérieur, deux barrettes donnent les toniques. La barrette en ambre croît vers l'extérieur et donne la tonique de maintenant. La barrette en gris croît vers l'intérieur et donne la tonique du pas à venir. La lecture Prochaine donne en chiffres le temps qui reste jusqu'au pas.",

    "g.spec.t": "Spécifications",
    "g.spec.1": "L'application ne fait aucune requête réseau. La page s'ouvre depuis un fichier local et fonctionne hors connexion. Le navigateur décode les fichiers audio de l'utilisateur, et ces fichiers ne quittent pas la machine.",
    "g.spec.motore":   "Web Audio API, aucune bibliothèque",
    "g.spec.uscita":   "wav 24 bits stéréo, 48 kHz",
    "g.spec.buffer":   "1024 échantillons (latencyHint playback)",
    "g.spec.rete":     "aucune requête réseau",
    "g.spec.memoria":  "les matériaux du paysage ne restent pas d'une ouverture à l'autre",
    "g.spec.lingua":   `l'instrument mémorise la langue choisie${NNBSP}; le thème non, il le demande au système`,
  },

  /* --------------------------------------------------------------- inglese */
  en: {
    "g.titolo":    "Hiroshi · Guide",
    "g.torna":     "Back to the instrument",
    "g.foot.code": "The code on GitHub",
    "g.occhiello": "Operating manual",
    "g.intro":     "Hiroshi is a generator of sound environments. The instrument makes two classes of event: short impulses and sustained tones. The events fall on eight independent cyclic lines. A harmonic field tunes the events, and the field moves slowly. An output desk sums the sources and holds an equaliser, a limiter and a recorder. The third source plays recorded material: it slows the material down and adds effects.",

    "g.col.par":    "Parameter",
    "g.col.corsa":  "Range",
    "g.col.fun":    "Function",
    "g.col.nome":   "Name",
    "g.col.desc":   "Synthesis",
    "g.col.valore": "Value",
    "g.col.periodi": "Periods",
    "g.corsa.ott":    "0 – 3.2 oct",
    "g.corsa.ottmov": "0 – 2 oct",
    "g.spec.krete":  "Network",
    "g.spec.kmem":   "Memory",

    "g.pan.t": "Signal chain",
    "g.pan.catena": "source → normaliser → insert → level → sum → colour → equaliser → limiter → output\nlevel → send → reverb → sum",
    "g.pan.1": "The instrument has three independent sources. The ON button under the mixer channel switches a source off. Each source has a channel in the desk. The channel holds a normaliser, an insert, a level fader and a send to the shared reverb. The sum of the three channels passes through the ensemble colour filter, the eight-band equaliser and the limiter.",
    "g.pan.2": "The ON button switches the sound off. The model that makes the sound keeps working.",

    "g.tempo.t": "Time structure",
    "g.tempo.1": "There are eight cyclic lines, four per class. Each line has its own period: 3 to 30 s for drops, 7 to 60 s for weaves. Each line keeps an independent phase. The generator fills one cycle at a time and books the events 0.15 s ahead.",
    "g.tempo.2": "The four periods of a class are pairwise coprime. The combination of the eight phases repeats after the least common multiple of the periods. With the opening values the realignment comes after more than sixty hours.",
    "g.tempo.3": "Each line has a row of controls. The row shows the cycle length, a mute switch and a regenerate control. The regenerate control replaces the notes of that line. The other lines do not change.",

    "g.gocce.t": "Drops",
    "g.gocce.1": "Drops are short impulses with a percussive envelope. Each line holds a sequence of positions in the harmonic field. The line repeats the sequence every cycle. The sequence changes only after a replacement.",
    "g.gocce.2": "Three timbres hold a place the others do not. Bubble moves the pitch inside the event: the pitch rises onto the note, and the field reads the arrival pitch. Skin is the only timbre in the low register. Clay is grain and not note, and for this reason it sits three decibels under the others.",
    "g.gocce.forma": "Shape of the sound",
    "g.gocce.insieme": "Together",
    "g.gocce.man": "Knobs",
    "g.gocce.timbri": "The ten timbres",

    "g.p.attacco":  "Envelope rise time.",
    "g.p.coda":     "Envelope fall time. This time sets the length of the radial tick on the dial.",
    "g.p.inarm":    "Departure of the partials from integer multiples of the fundamental.",
    "g.p.brill":    "Cutoff frequency of the low-pass filter. The scale is exponential.",
    "g.p.corpo":    "Weight of the fundamental relative to the partials.",
    "g.p.addens":   "Fraction of the cycle that holds the events of a phrase. At low values the events gather at the start of the cycle. At full travel the events cover the whole cycle.",
    "g.p.densita":  "Maximum number of events per cycle. The instrument draws the actual figure of each phrase under this limit. The draw occurs when the phrase is made.",
    "g.p.spazio":   "Send to the channel's shared reverb.",
    "g.p.registro": "Width of the window onto the harmonic field. At full travel the window covers a little over three octaves.",
    "g.p.calore":   "The single parameter of the timbre. Each timbre reads this value its own way. The crown shows the effective value after the influence of the hour of day.",

    "g.tim.vetro":   "Sine with two inharmonic partials. The tail is long.",
    "g.tim.legno":   "Filtered impulse. The resonance is mid and the decay is fast.",
    "g.tim.onda":    "Filtered triangle. The attack is soft. There are no inharmonic partials.",
    "g.tim.soffio":  "Noise in a narrow band. The band follows the pitch of the note.",
    "g.tim.corda":   "Sawtooth with a low-pass filter. The cutoff falls through the tail. The timbre does not use a Karplus-Strong: a loop on a delay node cannot go below 128 samples. That limit would cap the pitch at 375 Hz.",
    "g.tim.metallo": "Six partials at fixed inharmonic ratios. Each partial decays with its own time.",
    "g.tim.canna":   "Filtered square with a fixed formant. The attack holds noise.",
    "g.tim.bolla":   "Sine with a 40 ms rising glide. The glide lands on the note. The attack holds a noise tick. Inharmonicity sets how deep the rise is. At zero there is no rise.",
    "g.tim.pelle":   "Membrane. The pitch falls onto the note in 35 ms. A 12 ms low-passed noise hit sits above the pitch. The sound is almost all fundamental.",
    "g.tim.argilla": "A 25 ms noise burst into three high-Q band-pass filters. The filters are tuned to the note and to two partials. The tail is the ringing of the filters and not an envelope.",

    "g.tess.t": "Weaves",
    "g.tess.1": "Weaves are sustained tones. The length goes from a few seconds to a minute.",
    "g.tess.2": "The sustains live in four registers: bottom, body, air and veil. The instrument folds the note of the field by octaves into the register of the sustain. The pitch class stays the same and the register changes. Four sustains live in the air: Hollow, Dew, Reflection and Greenhouse.",
    "g.tess.timbri": "The ten sustains",

    "g.p.apertura":  "Envelope rise time.",
    "g.p.chiusura":  "Envelope fall time.",
    "g.p.movimento": "Depth of the internal motion.",
    "g.p.tbrill":    "Cutoff frequency of the low-pass filter.",
    "g.p.tcorpo":    "Weight of the fundamental relative to the upper bands.",
    "g.p.intreccio": "Length of a sustain as a fraction of the period of its line.",
    "g.p.livello":   "Level of the class relative to the foreground, in decibels. This is a model parameter, and the mixer fader is a separate control. The drift moves the level by ±9 dB. A mood rewrites it.",
    "g.p.tspazio":   "Send to the channel's shared reverb.",
    "g.p.tregistro": "Width of the window onto the harmonic field.",
    "g.p.passo":     "Rate of the internal motion. The unit depends on the sustain: cents, beat frequency in hertz or bandwidth.",

    "g.ten.bordone":  "Fundamental with fifth and octave. The tuning drifts very slowly.",
    "g.ten.marea":    "Two bands of filtered noise. The two bands trade energy.",
    "g.ten.attrito":  "Sawtooth inside a low-pass filter. The cutoff frequency oscillates.",
    "g.ten.frangia":  "Two sines a few hertz apart. The beat is their difference.",
    "g.ten.rugiada":  "Frequency modulation at a bell ratio, 2.76. Two very slow oscillators move the index. The partials are born and die. The pitch stays put.",
    "g.ten.riflesso": "A direct tap and a tap delayed by 6–18 ms are summed. The delay slides slowly. The interference carves a comb of notches in the spectrum, and the comb walks. The network has no feedback.",
    "g.ten.serra":    "Four harmonic partials. Three very slow oscillators in irrational ratio move the amplitudes, and each partial gets a different combination. The sustain does not beat.",
    "g.ten.cavo":     "Three formants. The formants move between the position of an «a» and that of a «u». The pitch stays put and the spectrum moves.",
    "g.ten.brina":    "High partials. The amplitudes switch on and off independently.",
    "g.ten.soglia":   "High-frequency noise. Only the level varies.",

    "g.ins.t": "Inserts",
    "g.ins.1": "Each class has an insert on its own channel. The insert sits between the normaliser and the level/send pair. The menu under the dial selects the effect. The three knobs change function with the effect.",
    "g.ins.2": "Reverb is not among the effects. The Space control on the crown is already the send to the shared room.",
    "g.ins.3": "Changing effect while playing goes through a 30 ms fade down and back up.",

    "g.eff.niente":  "Empty insert. The three knobs stay disabled.",
    "g.eff.eco":     "Delay line with feedback. A low-pass filter at 2.8 kHz sits in the loop. The mix between dry and repeats is constant-power.",
    "g.eff.tremolo": "Amplitude modulation on both channels. The phase offset between right and left is adjustable.",
    "g.eff.coro":    "Two copies delayed by 11 and 17 ms. The two copies are modulated in antiphase. The width comes from the difference between the two sides.",
    "g.eff.filtro":  "Resonant low-pass filter. A slow oscillator moves the cutoff. The effect sits in series and is not mixed.",

    "g.pe.tempo":      "Delay time.",
    "g.pe.ritorni":    "Loop gain. The maximum is 0.80. Above this value the tail grows instead of falling.",
    "g.pe.quantita":   "Mix between direct signal and effect.",
    "g.pe.velocita":   "Frequency of the modulation oscillator.",
    "g.pe.profondita": "Depth of the modulation.",
    "g.pe.larghezza":  "Phase offset of the modulation between the two channels. At 0° the sound pulses in the centre. At 180° the sound moves from side to side.",
    "g.pe.taglio":     "Cutoff frequency. The scale is exponential.",
    "g.pe.risonanza":  "Filter Q.",
    "g.pe.movimento":  "Excursion of the slow oscillator on the cutoff. The excursion is in octaves around the set frequency.",

    "g.pae.t": "Landscape",
    "g.pae.1": "The landscape plays recorded material. The material is a loaded file or a microphone take. The instrument slows the material by a factor between 1 and 10 and does not transpose it. The material is not kept: it lives as long as the page stays open.",
    "g.pae.2": "The slowdown does not read the buffer more slowly, because a slower read also lowers the pitch. The instrument reads the material at natural speed, in windows that overlap. What walks slowly is the point the instrument takes the windows from. There are four windows at each instant, and their bells are offset. With fewer than four windows the edge from one to the next becomes audible.",
    "g.pae.3": "Tuning does not transpose the material. The instrument puts a bank of band-pass filters behind the material. The filters are tuned to the degrees of the current collection, between 110 and 1500 Hz. The bank holds the indices of the field and not the frequencies. At a fifth step the filters move with a long time constant, and four filters out of five rewrite the same value.",
    "g.pae.4": "The two handles above the waveform select the segment. The waveform is a comb of vertical lines, and the height of each line is the peak of the material at that point. Two reversed handles mirror the segment and do not collapse it. The amber lines inside the segment are the current read window, and they travel with the head. In RANDOM mode a vertical dashed line marks the point of the next jump.",
    "g.pae.5": "The read head has five modes. FORWARD takes the head towards the end of the segment and then back to the start. REVERSE takes the head towards the start. PENDULUM bounces the head between the two bounds. HOLD keeps the head where it is. RANDOM takes the head to a random point in the segment. The head reads forwards from there for the dwell time, and then jumps again. In every mode the windows play forwards at natural speed: the head changes direction and the material does not.",

    "g.p.segmento":  "Bounds of the segment traversed, in hundredths of the material's length.",
    "g.p.lettura":   "How the head travels through the segment: forward, reverse, pendulum, hold, random.",
    "g.p.sosta":     "Reading time of each area in RANDOM mode. The scale is exponential. In the other four modes the knob stays disabled.",
    "g.p.guadagno": "Level of the material at the head of the chain. The gain sits before the tuning and before the reverb, so a take made from far off reaches the resonators with the energy to excite them. The mixer fader is a separate control and balances the landscape against the other two sources. The drawn waveform compresses and expands with the gain, and at the peaks the lines stop at the edge of the strip.",
    "g.p.rallenta":  "Slowdown factor of the read head.",
    "g.p.velo":      "Length of one read window.",
    "g.p.sparpaglio": "Random offset on the starting point of each window. At zero every window starts from the same point, and the sum becomes a comb filter.",
    "g.p.accordatura": "Mix between the raw material and the material that passes through the resonant bank.",
    "g.p.fuoco":     "Q of the filters of the bank. Below 8 the filters no longer tell a degree from the neighbouring semitone. The gain of the bank rises with the focus, so the level does not move.",
    "g.p.pcoda":     "Reverberation time of the landscape's internal network.",
    "g.p.ptono":     "Damping frequency inside the reverb loop.",
    "g.p.priverbero": "Mix between the direct signal and the tail.",

    "g.der.t": "Drift",
    "g.der.1": "The harmonic field is an anhemitonic pentatonic, with degrees 0, 2, 4, 7 and 9. The instrument replicates the collection over five octaves, for twenty-five pitches. Both classes read the same field and the same centroid. Only the width of the window changes.",
    "g.der.2": "Every 2′ 30″ exactly the collection moves by a fifth. Between a pentatonic and its fifth one note in five changes, so four degrees out of five hold in both collections. The instrument tunes every sustain that crosses the step to a degree that holds. The sustain does not sit outside the collection while it sounds.",
    "g.der.3": "The centroid is the continuous motion of the field. The pitches stay put, and what glides is the point the instrument draws them around. Six channels at irrational ratios govern the centroid, so the piece never passes exactly where it has already been. The lane at the foot of the section shows fifteen minutes of the past. The amber columns mark the turning points.",
    "g.der.4": "The MOTION control decides what happens to the ideas at a fifth step.",
    "g.der.5": "With the MOTION of both classes on “anchor” the fifth step stops. The collection stays where it is, and only a hand moves it. CHANGE KEY appears at the centre of the circle of fifths. Each click moves the collection one fifth clockwise. The countdown freezes, and resumes from the seconds that were left as soon as either class goes back to drift. Meanwhile the “next” reading shows a dash and the circle marks no target. The centroid keeps moving, because the centroid moves the field and not the harmony. The manual jump takes effect at once and does not protect the sustains already in the air: those keep their note to the end.",

    "g.p.ancora": "The ideas stay as the mood set them. The pitches follow the field and the sequence stays the same.",
    "g.p.deriva": "The ideas are regenerated at every fifth step.",

    "g.banco.t": "Desk",
    "g.banco.1": "The desk is the output of the studio. Each channel has a normaliser, a level fader and a send to the shared reverb, in that order. The source writes the normaliser, which compensates for the number of open voices. The reverb therefore receives the signal after the compensation.",
    "g.banco.2": "The equaliser has eight fixed-frequency bands. The range of each band is ±8 dB. The curve above the faders is the real response of the filters. The instrument asks the audio graph for the response and does not interpolate the fader positions.",
    "g.banco.3": "Live recording captures the desk as it sounds. The take holds the fader moves, so the file contains what you heard. The file comes out as 24-bit stereo wav, at the sample rate of the audio context. In most cases this rate is 48 kHz.",
    "g.banco.4": "The TRACKS menu decides what the recording captures. “mix” takes the output after the limiter and writes one file. “sources” opens a tap on each of the three channels, after the level fader and before the sum, and writes three files. “sources + room” adds the return of the shared reverb, which belongs to no channel because the send is common to all three. Without that track the multitrack sounds drier than the mix. “everything” adds the mix as a reference as well. The files of one session carry the same name, with the date and the track name at the end.",
    "g.banco.5": "The sum of the source tracks and the room track gives the output before the ensemble colour, the equaliser and the limiter. Those three sit on the sum and not on the channels. The cap of the take is one of memory and not of minutes. The take is held entirely in RAM, and a quarter of an hour of stereo takes about 350 MB. The instrument therefore divides the minutes by the number of tracks: fifteen minutes for the single file, five minutes with three tracks, three minutes and three quarters with four, three minutes with five. The cap written under the menu is the one that applies, and the recording stops by itself when it reaches the cap. The browser asks once per session for permission to download several files.",

    "g.p.eq":         "Eight bands: shelf at 20 Hz, bells at 50, 100, 500, 1k, 5k and 10k, shelf at 18 kHz.",
    "g.p.mixer":      "Level of the three channels and of the output. On the weaves channel this value adds in decibels to the Level parameter of the model.",
    "g.p.soglia":   "Threshold of the final limiter. A low threshold makes the limiter work more and flattens the dynamics. The 20:1 ratio and the 3 ms attack are fixed.",
    "g.p.rilascio": "Time the limiter takes to let the gain go after a peak. A short time makes the bed dense. A long time lets the bed breathe.",
    "g.p.tracce":   "What the recording captures: the mix alone, the three sources one per file, the sources with the reverb return, or all of it together.",
    "g.p.limitatore": "Two cascaded stages on the output. The readout gives the instantaneous gain reduction.",
    "g.p.picco":      "Peak of the output signal. The hold falls by 20 dB per second.",
    "g.p.registra":   "Live capture from the desk output. The file comes out as 24-bit stereo wav.",

    "g.mood.t": "Moods",
    "g.mood.1": "The instrument has twenty complete configurations, ten per class. A mood writes the parameters, the four line periods and the timbre name together. The time configuration is as much part of the character as the sound. The write is immediate and the instrument does not smooth it: a mood is a cut and not a gesture.",
    "g.mood.2": "Each timbre appears once per table. The ten moods of a class therefore go through all ten sounds.",

    "g.infl.t": "External influences",
    "g.infl.1": "Two quantities from the system clock change the effective values. The position of the faders does not move. The hour of day moves warmth, space and ensemble colour of the drops. The season moves register, surfacing, fading and pace of the weaves. The fader in the column gives the position of the hand. The crown around the dial gives the effective value. The difference between the two is the influence.",
    "g.infl.2": "The seasons are the meteorological ones, that is whole three-month blocks: winter from December to February, spring from March to May, summer from June to August, autumn from September to November. The change falls on the first day of the month and not on the equinox or the solstice. On 18 September the instrument is therefore already in autumn. There are six hour bands: dawn 5-8, morning 8-12, afternoon 12-17, sunset 17-20, evening 20-23, night 23-5.",

    "g.tav.t": "Reading the board",
    "g.tav.1": "Each class has a dial with four concentric rings, one per line. The Roman numerals outside the rings give the number of the line. A dot travels each ring and shows the audible phase. This phase is not the phase of the scheduler.",
    "g.tav.2": "A drop is a radial tick that crosses the ring, and the length of the tick is the register of the note. A sustain is an arc, and the length of the arc is the time the note stays up. The arc is faint after the end of the note and is at full ink while the note sounds.",
    "g.tav.3": "Amber marks four things and no more: the sound of now, every numeric value, the turning point of the centroid and the start of a section. When a drop sounds, a thread joins it to the centre of the dial. If two drops on different lines fall less than 0.18 s apart, a second thread joins the two drops as well.",
    "g.tav.4": "The crown around the dial gives the effective values of the three Together controls. The faders in the column give the position of the hand. Between the two sit the drift, the hour and the season.",
    "g.tav.5": "In the Drift panel the circle of fifths has two rings. The outer ring carries the twelve names, the arc of the five notes in use and the dash of the note that comes in at the next step. On the inner ring two bars give the tonics. The amber bar grows outwards and gives the tonic of now. The grey bar grows inwards and gives the tonic of the step to come. The Next reading gives in figures the time left to the step.",

    "g.spec.t": "Specifications",
    "g.spec.1": "The application makes no network requests. The page opens from a local file and works offline. The browser decodes the audio files of the user, and these files do not leave the machine.",
    "g.spec.motore":   "Web Audio API, no libraries",
    "g.spec.uscita":   "24-bit stereo wav, 48 kHz",
    "g.spec.buffer":   "1024 samples (latencyHint playback)",
    "g.spec.rete":     "no network requests",
    "g.spec.memoria":  "landscape material does not stay between two openings",
    "g.spec.lingua":   "the instrument remembers the chosen language; the theme it does not, and it asks the system",
  },

  /* ------------------------------------------------------------- giapponese */
  ja: {
    "g.titolo":    "Hiroshi · 手引き",
    "g.torna":     "楽器に戻る",
    "g.foot.code": "GitHubのコード",
    "g.occhiello": "取扱説明",
    "g.intro":     "Hiroshiは音の環境をつくる生成器です。楽器は二種類の音をつくります。短い打点と持続音です。音は位相の独立した八本の循環線の上に生まれます。音高の場が音を合わせ、その場はゆっくり移動します。出力卓が音源をまとめ、等化器・制限器・録音を備えます。第三の音源は録音した素材を鳴らします。素材を減速し、効果を加えます。",

    "g.col.par":    "操作子",
    "g.col.corsa":  "範囲",
    "g.col.fun":    "機能",
    "g.col.nome":   "名称",
    "g.col.desc":   "合成方式",
    "g.col.valore": "値",
    "g.col.periodi": "周期",
    "g.corsa.ott":    "0 – 3.2オクターブ",
    "g.corsa.ottmov": "0 – 2オクターブ",
    "g.spec.krete":  "通信",
    "g.spec.kmem":   "記憶",

    "g.pan.t": "信号経路",
    "g.pan.catena": "音源 → 正規化器 → 挿入効果 → 音量 → 合計 → 色 → 等化器 → 制限器 → 出力\n音量 → 送り → 残響 → 合計",
    "g.pan.1": "楽器は独立した三つの音源を持ちます。卓の系統の下にあるONが音源を切ります。各音源は卓に一系統ずつ持ちます。系統は正規化器、挿入効果、音量、共通残響への送りを持ちます。三系統の合計は、全体の色の濾波器、八帯域の等化器、制限器を通ります。",
    "g.pan.2": "ONは音を切ります。その音を生む模型は働き続けます。",

    "g.tempo.t": "時間の構造",
    "g.tempo.1": "循環する線は八本、各種類に四本です。線ごとに周期があります。しずくは3〜30秒、織りは7〜60秒です。線の位相は互いに独立です。生成器は一周ずつ埋め、0.15秒先まで予約します。",
    "g.tempo.2": "同じ種類の四つの周期は二つずつ互いに素です。八つの位相の組み合わせは、周期の最小公倍数を経て繰り返します。初期値では一巡までに六十時間以上かかります。",
    "g.tempo.3": "線ごとに操作子の行があります。行は一周の長さ、消音の切り替え、作り直しを示します。作り直しはその線の音を差し替えます。ほかの線は変わりません。",

    "g.gocce.t": "しずく",
    "g.gocce.1": "しずくは打楽器的な包絡を持つ短い打点です。各線は音高の場における位置の並びを保ちます。線はその並びを毎周繰り返します。並びは差し替えのあとだけ変わります。",
    "g.gocce.2": "三つの音色はほかにない場所を占めます。泡は音の中で音高が動きます。音高は音まで上がり、場は着いた先の高さを読みます。皮は低音域の唯一の音色です。土は音ではなく粒で、そのため他より三デシベル低く鳴ります。",
    "g.gocce.forma": "音のかたち",
    "g.gocce.insieme": "全体",
    "g.gocce.man": "つまみ",
    "g.gocce.timbri": "十の音色",

    "g.p.attacco":  "包絡の立ち上がり時間。",
    "g.p.coda":     "包絡の減衰時間。この時間が円盤上の放射状の目盛りの長さを決めます。",
    "g.p.inarm":    "部分音を基音の整数倍からずらす量。",
    "g.p.brill":    "低域通過濾波器の遮断周波数。目盛は指数です。",
    "g.p.corpo":    "部分音に対する基音の重み。",
    "g.p.addens":   "フレーズの音が収まる一周内の割合。低い値では音が周の頭に集まります。最大では音が一周に広がります。",
    "g.p.densita":  "一周あたりの音数の上限。楽器は各フレーズの実数をこの上限内で抽選します。抽選はフレーズが生まれる時に行われます。",
    "g.p.spazio":   "その系統から共通残響への送り。",
    "g.p.registro": "音高の場に開く窓の幅。最大で三オクターブ強を覆います。",
    "g.p.calore":   "音色ごとの唯一の変数。音色はこの値を独自に解釈します。円環は時刻の影響を受けたあとの実効値を示します。",

    "g.tim.vetro":   "正弦波に二つの非調和部分音。余韻は長いです。",
    "g.tim.legno":   "濾波した打点。共振は中域で、減衰は速いです。",
    "g.tim.onda":    "濾波した三角波。立ち上がりは柔らかいです。非調和部分音はありません。",
    "g.tim.soffio":  "狭い帯域の雑音。帯域は音の高さに従います。",
    "g.tim.corda":   "低域通過濾波器を通した鋸歯状波。遮断周波数は余韻の途中で下がります。この音色はカープラス・ストロングを使いません。遅延節点の帰還は128標本を下回れず、その限界が最高音を375 Hzに固定するからです。",
    "g.tim.metallo": "固定した非調和比の六つの部分音。部分音ごとに減衰の時間が違います。",
    "g.tim.canna":   "固定共振域を持つ濾波矩形波。立ち上がりに雑音が入ります。",
    "g.tim.bolla":   "40 msで上がる正弦波の滑り。滑りは音に着きます。立ち上がりに雑音の点が入ります。上がり幅は非調和が決めます。零では上がりがありません。",
    "g.tim.pelle":   "膜。音高は35 msで音まで下がります。その上に12 msの低域雑音の打撃が重なります。音はほとんどが基音です。",
    "g.tim.argilla": "25 msの雑音を、Qの高い三つの帯域通過濾波器に通します。濾波器は音と二つの倍音に合わせます。余韻は包絡ではなく濾波器の共振です。",

    "g.tess.t": "織り",
    "g.tess.1": "織りは持続音です。長さは数秒から一分までです。",
    "g.tess.2": "持続音は四つの音域に分かれます。底、胴、空気、薄衣です。楽器は場が選んだ音を、その持続音の音域までオクターブで折り返します。音名は変わらず、音域が変わります。空気には四つが住みます。空洞・露・映り・温室です。",
    "g.tess.timbri": "十の持続音",

    "g.p.apertura":  "包絡の立ち上がり時間。",
    "g.p.chiusura":  "包絡の減衰時間。",
    "g.p.movimento": "内部の動きの幅。",
    "g.p.tbrill":    "低域通過濾波器の遮断周波数。",
    "g.p.tcorpo":    "上の帯域に対する基音の重み。",
    "g.p.intreccio": "一つの持続音の長さ。その線の周期に対する割合で決まります。",
    "g.p.livello":   "前景に対するこの種類の音量、単位はデシベル。これは模型側の変数で、卓の推子は別の操作子です。漂流が音量を±9 dB動かします。気分はこれを書き換えます。",
    "g.p.tspazio":   "その系統から共通残響への送り。",
    "g.p.tregistro": "音高の場に開く窓の幅。",
    "g.p.passo":     "内部の動きの速さ。単位は持続音によって変わります。セント、うなりのヘルツ、帯域幅です。",

    "g.ten.bordone":  "基音に五度と八度。音程はきわめてゆっくり漂います。",
    "g.ten.marea":    "濾波雑音の二帯域。二つの帯域はエネルギーを受け渡します。",
    "g.ten.attrito":  "低域通過濾波器の中の鋸歯状波。遮断周波数は揺れます。",
    "g.ten.frangia":  "数ヘルツ離れた二つの正弦波。うなりはその差です。",
    "g.ten.rugiada":  "鐘の比2.76による周波数変調。二つの極低速発振器が変調指数を動かします。倍音は生まれては消えます。音高は動きません。",
    "g.ten.riflesso": "直接音と6〜18 ms遅らせた音を足します。遅延はゆっくり滑ります。干渉がスペクトルに櫛形の谷を刻み、その谷が移動します。この回路に帰還はありません。",
    "g.ten.serra":    "四つの倍音。無理数比の三つの極低速発振器が音量を動かし、倍音ごとに組み合わせが違います。この持続音はうなりません。",
    "g.ten.cavo":     "三つの共振域。共振域は「あ」の位置と「う」の位置のあいだを移動します。音高は動かず、スペクトルが動きます。",
    "g.ten.brina":    "高い部分音。音量はそれぞれ独立に点いたり消えたりします。",
    "g.ten.soglia":   "高域の雑音。変わるのは音量だけです。",

    "g.ins.t": "挿入効果",
    "g.ins.1": "各種類は自分の系統に挿入効果を一つ持ちます。挿入効果は正規化器と音量・送りの組のあいだにあります。円盤の下の一覧が効果を選びます。三つのつまみは効果に応じて役割が変わります。",
    "g.ins.2": "残響は効果の一覧にありません。円環の「空間」が、すでに共通の残響への送りです。",
    "g.ins.3": "再生中に効果を切り替えると、30ミリ秒で下げ、差し替え、30ミリ秒で戻します。",

    "g.eff.niente":  "効果なし。三つのつまみは無効のままです。",
    "g.eff.eco":     "帰還のある遅延線。帰還路に2.8 kHzの低域通過濾波器があります。原音と反復は定電力で混ざります。",
    "g.eff.tremolo": "左右両チャンネルの振幅変調。左右の位相差を調整できます。",
    "g.eff.coro":    "11 msと17 ms遅らせた二つの複製。二つの複製は逆位相で変調されます。広がりは両側の差から生まれます。",
    "g.eff.filtro":  "共振型の低域通過濾波器。低速の発振器が遮断周波数を動かします。効果は直列で、混ぜません。",

    "g.pe.tempo":      "遅延時間。",
    "g.pe.ritorni":    "帰還量。最大は0.80です。この値を超えると余韻は減らずに増えます。",
    "g.pe.quantita":   "原音と効果音の混合比。",
    "g.pe.velocita":   "変調発振器の周波数。",
    "g.pe.profondita": "変調の深さ。",
    "g.pe.larghezza":  "左右チャンネル間の変調の位相差。0°では中央で脈打ちます。180°では左右に移動します。",
    "g.pe.taglio":     "遮断周波数。目盛は指数です。",
    "g.pe.risonanza":  "濾波器のQ値。",
    "g.pe.movimento":  "遮断周波数に加わる低速発振の振れ幅。振れ幅は設定周波数を中心としたオクターブ数です。",

    "g.pae.t": "風景",
    "g.pae.1": "風景は録音した素材を鳴らします。素材は読み込んだファイル、またはマイクからの収録です。楽器は素材を1〜10倍で減速し、移調はしません。素材は保存されません。頁を開いているあいだだけ存在します。",
    "g.pae.2": "減速は緩衝記憶をゆっくり読むのではありません。ゆっくり読むと音高も下がるからです。楽器は素材を自然な速さのまま、重なり合う窓で読みます。ゆっくり進むのは、楽器が窓を取り出す位置です。窓は各瞬間に四枚あり、釣鐘はずれています。窓が四枚より少ないと、窓の継ぎ目が聞こえます。",
    "g.pae.3": "調律は素材を移調しません。楽器は素材の背後に帯域通過濾波器の列を置きます。濾波器は現在の音組の各音に合わせ、範囲は110〜1500 Hzです。列は周波数ではなく場の指標を保持します。五度が進むと濾波器は長い時定数で移動し、五つのうち四つは同じ値を書き直します。",
    "g.pae.4": "波形の上の二つの取っ手が区間を決めます。波形は縦線の櫛で、線の高さはその地点の素材の山です。取っ手の前後を入れ替えると、区間は消えずに鏡像になります。区間の中の琥珀色の線が、いま読んでいる窓です。窓は読み取り点とともに進みます。無作為では縦の破線が次の着地点を示します。",
    "g.pae.5": "読み取りヘッドには五つの読み方があります。順はヘッドを区間の終わりへ運び、始めに戻します。逆はヘッドを始めへ運びます。往復はヘッドを両端のあいだで跳ね返します。停止はヘッドをいまの位置に留めます。無作為はヘッドを区間内の無作為な点へ運びます。ヘッドはそこから滞留時間のあいだ前へ読み、また跳びます。どの読み方でも窓は自然な速度で前向きに鳴ります。向きを変えるのはヘッドで、素材ではありません。",

    "g.p.segmento":  "読み取る区間の両端。素材の長さに対する百分率。",
    "g.p.lettura":   "区間の中でのヘッドの進み方。順、逆、往復、停止、無作為。",
    "g.p.sosta":     "無作為の読み方で各区域を読む時間。目盛は指数です。ほかの四つの読み方では、このつまみは無効のままです。",
    "g.p.guadagno": "鎖の入口における素材の音量。利得は調律より前、残響より前にあります。そのため遠くから録った素材も、共鳴器を励ますだけの力を持って届きます。卓の推子は別の操作子で、風景を他の二つの音源と釣り合わせます。描かれた波形は利得に合わせて縮み、また広がります。山では線が帯の縁で止まります。",
    "g.p.rallenta":  "読み取り位置の減速率。",
    "g.p.velo":      "窓一枚の長さ。",
    "g.p.sparpaglio": "各窓の開始位置に加える無作為のずれ。零では全ての窓が同じ点から始まり、合計は櫛形濾波器になります。",
    "g.p.accordatura": "素のままの素材と、共振列を通した素材の混合比。",
    "g.p.fuoco":     "列の濾波器のQ値。8を下回ると、濾波器は隣の半音と区別がつきません。列の利得は絞りとともに上がるので、音量は動きません。",
    "g.p.pcoda":     "風景の内部残響の残響時間。",
    "g.p.ptono":     "残響の帰還路における減衰周波数。",
    "g.p.priverbero": "原音と余韻の混合比。",

    "g.der.t": "漂流",
    "g.der.1": "音高の場は半音を含まない五音音階で、度数は0, 2, 4, 7, 9です。楽器はこの音組を五オクターブに複製し、二十五の音高にします。二つの種類は同じ場と同じ重心を読みます。違うのは窓の幅だけです。",
    "g.der.2": "正確に2′ 30″ごとに音組が五度動きます。ある五音音階とその五度上では五音のうち一音が変わるので、四つの度数は両方の音組で有効です。歩みをまたぐ持続音は、有効な度数に合わせて鳴らします。その持続音は鳴っている最中に音組から外れません。",
    "g.der.3": "重心は場の連続的な動きです。音高そのものは動かず、滑るのは楽器が音を選ぶ中心の位置です。無理数比の六系統が重心を支配するので、曲は同じ場所を正確に二度通りません。節の下端の帯は過去十五分を示します。琥珀色の列が折り返しの点です。",
    "g.der.4": "「動き方」の操作子は、五度が進むときに楽想をどう扱うかを決めます。",
    "g.der.5": "両方の種類の「動き方」が錨のとき、五度の歩みは止まります。音組はその場に留まり、動かすのは手だけです。五度圏の中心に「調を変える」が現れます。一度押すごとに音組は時計回りに五度動きます。残り時間は凍り、どちらかの種類が漂流に戻ると、残っていた秒数から再開します。その間、「次」の表示は横棒になり、五度圏は行き先を示しません。重心は動き続けます。重心が動かすのは場であって、和声ではないからです。手による跳躍はその場で効き、すでに鳴っている持続音を守りません。その持続音は最後まで自分の音を保ちます。",

    "g.p.ancora": "楽想は気分が定めたまま残ります。音高は場に従い、並びは変わりません。",
    "g.p.deriva": "五度が進むたびに楽想を作り直します。",

    "g.banco.t": "卓",
    "g.banco.1": "卓は工房の出口です。各系統は正規化器、音量、共通残響への送りをこの順に持ちます。正規化器は音源が書き込み、開いている声の数を補正します。残響は補正のあとの信号を受け取ります。",
    "g.banco.2": "等化器は固定周波数の八帯域です。各帯域の可動範囲は±8 dBです。推子の上の曲線は濾波器の実際の応答です。楽器はその応答を音声グラフに問い合わせ、推子の位置を補間しません。",
    "g.banco.3": "実時間の録音は、鳴っている卓をそのまま捉えます。操作子の動きも入るので、ファイルには聞こえたものが残ります。ファイルは24ビット・ステレオのwavで、周波数は音声文脈のものです。多くの場合この周波数は48 kHzです。",
    "g.banco.4": "「トラック」の一覧が、録音の捉えるものを決めます。「ミックス」はリミッターの後の出力を取り、ファイルを一つ書きます。「音源」は三つの系統それぞれに、音量の操作子の後・合計の前で口を開け、ファイルを三つ書きます。「音源＋残響」は共通の残響の戻りを加えます。送りは三系統に共通なので、この戻りはどの系統のものでもありません。このトラックがないと、多重録音はミックスより乾いて聞こえます。「すべて」は参照としてミックスも加えます。一回のセッションのファイルは同じ名前を持ち、末尾に日付とトラック名が付きます。",
    "g.banco.5": "音源のトラックと残響のトラックを足すと、全体の色・等化器・制限器より前の出力になります。その三つは各系統ではなく合計にあります。録音の上限は分ではなく記憶容量です。録音はすべてRAMに載り、ステレオ十五分でおよそ350 MBです。そのため楽器は分数をトラック数で割ります。単一ファイルで十五分、三トラックで五分、四トラックで三分四十五秒、五トラックで三分です。一覧の下に書かれた上限が有効で、達すると録音は自ら止まります。複数のファイルを保存する許可は、閲覧器が一回のセッションにつき一度だけ求めます。",

    "g.p.eq":         "八帯域。20 Hzシェルビング、50・100・500・1k・5k・10kピーキング、18 kHzシェルビング。",
    "g.p.mixer":      "三系統と出力の音量。織りの系統では、この値が模型側の「音量」にデシベルで加算されます。",
    "g.p.soglia":   "最終段リミッターの閾値。閾値が低いとリミッターはよく働き、強弱の幅は平らになります。比20:1とアタック3 msは固定です。",
    "g.p.rilascio": "山を越えたあと、リミッターが利得を戻すまでの時間。短いと下地は密になります。長いと下地は呼吸します。",
    "g.p.tracce":   "録音が捉えるもの。ミックスだけ、三つの音源を一つずつ、音源と残響の戻り、あるいはすべてです。",
    "g.p.limitatore": "出力段の二段直列。表示は瞬時の利得減衰量です。",
    "g.p.picco":      "出力信号の尖頭値。保持は毎秒20 dBで下がります。",
    "g.p.registra":   "卓の出力からの実時間収録。24ビット・ステレオのwavで書き出します。",

    "g.mood.t": "気分",
    "g.mood.1": "楽器は完成した設定を二十持ち、各種類に十ずつです。気分は変数、四本の線の周期、音色の名前を一度に書き込みます。時間の設定も音と同じく性格の一部です。書き込みは即時で、楽器は滑らかにしません。気分は身振りではなく場面の切り替えです。",
    "g.mood.2": "同じ音色は表に一度しか出ません。一つの種類の十の気分は、十の音すべてを通ります。",

    "g.infl.t": "外からの影響",
    "g.infl.1": "系統時計の二つの量が実効値を変えます。操作子の位置は動きません。時刻はしずくの温かみ・空間・全体の色を動かします。季節は織りの音域・立ち上がり・消えぎわ・速さを動かします。列の中の操作子は手の位置を示します。円盤を囲む円環は実効値を示します。二つの差が影響です。",
    "g.infl.2": "季節は気象学上の区分、つまり三か月ずつのまとまりです。冬は十二月から二月、春は三月から五月、夏は六月から八月、秋は九月から十一月です。切り替わるのは月の初日で、分点や至点ではありません。ですから九月十八日でも本体はすでに秋です。時刻の帯は六つです。暁5〜8時、朝8〜12時、昼下がり12〜17時、夕暮れ17〜20時、宵20〜23時、夜半23〜5時です。",

    "g.tav.t": "画面の読み方",
    "g.tav.1": "各種類に円盤が一つあり、線ごとに同心の輪が四つあります。輪の外のローマ数字が線の番号です。各輪を点が回り、実際に聞こえている位相を示します。この位相は予定のものではありません。",
    "g.tav.2": "しずくは輪を横切る放射状の目盛りで、目盛りの長さが音の音域です。持続音は弧で、弧の長さは音が鳴っているあいだの長さです。弧は音が終わると淡くなり、鳴っているあいだは濃く描かれます。",
    "g.tav.3": "琥珀色が示すのは四つだけです。いまの音、あらゆる数値、重心の折り返しの点、節の始まりです。しずくが鳴ると、円盤の中心へ糸が伸びます。異なる線のしずくが0.18秒以内に重なると、その二つを結ぶ二本目の糸が出ます。",
    "g.tav.4": "円盤を囲む円環は「全体」の三つの実効値を示します。列の中の操作子は手の位置を示します。二つのあいだにあるのが漂流と時刻と季節です。",
    "g.tav.5": "漂流の枠では、五度圏が二重の輪です。外側の輪は十二の名前、使われている五音の弧、次の歩みで入る音の破線を持ちます。内側の輪では二本の短い線が主音を示します。琥珀色の線は外へ伸び、今の調を示します。灰色の線は内へ伸び、次の歩みの調を示します。「次」の表示が歩みまでの残り時間を数字で示します。",

    "g.spec.t": "仕様",
    "g.spec.1": "本体は通信を一切行いません。頁はローカルのファイルから開き、接続がなくても動きます。利用者の音声ファイルはブラウザ内で復号され、機械の外に出ません。",
    "g.spec.motore":   "Web Audio API、外部ライブラリなし",
    "g.spec.uscita":   "24ビット・ステレオwav、48 kHz",
    "g.spec.buffer":   "1024標本（latencyHint playback）",
    "g.spec.rete":     "通信なし",
    "g.spec.memoria":  "風景の素材は次に開いたときには残りません",
    "g.spec.lingua":   "楽器は選んだ言語を記憶します。配色は記憶せず、システムに尋ねます",
  },
};

/* --------------------------------------------------- l'innesto nel dizionario
   I testi della guida entrano in `TESTI`, così `dice()` e `applicaTesti()`
   funzionano identici sulle due pagine: nessuna seconda funzione di lettura,
   nessun secondo attributo nell'HTML. Le chiavi cominciano tutte per `g.` e non
   possono scontrarsi con quelle dello strumento. */
for (const l of LINGUE) Object.assign(TESTI[l], GUIDA[l]);

/* --------------------------------------------------------------- l'avvio
   La guida è un documento e non uno strumento: non ha un modello da rifare al
   cambio di lingua, perché tutto quello che mostra sta nell'HTML con
   `data-i18n`. Per questo `alCambioDiLingua` qui non esiste: `applicaTesti()`
   da sola basta, e `i18n.js` la chiama già. */
document.addEventListener("DOMContentLoaded", () => {
  costruisciSelettoreLingua(document.getElementById("lingue"));
  applicaTesti();
  avviaTema("tema");
});
