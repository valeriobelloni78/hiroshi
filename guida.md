<!--
  GUIDA DI HIROSHI · COPIA DI LAVORO IN ITALIANO SEMPLIFICATO (ASD-STE100 ≈80%)

  Qui si scrive la guida, e questo testo è quello che la pagina mostra: i testi
  sono già riportati in js/guida-i18n.js e tradotti nelle altre tre lingue.
  Sopra ogni testo c'è la sua chiave, sopra ogni tabella la mappa delle celle.
  I numeri di sezione li scrive la pagina, in ambra, accanto al titolo.

  LA GUIDA SEGUE LE REGOLE DI SCRITTURA DI ASD-STE100, e chi la cambia le
  tenga: una frase dice una cosa sola, il soggetto che agisce sta davanti al
  verbo, e un inciso diventa una frase. Le tre lingue tradotte seguono le
  stesse regole, e l'inglese segue anche il lessico della norma.

  CHE COSA È STATO APPLICATO (le regole che non dipendono dall'inglese)
  · Una frase dice una cosa sola. Le frasi descrittive stanno sotto le 25
    parole, le istruzioni sotto le 20.
  · Voce attiva. Il soggetto che agisce sta davanti al verbo.
  · Tempi semplici. Nessuna forma progressiva e nessun participio usato come
    aggettivo («il segnale già compensato» → «il segnale dopo la compensazione»).
  · Nessun inciso. Quello che prima stava fra due lineette adesso è una frase.
  · Nessun linguaggio figurato. Le metafore sono diventate descrizioni.
  · Un termine, un significato. «corsa» è sempre l'intervallo di un comando;
    «filetto», «manopola», «asta» e «cursore» restano quello che sono sul
    pannello.
  · Articoli sempre presenti. Nessuna ellissi del verbo.
  · Paragrafi di sei frasi al massimo.

  LE DEVIAZIONI CONSAPEVOLI (il 20% che resta)
  1. IL DIZIONARIO CONTROLLATO NON C'È. Il cuore della norma è un lessico
     approvato di circa 900 parole inglesi. Per l'italiano non esiste, quindi
     la conformità qui è strutturale e non lessicale. Questa è la deviazione
     più grande e nessuna riscrittura la può chiudere.
  2. I NOMI DELLO STRUMENTO NON SI TOCCANO. Le parole dei comandi, dei timbri,
     dei tenuti e dei mood vengono da js/i18n.js con la stessa chiave dei
     cursori. La norma ammette i nomi tecnici, e un manuale che chiama un
     comando con un nome che sul pannello non c'è è peggio di nessun manuale.
  3. CINQUE PARAGRAFI SUPERANO LE SEI FRASI (g.pae.5, g.der.5, g.banco.4,
     g.banco.5 e g.infl.1). A una chiave corrisponde un paragrafo solo, quindi
     spezzarli vorrebbe dire chiavi nuove in quattro lingue.
  4. TRE FRASI PORTANO UN ELENCO DENTRO IL PERIODO: i tetti della
     registrazione, le stagioni e le quattro cose che l'ambra segna. La norma
     conta le parole della frase e non gli elementi di un elenco, ma un elenco
     vero vorrebbe anche qui delle chiavi nuove. Sono le sole tre frasi sopra le
     25 parole; la più lunga arriva a 33.
  5. LE FRASI CHE DICONO «PERCHÉ» RESTANO. La norma le tiene fuori dalle
     procedure, non dal testo descrittivo, e questa guida spiega delle scelte.
  6. SIMBOLI E UNITÀ NON SI TRADUCONO (dB, Hz, ms, ×, °, ′, ″).

  MISURATO SUL TESTO, PRIMA E DOPO LA RISCRITTURA (prosa e celle, commenti
  esclusi)
  · frasi: da 429 a 544. Parole per frase: da 7,6 a 6,4.
  · frasi oltre le 25 parole: da 19 a 3. La più lunga: da 54 parole a 33.
  · passivi con «viene/vengono»: da 7 a 0.
  · incisi fra lineette: da 16 a 0. Le tre lineette che restano sono le celle
     della corsa senza unità («—»), e non degli incisi.

  DUE CORREZIONI FATTE PASSANDO AL TESTO SEMPLIFICATO
  · g.tempo.1 nella vecchia copia di lavoro portava per errore il testo di
    g.pan.3, cioè il riverbero interno del paesaggio. Il dizionario aveva il
    testo giusto, quello sulle otto linee cicliche, e quello è rimasto. La
    chiave g.pan.3 non esiste più e non è stata rimessa.
  · g.intro chiamava il paesaggio «una quarta sorgente». Le sorgenti sono tre,
    e la quarta asta del mixer è l'uscita. Adesso il paesaggio è la terza.
-->

<!-- g.titolo -->
# Hiroshi · Guida

<!-- g.occhiello -->
*Manuale d'uso*

<!-- g.intro -->
Hiroshi è un generatore di ambienti sonori. Lo strumento produce due classi di eventi: impulsi brevi e suoni tenuti. Gli eventi cadono su otto linee cicliche indipendenti. Un campo armonico intona gli eventi, e il campo si sposta lentamente. Un banco d'uscita somma le sorgenti e porta un equalizzatore, un limitatore e un registratore. La terza sorgente riproduce materiale registrato: lo rallenta e ci aggiunge degli effetti.

---

<!-- g.pan.t -->
## Catena del segnale

<!-- g.pan.1 -->
Lo strumento ha tre sorgenti indipendenti. Il tasto ON sotto il canale del mixer spegne una sorgente. Ogni sorgente ha un canale nel banco. Il canale porta un normalizzatore, un inserto, un cursore di livello e una mandata al riverbero comune. La somma dei tre canali passa per il filtro di colore d'insieme, per l'equalizzatore a otto bande e per il limitatore.

<!-- g.pan.catena -->
```
sorgente → normalizzatore → inserto → livello → somma → colore → equalizzatore → limitatore → uscita
livello → mandata → riverbero → somma
```

<!-- g.pan.2 -->
Il tasto ON spegne il suono. Il modello che genera il suono continua a lavorare.

---

<!-- g.tempo.t -->
## Struttura temporale

<!-- g.tempo.1 -->
Le linee cicliche sono otto, quattro per classe. Ogni linea ha un periodo suo: da 3 a 30 s per le gocce, da 7 a 60 s per i tessuti. Ogni linea tiene una fase indipendente. Il generatore riempie un giro alla volta e prenota gli eventi con un anticipo di 0,15 s.

<!-- g.tempo.2 -->
I quattro periodi di una classe sono coprimi a due a due. La combinazione delle otto fasi si ripete dopo il minimo comune multiplo dei periodi. Con i valori d'esordio il riallineamento arriva dopo più di sessanta ore.

<!-- g.tempo.3 -->
Ogni linea ha una riga di comandi. La riga mostra la durata del giro, un interruttore di silenziamento e un comando di rigenerazione. Il comando di rigenerazione sostituisce le note di quella linea. Le altre linee non cambiano.

---

<!-- g.gocce.t -->
## Gocce

<!-- g.gocce.1 -->
Le gocce sono impulsi brevi con inviluppo percussivo. Ogni linea tiene una sequenza di posizioni nel campo armonico. La linea ripete la sequenza a ogni giro. La sequenza cambia solo dopo una sostituzione.

<!-- g.gocce.forma -->
### Forma del suono

<!-- tabella
  intestazione: g.col.par | g.col.corsa | g.col.fun
  riga: fl.attacco | a mano: corsa | g.p.attacco
  riga: fl.coda | a mano: corsa | g.p.coda
  riga: fl.inarmonicita | a mano: corsa | g.p.inarm
  riga: fl.brillantezza | a mano: corsa | g.p.brill
  riga: fl.corpo | a mano: corsa | g.p.corpo
-->
| Parametro | Corsa | Funzione |
|---|---|---|
| Attacco | 1 – 60 ms | Tempo di salita dell'inviluppo. |
| Coda | 0,2 – 6,0 s | Tempo di discesa. Questo tempo determina la lunghezza della tacca radiale sul quadrante. |
| Inarmonicità | 0 – 1 | Scostamento dei parziali dai multipli interi della fondamentale. |
| Brillantezza | 0 – 1 | Frequenza di taglio del filtro passa-basso. La scala è esponenziale. |
| Corpo | 0 – 1 | Peso della fondamentale rispetto ai parziali. |

<!-- g.gocce.insieme -->
### Insieme

<!-- tabella
  intestazione: nessuna
  riga: fl.addensamento | a mano: corsa | g.p.addens
  riga: fl.densita | a mano: corsa | g.p.densita
  riga: fl.spazio | a mano: corsa | g.p.spazio
-->
|   |   |   |
|---|---|---|
| Addensamento | 0,05 – 1 | Frazione del giro che contiene gli eventi di una frase. A valori bassi gli eventi si raccolgono all'inizio del giro. A valore pieno gli eventi coprono tutto il giro. |
| Densità | 1 – 20 | Numero massimo di eventi per giro. Lo strumento sorteggia il numero effettivo di ogni frase entro questo limite. Il sorteggio avviene alla nascita della frase. |
| Spazio | 0 – 1 | Mandata del canale al riverbero comune. |

<!-- g.gocce.man -->
### Manopole

<!-- tabella
  intestazione: nessuna
  riga: fl.registro | g.corsa.ott | g.p.registro
  riga: fl.calore | a mano: corsa | g.p.calore
-->
|   |   |   |
|---|---|---|
| Registro | 0 – 3,2 ott | Ampiezza della finestra sul campo armonico. A cursore pieno la finestra copre poco più di tre ottave. |
| Calore | 0 – 1 | Parametro unico del timbro. Ogni timbro interpreta questo valore a modo suo. La corona mostra il valore effettivo dopo l'influenza dell'ora del giorno. |

<!-- g.gocce.timbri -->
### I dieci timbri

<!-- tabella
  intestazione: g.col.nome | g.col.desc
  riga: timbri.vetro | g.tim.vetro
  riga: timbri.legno | g.tim.legno
  riga: timbri.onda | g.tim.onda
  riga: timbri.soffio | g.tim.soffio
  riga: timbri.corda | g.tim.corda
  riga: timbri.metallo | g.tim.metallo
  riga: timbri.canna | g.tim.canna
  riga: timbri.bolla | g.tim.bolla
  riga: timbri.pelle | g.tim.pelle
  riga: timbri.argilla | g.tim.argilla
-->
| Nome | Sintesi |
|---|---|
| Vetro | Sinusoide con due parziali inarmonici. La coda è lunga. |
| Legno | Impulso filtrato. La risonanza è media e il decadimento è rapido. |
| Onda | Triangolare filtrata. L'attacco è morbido. Non ci sono parziali inarmonici. |
| Soffio | Rumore in una banda stretta. La banda segue l'altezza della nota. |
| Corda | Dente di sega con filtro passa-basso. Il taglio scende durante la coda. Il timbro non usa una Karplus-Strong: un anello su un nodo di ritardo non scende sotto i 128 campioni. Quel limite fisserebbe l'altezza massima a 375 Hz. |
| Metallo | Sei parziali in rapporti inarmonici fissi. Ogni parziale decade con un tempo suo. |
| Canna | Quadra filtrata con formante fissa. L'attacco porta del rumore. |
| Bolla | Sinusoide con glissata ascendente di 40 ms. La glissata arriva sulla nota. L'attacco porta un tic di rumore. L'inarmonicità governa la profondità della salita. A zero la salita non c'è. |
| Pelle | Membrana. L'altezza scende sulla nota in 35 ms. Sopra l'altezza sta un colpo di rumore passa-basso di 12 ms. Il suono è quasi tutto fondamentale. |
| Argilla | Sferzata di rumore di 25 ms dentro tre passa-banda a Q alto. I filtri sono accordati sulla nota e su due parziali. La coda è la risonanza dei filtri e non un inviluppo. |

<!-- g.gocce.2 -->
Tre timbri occupano un posto che gli altri non hanno. Bolla muove l'altezza dentro l'evento: l'altezza sale sulla nota, e il campo legge l'altezza d'arrivo. Pelle è il solo timbro del registro basso. Argilla è grana e non nota, e per questo sta tre decibel sotto gli altri.

---

<!-- g.tess.t -->
## Tessuti

<!-- g.tess.1 -->
I tessuti sono suoni tenuti. La durata va da pochi secondi a un minuto.

<!-- g.gocce.forma -->
### Forma del suono

<!-- tabella
  intestazione: g.col.par | g.col.corsa | g.col.fun
  riga: fl.apertura | a mano: corsa | g.p.apertura
  riga: fl.chiusura | a mano: corsa | g.p.chiusura
  riga: fl.movimento | a mano: corsa | g.p.movimento
  riga: fl.brillantezza | a mano: corsa | g.p.tbrill
  riga: fl.corpo | a mano: corsa | g.p.tcorpo
-->
| Parametro | Corsa | Funzione |
|---|---|---|
| Apertura | 0,3 – 12,0 s | Tempo di salita dell'inviluppo. |
| Chiusura | 0,3 – 15,0 s | Tempo di discesa. |
| Movimento | 0 – 1 | Ampiezza del movimento interno. |
| Brillantezza | 0 – 1 | Frequenza di taglio del filtro passa-basso. |
| Corpo | 0 – 1 | Peso della fondamentale rispetto alle bande superiori. |

<!-- g.gocce.insieme -->
### Insieme

<!-- tabella
  intestazione: nessuna
  riga: fl.intreccio | a mano: corsa | g.p.intreccio
  riga: fl.livello | a mano: corsa | g.p.livello
  riga: fl.spazio | a mano: corsa | g.p.tspazio
-->
|   |   |   |
|---|---|---|
| Intreccio | 0 – 1 | Durata di una tenuta come frazione del periodo della sua linea. |
| Livello | −19,0 – −1,5 dB | Livello della classe rispetto al primo piano, in decibel. Questo è un parametro del modello e l'asta del mixer è un comando distinto. La deriva muove il livello di ±9 dB. Un mood lo riscrive. |
| Spazio | 0 – 1 | Mandata del canale al riverbero comune. |

<!-- g.gocce.man -->
### Manopole

<!-- tabella
  intestazione: nessuna
  riga: fl.registro | g.corsa.ott | g.p.tregistro
  riga: fl.passo | a mano: corsa | g.p.passo
-->
|   |   |   |
|---|---|---|
| Registro | 0 – 3,2 ott | Ampiezza della finestra sul campo armonico. |
| Passo | 0 – 1 | Velocità del movimento interno. L'unità dipende dal tenuto: centesimi di semitono, hertz di battimento o larghezza di banda. |

<!-- g.tess.timbri -->
### I dieci tenuti

<!-- tabella
  intestazione: g.col.nome | g.col.desc
  riga: tenuti.bordone | g.ten.bordone
  riga: tenuti.marea | g.ten.marea
  riga: tenuti.attrito | g.ten.attrito
  riga: tenuti.frangia | g.ten.frangia
  riga: tenuti.cavo | g.ten.cavo
  riga: tenuti.rugiada | g.ten.rugiada
  riga: tenuti.riflesso | g.ten.riflesso
  riga: tenuti.serra | g.ten.serra
  riga: tenuti.brina | g.ten.brina
  riga: tenuti.soglia | g.ten.soglia
-->
| Nome | Sintesi |
|---|---|
| Bordone | Fondamentale con quinta e ottava. L'intonazione deriva molto lentamente. |
| Marea | Due bande di rumore filtrato. Le due bande si scambiano energia. |
| Attrito | Dente di sega dentro un filtro passa-basso. La frequenza di taglio oscilla. |
| Frangia | Due sinusoidi a distanza di pochi hertz. Il battimento è la loro differenza. |
| Cavo | Tre formanti. Le formanti si spostano fra la posizione della «a» e quella della «u». L'altezza resta ferma e lo spettro si muove. |
| Rugiada | Modulazione di frequenza in rapporto di campana, 2,76. Due oscillatori lentissimi muovono l'indice. I parziali nascono e muoiono. L'altezza resta ferma. |
| Riflesso | Una presa diretta e una presa ritardata di 6 – 18 ms si sommano. Il ritardo scivola lentamente. L'interferenza scava nello spettro un pettine di buchi, e il pettine cammina. La rete non ha retroazione. |
| Serra | Quattro parziali armonici. Tre oscillatori lentissimi in rapporto irrazionale muovono le ampiezze, e ogni parziale riceve una combinazione diversa. Il tenuto non batte. |
| Brina | Parziali alti. Le ampiezze si accendono e si spengono in modo indipendente. |
| Soglia | Rumore ad alta frequenza. Varia solo il livello. |

<!-- g.tess.2 -->
I tenuti stanno in quattro registri: fondo, corpo, aria e velo. Lo strumento ripiega per ottave la nota del campo dentro il registro del tenuto. La classe d'altezza resta la stessa e il registro cambia. Nell'aria stanno quattro tenuti: Cavo, Rugiada, Riflesso e Serra.

---

<!-- g.ins.t -->
## Inserti

<!-- g.ins.1 -->
Ogni classe ha un inserto sul proprio canale. L'inserto sta fra il normalizzatore e la coppia livello/mandata. La tendina sotto il quadrante sceglie l'effetto. Le tre manopole cambiano funzione con l'effetto.

<!-- g.ins.2 -->
Il riverbero non sta fra gli effetti. Il comando Spazio della corona è già la mandata alla stanza comune.

<!-- g.ins.3 -->
Il cambio di effetto dal vivo passa per una dissolvenza di 30 ms in entrata e in uscita.

<!-- tabella
  intestazione: g.col.nome | g.col.desc
  riga: effetto.niente | g.eff.niente
  riga: effetto.eco | g.eff.eco
  riga: effetto.tremolo | g.eff.tremolo
  riga: effetto.coro | g.eff.coro
  riga: effetto.filtro | g.eff.filtro
-->
| Nome | Sintesi |
|---|---|
| niente | Inserto vuoto. Le tre manopole restano disattivate. |
| eco | Linea di ritardo con retroazione. Nell'anello sta un passa-basso a 2,8 kHz. La miscelazione fra secco e ripetizioni è a potenza costante. |
| tremolo | Modulazione d'ampiezza sui due canali. Lo sfasamento fra destra e sinistra è regolabile. |
| coro | Due copie ritardate di 11 e 17 ms. Le due copie si modulano in controfase. La larghezza nasce dalla differenza fra i due lati. |
| filtro | Filtro passa-basso risonante. Un oscillatore lento muove il taglio. L'effetto sta in serie e non in miscelazione. |

<!-- effetto.eco -->
### eco

<!-- tabella
  intestazione: nessuna
  riga: par.tempo | a mano: corsa | g.pe.tempo
  riga: par.ritorni | a mano: corsa | g.pe.ritorni
  riga: par.quantita | a mano: corsa | g.pe.quantita
-->
|   |   |   |
|---|---|---|
| Tempo | 60 – 1200 ms | Tempo di ritardo. |
| Ritorni | 0 – 0,80 | Guadagno d'anello. Il massimo è 0,80. Sopra questo valore la coda cresce invece di scendere. |
| Quantità | 0 – 1 | Miscelazione fra segnale diretto ed effetto. |

<!-- effetto.tremolo -->
### tremolo

<!-- tabella
  intestazione: nessuna
  riga: par.velocita | a mano: corsa | g.pe.velocita
  riga: par.profondita | a mano: corsa | g.pe.profondita
  riga: par.larghezza | a mano: corsa | g.pe.larghezza
-->
|   |   |   |
|---|---|---|
| Velocità | 0,1 – 6,0 Hz | Frequenza dell'oscillatore di modulazione. |
| Profondità | 0 – 1 | Ampiezza della modulazione. |
| Larghezza | 0 – 180° | Sfasamento della modulazione fra i due canali. A 0° il suono pulsa al centro. A 180° il suono si sposta da un lato all'altro. |

<!-- effetto.coro -->
### coro

<!-- tabella
  intestazione: nessuna
  riga: par.velocita | a mano: corsa | g.pe.velocita
  riga: par.profondita | a mano: corsa | g.pe.profondita
  riga: par.quantita | a mano: corsa | g.pe.quantita
-->
|   |   |   |
|---|---|---|
| Velocità | 0,05 – 2,00 Hz | Frequenza dell'oscillatore di modulazione. |
| Profondità | 0,4 – 5,9 ms | Ampiezza della modulazione. |
| Quantità | 0 – 1 | Miscelazione fra segnale diretto ed effetto. |

<!-- effetto.filtro -->
### filtro

<!-- tabella
  intestazione: nessuna
  riga: par.taglio | a mano: corsa | g.pe.taglio
  riga: par.risonanza | a mano: corsa | g.pe.risonanza
  riga: par.movimento | g.corsa.ottmov | g.pe.movimento
-->
|   |   |   |
|---|---|---|
| Taglio | 200 – 12000 Hz | Frequenza di taglio. La scala è esponenziale. |
| Risonanza | 0,7 – 11,7 | Fattore di merito del filtro. |
| Movimento | 0 – 2 ott | Escursione dell'oscillatore lento sul taglio. L'escursione sta in ottave attorno alla frequenza impostata. |

---

<!-- g.banco.t -->
## Banco

<!-- g.banco.1 -->
Il banco è l'uscita dello studio. Ogni canale ha un normalizzatore, un cursore di livello e una mandata al riverbero comune, in quest'ordine. La sorgente scrive il normalizzatore, che compensa il numero di voci aperte. Il riverbero riceve quindi il segnale dopo la compensazione.

<!-- g.banco.2 -->
L'equalizzatore ha otto bande a frequenza fissa. La corsa di ogni banda è ±8 dB. La curva sopra le aste è la risposta vera dei filtri. Lo strumento chiede la risposta al grafo audio e non interpola la posizione delle aste.

<!-- g.banco.3 -->
La registrazione dal vivo cattura il banco mentre suona. La presa porta dentro i movimenti dei cursori, quindi il file contiene quello che si è sentito. Il file esce in wav 24 bit stereo, alla frequenza del contesto audio. Nella maggior parte dei casi questa frequenza è 48 kHz.

<!-- g.banco.4 -->
La tendina TRACCE decide che cosa cattura la registrazione. «mix» prende l'uscita dopo il limitatore e scrive un file solo. «sorgenti» apre una presa su ciascuno dei tre canali, dopo il cursore di livello e prima della somma, e scrive tre file. «sorgenti + stanza» aggiunge il ritorno del riverbero comune, che non appartiene a nessun canale perché la mandata è di tutti e tre. Senza quella traccia il multitraccia suona più asciutto del mix. «tutto» aggiunge anche il mix come riferimento. I file di una seduta portano lo stesso nome, con la data e il nome della traccia in fondo.

<!-- g.banco.5 -->
La somma delle tracce delle sorgenti e della traccia della stanza dà l'uscita prima del colore d'insieme, dell'equalizzatore e del limitatore. Quei tre stanno sulla somma e non sui canali. Il tetto della presa è di memoria e non di minuti. La presa sta tutta in RAM, e un quarto d'ora di stereo occupa circa 350 MB. Lo strumento divide quindi i minuti per il numero di tracce: quindici minuti per il file unico, cinque minuti con tre tracce, tre minuti e tre quarti con quattro, tre minuti con cinque. Il tetto scritto sotto la tendina è quello che vale, e la registrazione si ferma da sé quando lo raggiunge. Il browser chiede una volta per seduta il permesso di scaricare più file.

<!-- tabella
  intestazione: g.col.par | g.col.corsa | g.col.fun
  riga: et.mixer | a mano: corsa | g.p.mixer
  riga: et.profilo | a mano: corsa | g.p.eq
  riga: fl.soglia | a mano: corsa | g.p.soglia
  riga: fl.rilascio | a mano: corsa | g.p.rilascio
  riga: fl.limitatore | a mano: corsa | g.p.limitatore
  riga: fl.picco | a mano: corsa | g.p.picco
  riga: et.tracce | a mano: corsa | g.p.tracce
  riga: banco.registra | a mano: corsa | g.p.registra
-->
| Parametro | Corsa | Funzione |
|---|---|---|
| MIXER | −24 – +6 dB | Livello dei tre canali e dell'uscita. Sul canale dei tessuti questo valore si somma in decibel al parametro Livello del modello. |
| PROFILO | ±8 dB | Otto bande: shelf a 20 Hz, campane a 50, 100, 500, 1k, 5k e 10k, shelf a 18 kHz. |
| Soglia | −50 – 0 dB | Soglia del limitatore finale. Una soglia bassa fa lavorare di più il limitatore e schiaccia la dinamica. Il rapporto 20:1 e l'attacco di 3 ms sono fissi. |
| Rilascio | 30 – 1500 ms | Tempo con cui il limitatore lascia andare il guadagno dopo un picco. Un tempo corto rende il fondo denso. Un tempo lungo lo lascia respirare. |
| Limitatore | dB | Due stadi in cascata sull'uscita. La lettura dà la riduzione di guadagno istantanea. |
| Picco | dB | Picco del segnale d'uscita. La tenuta scende di 20 dB al secondo. |
| TRACCE | — | Che cosa cattura la registrazione: il mix solo, le tre sorgenti una per file, le sorgenti con il ritorno del riverbero, o tutto insieme. |
| Registra | — | Presa dal vivo dall'uscita del banco. Il file esce in wav 24 bit stereo. |

---

<!-- g.pae.t -->
## Paesaggio

<!-- g.pae.1 -->
Il paesaggio riproduce materiale registrato. Il materiale è un file caricato o una presa dal microfono. Lo strumento rallenta il materiale di un fattore fra 1 e 10 e non lo traspone. Il materiale non si conserva: vive finché la pagina resta aperta.

<!-- g.pae.2 -->
Il rallentamento non legge il buffer più piano, perché una lettura più lenta abbassa anche l'altezza. Lo strumento legge la materia a velocità naturale, in finestre che si sovrappongono. A camminare piano è il punto da cui lo strumento prende le finestre. Le finestre sono quattro per istante e le loro campane sono sfasate. Con meno di quattro finestre si sente il confine fra una e l'altra.

<!-- g.pae.3 -->
L'intonazione non traspone il materiale. Lo strumento mette dietro al materiale un banco di passa-banda. I filtri sono accordati sui gradi della collezione corrente, fra 110 e 1500 Hz. Il banco tiene gli indici del campo e non le frequenze. Al passo di quinta i filtri si spostano con una costante lunga, e quattro filtri su cinque riscrivono lo stesso valore.

<!-- g.pae.4 -->
Le due maniglie sopra l'onda scelgono il segmento. L'onda è un pettine di linee verticali, e l'altezza di ogni linea è il picco del materiale in quel punto. Due maniglie rovesciate specchiano il segmento e non lo annullano. Le linee in ambra dentro il segmento sono la finestra di lettura corrente, e camminano con la testa. Nel modo RANDOM un tratteggio verticale segna il punto del prossimo salto.

<!-- g.pae.5 -->
La testa di lettura ha cinque modi. AVANTI porta la testa verso la fine del segmento e poi la riporta al capo. INDIETRO porta la testa verso l'inizio. PENDOLO fa rimbalzare la testa fra i due estremi. FERMO tiene la testa nel punto in cui si trova. RANDOM porta la testa in un punto casuale del segmento. La testa legge da lì in avanti per la durata della sosta, e poi salta di nuovo. In tutti i modi le finestre suonano in avanti a velocità naturale: a cambiare verso è la testa e non il materiale.

<!-- tabella
  intestazione: g.col.par | g.col.corsa | g.col.fun
  riga: fl.segmento | a mano: corsa | g.p.segmento
  riga: et.lettura | a mano: corsa | g.p.lettura
  riga: fl.sosta | a mano: corsa | g.p.sosta
  riga: fl.guadagno | a mano: corsa | g.p.guadagno
  riga: fl.rallentamento | a mano: corsa | g.p.rallenta
  riga: fl.velo | a mano: corsa | g.p.velo
  riga: fl.sparpaglio | a mano: corsa | g.p.sparpaglio
  riga: fl.accordatura | a mano: corsa | g.p.accordatura
  riga: fl.fuoco | a mano: corsa | g.p.fuoco
  riga: fl.coda | a mano: corsa | g.p.pcoda
  riga: fl.tono | a mano: corsa | g.p.ptono
  riga: fl.riverbero | a mano: corsa | g.p.priverbero
-->
| Parametro | Corsa | Funzione |
|---|---|---|
| Segmento | 0 – 100 % | Estremi del segmento percorso, in centesimi della durata del materiale. |
| LETTURA | — | Modo in cui la testa percorre il segmento: avanti, indietro, pendolo, fermo, random. |
| Sosta | 1 – 30 s | Durata di lettura di ciascuna area nel modo RANDOM. La scala è esponenziale. Negli altri quattro modi la manopola resta disattivata. |
| Guadagno | −24 – +12 dB | Livello del materiale all'ingresso della catena. Il guadagno sta prima dell'intonazione e prima del riverbero, così una registrazione presa da lontano arriva ai risonatori con l'energia per eccitarli. L'asta del mixer è un comando distinto e dosa il paesaggio contro le altre due sorgenti. L'onda disegnata si comprime e si espande con il guadagno, e alle punte le linee si fermano al bordo della fascia. |
| Rallentamento | 1 – 10 × | Fattore di rallentamento della testa di lettura. |
| Velo | 80 – 2000 ms | Durata di una finestra di lettura. |
| Sparpaglio | 0 – 1 | Scarto casuale sul punto di partenza di ogni finestra. A zero le finestre partono tutte dallo stesso punto, e la somma diventa un filtro a pettine. |
| Accordatura | 0 – 1 | Miscelazione fra il materiale crudo e il materiale che passa per il banco risonante. |
| Fuoco | 8 – 80 | Fattore di merito dei filtri del banco. Sotto 8 i filtri non distinguono più un grado dal semitono accanto. Il guadagno del banco cresce con il fuoco, quindi il livello non si sposta. |
| Coda | 1 – 40 s | Tempo di riverberazione della rete interna del paesaggio. |
| Tono | 300 – 12000 Hz | Frequenza di smorzamento nell'anello del riverbero. |
| Riverbero | 0 – 1 | Miscelazione fra il segnale diretto e la coda. |

---

<!-- g.der.t -->
## Deriva

<!-- g.der.1 -->
Il campo armonico è una pentatonica anemitonica, con i gradi 0, 2, 4, 7 e 9. Lo strumento replica la collezione su cinque ottave, per venticinque altezze. Le due classi leggono lo stesso campo e lo stesso baricentro. Cambia solo l'ampiezza della finestra.

<!-- g.der.2 -->
Ogni 2′ 30″ esatti la collezione si sposta di una quinta. Fra una pentatonica e la sua quinta cambia una nota su cinque, quindi quattro gradi su cinque valgono in tutte e due le collezioni. Lo strumento intona su un grado valido ogni tenuta che attraversa il passo. La tenuta non resta fuori collezione mentre suona.

<!-- g.der.3 -->
Il baricentro è il movimento continuo del campo. Le altezze restano ferme, e a scorrere è il punto attorno al quale lo strumento le sceglie. Sei canali a rapporti irrazionali governano il baricentro, quindi il pezzo non ripassa mai esattamente dove è già stato. La corsia in fondo alla sezione mostra quindici minuti di passato. Le colonne in ambra segnano i punti di inversione.

<!-- g.der.4 -->
Il comando MOTO decide che cosa succede alle idee al passo di quinta.

<!-- g.der.5 -->
Con il MOTO di tutte e due le classi su «ancora» il passo di quinta si ferma. La collezione resta dov'è, e solo una mano la sposta. Al centro del circolo delle quinte compare CAMBIA TONALITÀ. Ogni clic sposta la collezione di una quinta in senso orario. Il conto alla rovescia si congela, e riprende dai secondi che restavano appena una delle due classi torna in deriva. Intanto la lettura «prossima» scrive un trattino e il circolo non segna nessuna meta. Il baricentro continua a muoversi, perché il baricentro muove il campo e non l'armonia. Il salto a mano vale subito e non protegge le tenute già in aria: quelle tengono la loro nota fino alla fine.

<!-- tabella
  intestazione: et.moto | g.col.fun
  riga: modo.ancora | g.p.ancora
  riga: modo.deriva | g.p.deriva
-->
| MOTO | Funzione |
|---|---|
| ancora | Le idee restano quelle del mood. Le altezze seguono il campo e la sequenza resta la stessa. |
| deriva | Le idee si rigenerano a ogni passo di quinta. |

---

<!-- g.mood.t -->
## Mood

<!-- g.mood.1 -->
Lo strumento ha venti configurazioni complete, dieci per classe. Un mood scrive insieme i parametri, i quattro periodi delle linee e il nome del timbro. La configurazione temporale è parte del carattere quanto il suono. La scrittura è immediata e lo strumento non la liscia: un mood è uno scatto e non un gesto.

<!-- g.mood.2 -->
Ogni timbro compare una volta sola per tabella. I dieci mood di una classe attraversano quindi tutti e dieci i suoni.

<!-- tabella
  intestazione: sez.gocce | et.timbro | g.col.periodi
  riga: mood.sereno | timbri.vetro | a mano: corsa
  riga: mood.pioggia | timbri.argilla | a mano: corsa
  riga: mood.vespro | timbri.onda | a mano: corsa
  riga: mood.carillon | timbri.metallo | a mano: corsa
  riga: mood.arcipelago | timbri.corda | a mano: corsa
  riga: mood.collina | timbri.legno | a mano: corsa
  riga: mood.finestra | timbri.soffio | a mano: corsa
  riga: mood.nuvola | timbri.canna | a mano: corsa
  riga: mood.stagno | timbri.bolla | a mano: corsa
  riga: mood.baia | timbri.pelle | a mano: corsa
-->
| Gocce | TIMBRO | Periodi |
|---|---|---|
| Sereno | Vetro | 7 · 11 · 13 · 17 |
| Pioggia | Argilla | 5 · 7 · 9 · 11 |
| Vespro | Onda | 17 · 19 · 23 · 29 |
| Carillon | Metallo | 4 · 9 · 17 · 25 |
| Arcipelago | Corda | 13 · 16 · 21 · 25 |
| Collina | Legno | 8 · 13 · 19 · 27 |
| Finestra | Soffio | 9 · 14 · 23 · 25 |
| Nuvola | Canna | 6 · 11 · 19 · 25 |
| Stagno | Bolla | 5 · 8 · 13 · 27 |
| Baia | Pelle | 11 · 15 · 19 · 28 |

<!-- tabella
  intestazione: sez.tessuti | et.timbro | g.col.periodi
  riga: mood.velo | tenuti.serra | a mano: corsa
  riga: mood.fondale | tenuti.bordone | a mano: corsa
  riga: mood.lino | tenuti.attrito | a mano: corsa
  riga: mood.respiro | tenuti.frangia | a mano: corsa
  riga: mood.bruma | tenuti.soglia | a mano: corsa
  riga: mood.tenda | tenuti.cavo | a mano: corsa
  riga: mood.seta | tenuti.brina | a mano: corsa
  riga: mood.vela | tenuti.marea | a mano: corsa
  riga: mood.chiarore | tenuti.rugiada | a mano: corsa
  riga: mood.specchio | tenuti.riflesso | a mano: corsa
-->
| Tessuti | TIMBRO | Periodi |
|---|---|---|
| Velo | Serra | 9 · 16 · 25 · 31 |
| Fondale | Bordone | 31 · 37 · 41 · 43 |
| Lino | Attrito | 8 · 15 · 19 · 23 |
| Respiro | Frangia | 23 · 29 · 41 · 43 |
| Bruma | Soglia | 31 · 37 · 43 · 47 |
| Tenda | Cavo | 19 · 29 · 37 · 47 |
| Seta | Brina | 8 · 9 · 25 · 29 |
| Vela | Marea | 31 · 41 · 47 · 53 |
| Chiarore | Rugiada | 13 · 23 · 36 · 41 |
| Specchio | Riflesso | 17 · 27 · 35 · 53 |

---

<!-- g.infl.t -->
## Influenze esterne

<!-- g.infl.1 -->
Due grandezze dell'orologio di sistema cambiano i valori efficaci. La posizione dei cursori non si muove. L'ora del giorno muove calore, spazio e colore d'insieme delle gocce. La stagione muove registro, apertura, chiusura e passo dei tessuti. Il filetto in colonna dà la posizione della mano. La corona attorno al quadrante dà il valore efficace. La differenza fra i due è l'influenza.

<!-- g.infl.2 -->
Le stagioni sono quelle meteorologiche, cioè blocchi di tre mesi interi: inverno da dicembre a febbraio, primavera da marzo a maggio, estate da giugno ad agosto, autunno da settembre a novembre. Il cambio scatta il primo giorno del mese e non all'equinozio o al solstizio. Il 18 settembre lo strumento è quindi già in autunno. Le fasce orarie sono sei: alba 5-8, mattino 8-12, pomeriggio 12-17, tramonto 17-20, sera 20-23, notturna 23-5.

---

<!-- g.tav.t -->
## Lettura della tavola

<!-- g.tav.1 -->
Ogni classe ha un quadrante con quattro anelli concentrici, uno per linea. I numerali romani fuori dagli anelli danno il numero della linea. Un punto percorre ogni anello e indica la fase udibile. Questa fase non è quella dello scheduler.

<!-- g.tav.2 -->
Una goccia è una tacca radiale che attraversa l'anello, e la lunghezza della tacca è il registro della nota. Una tenuta è un arco, e la lunghezza dell'arco è il tempo che la nota resta in aria. L'arco è tenue dopo la fine della nota e sta a inchiostro pieno mentre la nota suona.

<!-- g.tav.3 -->
L'ambra segna quattro cose e non di più: il suono di adesso, ogni valore numerico, il punto di inversione del baricentro e l'inizio di una sezione. Quando una goccia suona, un filo la unisce al centro del quadrante. Se due gocce di linee diverse cadono a meno di 0,18 s l'una dall'altra, un secondo filo unisce anche le due gocce.

<!-- g.tav.4 -->
La corona attorno al quadrante dà i valori efficaci dei tre comandi dell'Insieme. I filetti nella colonna danno la posizione della mano. Fra i due stanno la deriva, l'ora e la stagione.

<!-- g.tav.5 -->
Nel pannello Deriva il circolo delle quinte ha due anelli. L'anello esterno porta i dodici nomi, l'arco delle cinque note in uso e il tratteggio della nota che entra al prossimo passo. Sull'anello interno due barrette danno le toniche. La barretta in ambra cresce verso l'esterno e dà la tonica di adesso. La barretta in grigio cresce verso l'interno e dà la tonica del passo che verrà. La lettura Prossima dà in cifre il tempo che manca al passo.

---

<!-- g.spec.t -->
## Specifiche

<!-- g.spec.1 -->
L'applicazione non fa richieste di rete. La pagina si apre da un file locale e funziona senza connessione. Il browser decodifica i file audio dell'utente, e questi file non lasciano la macchina.

<!-- tabella
  intestazione: g.col.par | g.col.valore
  riga: a mano: nome | g.spec.motore
  riga: a mano: nome | g.spec.uscita
  riga: a mano: nome | g.spec.buffer
  riga: g.spec.krete | g.spec.rete
  riga: g.spec.kmem | g.spec.memoria
  riga: testata.lingua | g.spec.lingua
-->
| Parametro | Valore |
|---|---|
| Web Audio | Web Audio API, nessuna libreria |
| wav | wav 24 bit stereo, 48 kHz |
| buffer | 1024 campioni (latencyHint playback) |
| Rete | nessuna richiesta di rete |
| Memoria | i materiali del paesaggio non restano fra due aperture |
| Lingua | lo strumento ricorda la lingua scelta; il tema no, e lo chiede al sistema |

---

<!-- g.torna -->
[Torna allo strumento](index.html)

<!-- g.foot.code -->
[Il codice su GitHub](https://github.com/valeriobelloni78/hiroshi)
