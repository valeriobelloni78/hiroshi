# I colori di Hiroshi

Questo file è la FONTE delle undici palette. Si scrive qui, poi si lancia

```bash
node colori.mjs
```

e i valori finiscono in `css/style.css`, che è quello che l'app legge. L'app non
legge questo file: su `file://` il CORS blocca ogni richiesta, e il doppio clic su
`index.html` deve funzionare anche senza rete. Il verso opposto — rifare questo
file dal CSS, dopo averlo ritoccato a mano — è `node colori.mjs --leggi`.

**L'etichetta «default»** accanto al nome di un tema dice quale si apre all'avvio.
Se non ce l'ha nessuno, all'apertura si chiede al sistema operativo se vuole
chiaro o scuro, come è sempre stato. L'etichetta sta su un tema solo.

I valori sono esadecimali, oppure il rimando a un'altra tinta dello stesso tema
— `var(--vetro)` vuol dire «lo stesso del vetro», e ritoccando il vetro si
ritoccano tutti insieme. Un pannello che qui non compare prende quello che il
tema gli dà altrove: nei temi che non colorano i piani, il vetro.

Le ragioni dei numeri — i rapporti di contrasto, le misure fatte sullo schermo —
stanno nei commenti del CSS accanto a ogni blocco, e non si perdono: questo
strumento cambia i valori, non riscrive i blocchi.

---

## chiaro

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | var(--vetro) |
| tessuti | --piano-tessuti | var(--vetro) |
| effetti | --piano-effetti | var(--vetro) |
| banco | --piano-banco | var(--vetro) |
| deriva | --piano-deriva | var(--vetro) |
| influenze | --piano-influenze | var(--piano-deriva) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #e7e7e4 |
| inchiostro | --inchiostro | #20211c |
| inchiostro tenue | --inchiostro-2 | #55564c |
| etichette | --grigio | #8f9084 |
| muto | --muto | #b8b7aa |
| filo | --filo | #c3c2b4 |
| filo tenue | --filo-2 | #d8d7cc |
| vetro | --vetro | #f0efe9 |
| spento | --spento | #d2d1c5 |
| ambra · accento | --ambra | #c25a2b |
| cifre sull'ambra | --su-ambra | var(--carta) |
| avvio | --avvio | #c99a4e |
| parola sull'avvio | --su-avvio | var(--inchiostro) |

L'**avvio** — il fondo del tasto che fa partire il suono — è un ocra solo per
tutti e undici i temi, quindi sta scritto qui e basta: gli altri lo ereditano.
Cambia invece da tema a tema la parola che ci sta sopra, che è sempre il tono
più scuro: l'inchiostro nei temi chiari, la carta in quelli scuri.

## scuro

| tono | token | colore |
|---|---|---|
| carta | --carta | #20211c |
| inchiostro | --inchiostro | #e7e7e4 |
| cifre sull'ambra | --su-ambra | var(--inchiostro) |
| parola sull'avvio | --su-avvio | var(--carta) |
| inchiostro tenue | --inchiostro-2 | #9e9e9b |
| etichette | --grigio | var(--inchiostro-2) |
| muto | --muto | #7f7f7b |
| filo | --filo | #3b3b38 |
| filo tenue | --filo-2 | #33332f |
| vetro | --vetro | #2d2e28 |
| spento | --spento | #373733 |
| grana della carta | --retino | #393936 |

## alba

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #a8c8dd |
| tessuti | --piano-tessuti | #f1b5ad |
| effetti | --piano-effetti | #e4c5c7 |
| banco | --piano-banco | #c2c8bd |
| deriva | --piano-deriva | var(--piano-tessuti) |
| influenze | --piano-influenze | var(--piano-gocce) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #e7ede4 |
| vetro | --vetro | #f1f5ef |
| inchiostro | --inchiostro | #132a37 |
| inchiostro tenue | --inchiostro-2 | #244658 |
| etichette | --grigio | #4e585b |
| muto | --muto | #6d7474 |
| filo | --filo | #808685 |
| spento | --spento | #939996 |
| filo tenue | --filo-2 | #9fa5a1 |
| cifre sull'ambra | --su-ambra | var(--carta) |
| parola sull'avvio | --su-avvio | var(--inchiostro) |
| grana della carta | --retino | #c4cac3 |

## meriggio

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #44687c |
| tessuti | --piano-tessuti | #466e7c |
| effetti | --piano-effetti | #afc7d8 |
| banco | --piano-banco | #afc8d2 |
| deriva | --piano-deriva | var(--piano-banco) |
| influenze | --piano-influenze | var(--piano-effetti) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #f7f6f3 |
| vetro | --vetro | #eeedeb |
| inchiostro | --inchiostro | #1c2a32 |
| inchiostro tenue | --inchiostro-2 | #37434a |
| etichette | --grigio | #4d585e |
| muto | --muto | #6c7479 |
| filo | --filo | #7f878a |
| spento | --spento | #93999b |
| filo tenue | --filo-2 | #a0a5a7 |
| accento | --ambra | #d4567f |
| cifre sull'accento | --su-ambra | var(--carta) |
| parola sull'avvio | --su-avvio | var(--inchiostro) |
| grana della carta | --retino | #d1d3d2 |

I due quadranti sono scuri e ci si disegna sopra in bianco: questa è la seconda
scala, quella che parte dal bianco invece che dall'inchiostro. Vale solo dentro
i piani dei due cerchi — negli altri dieci temi questi token valgono quelli di
sempre e non si vedono.

| tono sul piano scuro | token | colore |
|---|---|---|
| inchiostro | --su-piano | #ffffff |
| inchiostro tenue | --su-piano-2 | #dfe6e8 |
| etichette | --su-piano-grigio | #bcc9cf |
| muto | --su-piano-muto | #a1b4bc |
| filo | --su-piano-filo | #8ba3ac |
| spento | --su-piano-spento | #7c97a2 |
| filo tenue | --su-piano-filo-2 | #718f9a |
| accento | --su-piano-ambra | #ea9cb0 |

## crepuscolo

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #14494c |
| tessuti | --piano-tessuti | #633225 |
| effetti | --piano-effetti | #34472d |
| banco | --piano-banco | #263a3c |
| deriva | --piano-deriva | #632330 |

| tono | token | colore |
|---|---|---|
| carta | --carta | #23191a |
| vetro | --vetro | #342b28 |
| inchiostro | --inchiostro | #fbe8d1 |
| inchiostro tenue | --inchiostro-2 | #d3c2af |
| etichette | --grigio | #b8a999 |
| muto | --muto | #9f9283 |
| filo | --filo | #8b7f73 |
| spento | --spento | #7e7367 |
| filo tenue | --filo-2 | #766c61 |
| cifre sull'ambra | --su-ambra | var(--inchiostro) |
| parola sull'avvio | --su-avvio | var(--carta) |
| grana della carta | --retino | #3f3732 |

## primavera

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #e8bbc0 |
| tessuti | --piano-tessuti | #eadda2 |
| effetti | --piano-effetti | #e2bbaf |
| banco | --piano-banco | #c3c5b3 |
| deriva | --piano-deriva | var(--piano-tessuti) |
| influenze | --piano-influenze | var(--piano-gocce) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #fde9eb |
| vetro | --vetro | #fef4f5 |
| inchiostro | --inchiostro | #27291b |
| inchiostro tenue | --inchiostro-2 | #41442e |
| etichette | --grigio | #5a5550 |
| muto | --muto | #7a716f |
| filo | --filo | #8d8281 |
| spento | --spento | #a19594 |
| filo tenue | --filo-2 | #aea1a1 |
| cifre sull'ambra | --su-ambra | var(--carta) |
| parola sull'avvio | --su-avvio | var(--inchiostro) |
| grana della carta | --retino | #d7c6c8 |

## mietitura

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #a4ccc6 |
| tessuti | --piano-tessuti | #f0d7a9 |
| effetti | --piano-effetti | #f4b5a0 |
| banco | --piano-banco | #c2c6ad |
| deriva | --piano-deriva | var(--piano-tessuti) |
| influenze | --piano-influenze | var(--piano-gocce) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #f9ecd7 |
| vetro | --vetro | #fcf5ec |
| inchiostro | --inchiostro | #132c2c |
| inchiostro tenue | --inchiostro-2 | #224848 |
| etichette | --grigio | #535751 |
| muto | --muto | #75746a |
| filo | --filo | #89857a |
| spento | --spento | #9d988a |
| filo tenue | --filo-2 | #aaa495 |
| cifre sull'ambra | --su-ambra | var(--carta) |
| parola sull'avvio | --su-avvio | var(--inchiostro) |
| grana della carta | --retino | #d4c9b8 |

## estate

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #b4c8c6 |
| tessuti | --piano-tessuti | #ffc68d |
| effetti | --piano-effetti | #ffaf94 |
| banco | --piano-banco | #ccc3aa |
| deriva | --piano-deriva | var(--piano-tessuti) |
| influenze | --piano-influenze | var(--piano-gocce) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #f0ebdc |
| vetro | --vetro | #f6f3eb |
| inchiostro | --inchiostro | #1d2a2a |
| inchiostro tenue | --inchiostro-2 | #324646 |
| etichette | --grigio | #535551 |
| muto | --muto | #72736c |
| filo | --filo | #85847c |
| spento | --spento | #99978d |
| filo tenue | --filo-2 | #a6a399 |
| cifre sull'ambra | --su-ambra | var(--carta) |
| parola sull'avvio | --su-avvio | var(--inchiostro) |
| grana della carta | --retino | #ccc8bc |

## autunno

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #4a385b |
| tessuti | --piano-tessuti | #5b3805 |
| effetti | --piano-effetti | #653125 |
| banco | --piano-banco | #3d383a |
| deriva | --piano-deriva | var(--piano-tessuti) |
| influenze | --piano-influenze | var(--piano-gocce) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #201a1c |
| vetro | --vetro | #322b2a |
| inchiostro | --inchiostro | #fee7d2 |
| inchiostro tenue | --inchiostro-2 | #d2bead |
| etichette | --grigio | #b7a597 |
| muto | --muto | #9d8e82 |
| filo | --filo | #8a7d71 |
| spento | --spento | #7c7066 |
| filo tenue | --filo-2 | #756960 |
| cifre sull'ambra | --su-ambra | var(--inchiostro) |
| parola sull'avvio | --su-avvio | var(--carta) |
| grana della carta | --retino | #3e3734 |

## novembre

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #2f464c |
| tessuti | --piano-tessuti | #513e33 |
| effetti | --piano-effetti | #722712 |
| banco | --piano-banco | #373830 |
| deriva | --piano-deriva | var(--piano-tessuti) |
| influenze | --piano-influenze | var(--piano-gocce) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #1b1c17 |
| vetro | --vetro | #2f2d28 |
| inchiostro | --inchiostro | #fae7df |
| inchiostro tenue | --inchiostro-2 | #d3c3bc |
| etichette | --grigio | #b7a9a3 |
| muto | --muto | #9d928c |
| filo | --filo | #8a807a |
| spento | --spento | #7c736e |
| filo tenue | --filo-2 | #756c68 |
| cifre sull'ambra | --su-ambra | var(--inchiostro) |
| parola sull'avvio | --su-avvio | var(--carta) |
| grana della carta | --retino | #3b3834 |

## inverno - default

| pannello | token | colore |
|---|---|---|
| gocce | --piano-gocce | #2d4554 |
| tessuti | --piano-tessuti | #732a28 |
| effetti | --piano-effetti | #2d4832 |
| banco | --piano-banco | #30383a |
| deriva | --piano-deriva | var(--piano-tessuti) |
| influenze | --piano-influenze | var(--piano-gocce) |

| tono | token | colore |
|---|---|---|
| carta | --carta | #111b1d |
| vetro | --vetro | #252c2c |
| inchiostro | --inchiostro | #e4f1e5 |
| inchiostro tenue | --inchiostro-2 | #bdc8bf |
| etichette | --grigio | #a4afa6 |
| muto | --muto | #8d968e |
| filo | --filo | #7b837d |
| spento | --spento | #6f7771 |
| filo tenue | --filo-2 | #686f6a |
| cifre sull'ambra | --su-ambra | var(--inchiostro) |
| parola sull'avvio | --su-avvio | var(--carta) |
| grana della carta | --retino | #323837 |
