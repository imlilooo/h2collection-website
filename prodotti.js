// ─────────────────────────────────────────────────────────────
// ELENCO CAPI DELLA COLLEZIONE
// Per aggiungere un capo: copia una riga e cambia i valori.
//  - id:         nome breve per il link (minuscolo, con trattini)
//  - nome:       nome che appare sul sito
//  - descrizione: (facoltativa) frase breve sotto il nome
//  - categorie:  una o più tra pantaloni capispalla tailleurs top maglieria abiti
//  - foto:       file in images/products/ — la PRIMA è quella in griglia
//                (ghost mannequin), la seconda appare passando col mouse.
//                Le foto del servizio stanno in images/carousel/ e si
//                scrivono "../carousel/carousel-NN-desktop.webp"
// ─────────────────────────────────────────────────────────────
var PRODOTTI = [
  { id: "abito-camicia-floreale", nome: "Abito camicia floreale", categorie: "abiti", foto: ["Abito_camicia_floreale.webp"] },
  { id: "maxi-dress-floreale", nome: "Maxi dress floreale", categorie: "abiti", foto: ["Maxi_dress_floreale.webp", "../carousel/carousel-35-desktop.webp"] },
  { id: "pantaloni-balloon", nome: "Pantaloni balloon", categorie: "pantaloni", foto: ["Pantaloni_balloon.webp"] },
  { id: "pantapalazzo", nome: "Pantapalazzo", categorie: "pantaloni", foto: ["Pantapalazzo.webp", "../carousel/carousel-22-desktop.webp"] },
  { id: "muse", nome: "Muse", descrizione: "Blazer monopetto con tre tasche a patta", categorie: "capispalla", foto: ["Muse.webp", "Muse_modella_1.webp"] },
  { id: "pantalone-con-gamba-ampia", nome: "Pantalone con gamba ampia", descrizione: "Vita alta e gamba ampia", categorie: "pantaloni", foto: ["Pantalone_gamba_ampia.webp", "Muse_tailleur_modella.webp"] },
  { id: "giacca-in-pelle", nome: "Giacca in pelle", categorie: "capispalla", foto: ["Giacca_in_pelle.webp", "../carousel/carousel-34-desktop.webp"] },
  { id: "giacca-in-pelle-con-collo-alto", nome: "Giacca in pelle con collo alto", categorie: "capispalla", foto: ["Giacca_in_pelle_con_collo_alto.webp"] },
  { id: "tailleur", nome: "Tailleur", categorie: "tailleurs", foto: ["Tailleur.webp", "../carousel/carousel-36-desktop.webp"] },
  { id: "completo-in-velluto-a-costine", nome: "Completo in velluto a costine", categorie: "tailleurs", foto: ["Completo_in_velluto_a_costine.webp", "../carousel/carousel-11-desktop.webp"] },
  { id: "margot", nome: "Margot", descrizione: "Cardigan girocollo, bottoni rivestiti e coulisse in vita", categorie: "maglieria top", foto: ["Cardigan_con_bottoni_rivestiti_still.webp", "Cardigan_con_bottoni_rivestiti.webp", "../carousel/carousel-20-desktop.webp"] },
  { id: "cherie", nome: "Cherie", descrizione: "Scollo a V, profili a contrasto e taschini bordati a catena", categorie: "maglieria top", foto: ["Cardigan_con_tasche_still.webp", "Cardigan_con_tasche.webp", "../carousel/carousel-37-desktop.webp"] },
  { id: "nora", nome: "Nora", descrizione: "Coste verticali, manica ampia e polsino lungo", categorie: "maglieria top", foto: ["Maglione_con_manica_scesa_still.webp", "Maglione_con_manica_scesa.webp", "../carousel/carousel-06-desktop.webp"] },
  { id: "ines", nome: "Ines", descrizione: "Polo a coste sottili con bottoncini rivestiti", categorie: "maglieria top", foto: ["Polo_in_maglia_still.webp", "Polo_in_maglia.webp"] },
  { id: "lou", nome: "Lou", descrizione: "Smanicato con drappeggio laterale e bottoni gioiello", categorie: "maglieria top", foto: ["Top_in_maglia_con_bottoncini_still.webp", "Top_in_maglia_con_bottoncini.webp", "../carousel/carousel-33-desktop.webp"] },
  { id: "audrey", nome: "Audrey", descrizione: "Righe tono su tono, tasche applicate e polsi a balza", categorie: "maglieria top", foto: ["Cardigan_rigato_con_polsini_a_balza.webp", "Audrey_modella_1.webp", "../carousel/carousel-04-desktop.webp"] },
  { id: "olivia", nome: "Olivia", descrizione: "Scollo a V con piccolo ricamo di olive sul petto", categorie: "maglieria top", foto: ["Cardigan_scollo_a_V_con_ricamo.webp", "Olivia_modella_1.webp", "Olivia_dettaglio.webp", "../carousel/carousel-18-desktop.webp"] },
  { id: "grace", nome: "Grace", descrizione: "Collo alla coreana, vita segnata e peplo, bottoni dorati", categorie: "maglieria top", foto: ["Cardigan_peplum_con_bottoni_gioiello.webp", "Grace_modella_1.webp", "../carousel/carousel-39-desktop.webp"] },
  { id: "vera", nome: "Vera", descrizione: "Abbottonatura ondulata e grandi bottoni rivestiti", categorie: "maglieria top", foto: ["Cardigan_peplum_con_bottoni_rivestiti.webp", "Vera_modella_1.webp"] },
  { id: "dalia", nome: "Dalia", descrizione: "Gonna midi svasata a coste larghe", categorie: "maglieria", foto: ["Gonna_svasata_a_coste.webp", "Dalia_modella_1.webp", "../carousel/carousel-39-desktop.webp"] },
  { id: "alba", nome: "Alba", descrizione: "Longuette con finte patte abbottonate", categorie: "maglieria", foto: ["Gonna_longuette_in_maglia.webp", "Alba_modella_1.webp", "../carousel/carousel-38-desktop.webp"] },
  { id: "lea", nome: "Lea", descrizione: "A portafoglio, vita a coste e abbottonatura laterale", categorie: "maglieria top", foto: ["Cardigan_incrociato.webp", "Lea_modella_1.webp"] },
  { id: "lola", nome: "Lola", descrizione: "Manica a kimono, collana gioiello applicata e cintura in vita", categorie: "maglieria top", foto: ["Maglia_con_collana_gioiello_e_cintura.webp", "Lola_modella_1.webp"] },
  { id: "mia", nome: "Mia", descrizione: "Scollo quadro e arricciatura laterale con bottoni gioiello", categorie: "maglieria top", foto: ["Maglia_scollo_quadro_con_bottoni_gioiello.webp", "Mia_modella_1.webp", "../carousel/carousel-28-desktop.webp"] },
  { id: "nina", nome: "Nina", descrizione: "Lupetto con fiocco applicato sulla spalla", categorie: "maglieria top", foto: ["Maglia_collo_alto_con_fiocco.webp", "Nina_modella_1.webp"] },
  { id: "iris", nome: "Iris", descrizione: "Scollo a barchetta, manica ad aletta e drappeggio sui fianchi", categorie: "maglieria top", foto: ["Iris.webp", "Iris_modella_1.webp", "../carousel/carousel-30-desktop.webp"] },
  { id: "luna", nome: "Luna", descrizione: "Lupetto a coste sottili con fiocco sulla spalla", categorie: "maglieria top", foto: ["Luna.webp", "Luna_modella_1.webp"] },
  { id: "gigi", nome: "Gigi", descrizione: "Girocollo essenziale con bottone gioiello a cagnolino", categorie: "maglieria top", foto: ["Gigi.webp", "Gigi_modella_1.webp", "Gigi_dettaglio.webp"] },
  { id: "tuta-set", nome: "Tuta set", categorie: "pantaloni top", foto: ["Tuta_set.webp", "../carousel/carousel-14-desktop.webp"] },
];

// ─────────────────────────────────────────────────────────────
// FOTO DEL SERVIZIO (senza nome) mostrate in La Collezione
// dopo i capi. File in images/carousel/ (carousel-NN-mobile/desktop
// .webp e .jpg). Per spostare una foto cambia le sue categorie.
// ─────────────────────────────────────────────────────────────
var FOTO_COLLEZIONE = [
  // Le foto dello stesso look stanno insieme (si sfogliano nella stessa scheda).
  // Le foto di capi già presenti sopra sono aggiunte alle foto di quel capo.
  { n: ["21"], categorie: "abiti" },
  { n: ["01"], categorie: "abiti" },
  { n: ["03"], categorie: "capispalla" },
  { n: ["05"], categorie: "capispalla pantaloni" },
  { n: ["07"], categorie: "capispalla pantaloni" },
  { n: ["09"], categorie: "capispalla pantaloni" },
  { n: ["10"], categorie: "capispalla pantaloni" },
  { n: ["12"], categorie: "top pantaloni" },
  { n: ["13"], categorie: "capispalla pantaloni" },
  { n: ["15"], categorie: "abiti" },
  { n: ["16"], categorie: "abiti" },
  { n: ["17"], categorie: "top pantaloni" },
  { n: ["23"], categorie: "capispalla pantaloni" },
  { n: ["24"], categorie: "capispalla pantaloni" },
  { n: ["25"], categorie: "capispalla pantaloni" },
  { n: ["26", "27"], categorie: "top pantaloni" },
  { n: ["29"], categorie: "capispalla pantaloni" },
  { n: ["31"], categorie: "capispalla pantaloni" },
  { n: ["32"], categorie: "capispalla pantaloni" },
];
