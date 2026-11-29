// Mese in cui si aprono le caselle. ATTENZIONE: in JavaScript i mesi
// partono da 0, quindi 0 = gennaio, 10 = novembre, 11 = dicembre.
// Per fare prove a novembre mettere 10, e rimettere 11 prima di pubblicare.
const MESE_AVVENTO = 11;

// PER LE PROVE: fa finta che oggi sia questo giorno del mese MESE_AVVENTO.
// Esempio: 15 -> dall'1 al 14 apribili, il 15 brilla, dal 16 bloccate.
// IMPORTANTE: rimettere null prima di pubblicare, così usa la data vera.
const GIORNO_PROVA = null;

document.addEventListener("DOMContentLoaded", () => {
    const template = document.getElementById('card-template');
    const container = document.getElementById('container');
    function getYouTubeId(url) {
        const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
        // (prima qui c'era console.log(match[1]): se il link non era valido
        // "match" era null e la pagina si bloccava con un errore)
        return match ? match[1] : null;
    }
    const days = [
    {
        day: 1,
        type: "story",
        image: "assets/01-storia.png",
        text: "Il nostro viaggio di attesa del Natale inizia con...la storia di un Balletto Magico",
        link: "",
        download: "pdf/01-storia.pdf",
        audio: ""
    },
    {
        day: 2,
        type: "test",
        image: "assets/02-ballerina.png", 
        text: "Completa il test per scoprire che stile hai!",
        link: "",
        download: "pdf/02-TEST-stile ballerina.pdf", // mancava 02- nel nome del file
        audio: ""
    },
    {
        day: 3,
        type: "coloring",
        image: "assets/03-colora.png",
        text: "Ecco il nostro amico Schiaccianoci. Coloralo per decorare, da regalare o farne un segnalibro che ti accompagni nella lettura!",
        link: "",
        download: "pdf/03-colora.pdf", // Ti ho raddrizzato il file, cosi compare diritto
        audio: ""
    },
    {
        day: 4,
        type: "curiosity",
        image: "assets/04-curiosita.png", 
        text: "…momento…CURIOSITA'! Conosciamo meglio la danza classica e la danza moderna",
        link: "",
        download: "pdf/04-curiosita CLASSICA.pdf", // anche qui mancava il numero 04- all'inizio dei files
        download2: "pdf/04-curiosita MODERNA.pdf", // due PDF: serve un campo in più
        audio: ""
    },
    {
        day: 5,
        type: "story",
        image: "assets/05-bussel.png", 
        text: "E oggi scopriamo una ballerina, che in un certo senso, è vicina a noi.",
        link: "",
        download: "pdf/05-Storia BUSSEL.pdf", // anche qui mancava il numero 05- all'inizio del file
        audio: ""
    },
    {
        day: 6,
        type: "recipe",
        image: "assets/06-ricetta.png",
        text: "Per una dolce attesa…ci vuole una dolce ricetta!",
        link: "",
        download: "pdf/06-ricetta-stampini.pdf",
        audio: ""
    },
    {
        day: 7,
        type: "craft",
        image: "",
        text: "Crea l'origami della ballerina",
        link: "https://www.youtube.com/watch?v=BmVtxeNJLhA",
        download: "",
        audio: ""
    },
    {
        day: 8,
        type: "test",
        image: "assets/08-ballerinese.png",
        text: "Oggi…tutti a scuola a imparare il \"BALLERINESE\"",
        link: "",
        download: "pdf/08-TEST-ballerinese.pdf", // mancava 08-
        audio: ""
    },
    {
        day: 9,
        type: "video",
        image: "",
        text: "Mettetevi comodi…arriva la neve!",
        link: "https://www.youtube.com/watch?v=fLKhWl3tEkk&list=RDfLKhWl3tEkk&start_radio=1",
        download: "",
        audio: ""
    },
    {
        day: 10,
        type: "curiosity",
        image: "assets/10-hiphop.png",
        text: "…CURIOSITA'! Sei pronto a scoprire dove nasce il mondo dell'HIP HOP?",
        link: "",
        download: "pdf/10-curiosita HIPHOP.pdf", // mancava 10-
        audio: ""
    },
    {
        day: 11,
        type: "video",
        image: "",
        text: "…mettetevi comodi, ascoltate questo brano …vi ricorda una storia di balletto? Quale?",
        link: "https://youtu.be/nAI_xI9wQnE?si=jFmjpJ9uwctn1Skp", 
        download: "", // avevi tralasciato il download, se non lo metti sotto tu testi se != '' ma essendo undefined ti metteva il pulsante per il download
        audio: ""
    },
    {
        day: 12,
        type: "test",
        image: "assets/12-eroina.png", 
        text: "Ecco un altro test per scoprire quale personaggio ti rappresenta di più!",
        link: "",
        download: "pdf/12-TEST-ballerina sei.pdf", // mancava 12-
        audio: ""
    },
    {
        day: 13,
        type: "recipe",
        image: "assets/13-ricetta.png",
        text: "Ecco una dolce ricetta che arriva direttamente dal Paese dei Dolci",
        link: "",
        download: "pdf/13-ricetta2.pdf",
        audio: ""
    },
    {
        day: 14,
        type: "checklist",
        image: "assets/14-borsone.png", 
        text: "Oggi… CHECK BORSONE: TUTTO PRONTO!?",
        link: "",
        download: "pdf/14-Checklist Borsone Perfetto.pdf", // mancava 14-
        audio: ""
    },
    {
        day: 15,
        type: "test",
        image: "assets/15-cuore.png",
        text: "Cosa provi, e cosa ti fa battere il cuore quando balli?",
        link: "",
        download: "pdf/15-Scheda Cosa Mi Fa Battere il Cuore.pdf", // mancava 15-
        audio: ""
    },
    {
        day: 16,
        type: "curiosity",
        image: "", 
        text: "…e con CURIOSITA' scopriamo il Tip Tap!",
        link: "https://www.youtube.com/watch?v=pyMU8O2B2Vs",
        download: "pdf/16-curiosita TIPTAP.pdf", // mancava 16-
        audio: ""
    },
    {
        day: 17,
        type: "video",
        image: "",
        text: "Ecco la variazione della FATA CONFETTO tutta da guardare e imparare. Provaci anche tu!",
        link: "https://www.youtube.com/watch?v=zV1qLYukTH8&list=RDzV1qLYukTH8&start_radio=1",
        download: "",
        audio: ""
    },
    {
        day: 18,
        type: "music",
        image: "assets/18-fata.png",
        text: "…cosa succederebbe se la FATA CONFETTO cambiasse stile? Ascolta e scatenati in questo MASHUP",
        link: "",
        download: "",
        //audio: "18-mashup.mp3" // ? metti il nome vero della traccia
        audio: "audio/18-The Nutcracker REMIX.mp3"
    },
    {
        day: 19,
        type: "craft",
        image: "assets/19-biglietto.png",
        text: "Un piccolo pensiero da dare a chi vuoi bene",
        link: "",
        download: "pdf/19-biglietto.pdf",
        audio: ""
    },
    {
        day: 20,
        type: "curiosity",
        image: "assets/20-curiosita.png", 
        text: "…momento…CURIOSITA'! Conosciamo e impariamo a fare JAZZ!",
        link: "https://www.youtube.com/watch?v=K_7oxKShjLY",
        download: "pdf/20-curiosita JAZZ.pdf", // mancava 20-
        audio: ""
    },
    {
        day: 21,
        type: "test",
        image: "assets/21-sala.png", 
        text: "Oggi tocca alla ballerina in sala!", // ? nel foglio non c'è testo
        link: "",
        download: "pdf/21-TEST-ballerina in sala.pdf", // c'era uno spazio di troppo nel nome
        audio: ""
    },
    {
        day: 22,
        type: "curiosity",
        image: "assets/22-contemporanea.png", 
        text: "…e infine è il momento della danza CONTEMPORANEA….CURIOSITAAAAAA'!",
        link: "",
        download: "pdf/22-curiosita CONTEMPORANEA.pdf",
        audio: ""
    },
    {
        day: 23,
        type: "test",
        image: "assets/23-palco.png", 
        text: "Oggi la ballerina va sul palco!", // ? nel foglio non c'è testo
        link: "",
        download: "pdf/23-TEST-ballerina sul palco.pdf", // c'era un spazio di troppo nel nome del file
        audio: ""
    },
    {
        day: 24,
        type: "theatre",
        image: "assets/24-teatro.png",
        text: "Ultimo giorno di attesa…scegli tu una musica, segui le indicazioni e inventa tu un balletto da far vedere a tutti durante le feste",
        link: "",
        download: "pdf/24-Scheda FINALE.pdf", // il file ha "Scheda" minuscolo: sui server le maiuscole contano
        audio: ""
    },
    {
        day: 25,
        type: "video",
        image: "",
        text: "BUON NATALE! e buona visione del balletto con tutta la famiglia",
        link: "https://www.youtube.com/watch?v=ya4DasxL47g", // "https://www.youtube.com/watch?v=ya4DasxL47g&list=RDya4DasxL47g&start_radio=1",
        download: "",
        audio: ""
    }
]
    
    const quiz = {
        title: "Che ballerina sei a Natale?",
        questions: [
            {
                q: "",
                ans: [
                    {text: ""},
                    {text: ""},
                    {text: ""}
                ]
            }
        ],
        results: {
            a: {text: ""},
            b: {text: ""},
            c: {text: ""}
        }
    };
    
    // Ti manca di salvare lo stato dei giorni aperti, non avendo il backend, puoi usare localStorage per salvare i giorni aperti. Ecco un esempio di come potresti fare:
    // Salva i giorni aperti in localStorage (il localStorage è un oggetto che permette di salvare dati nel browser dell'utente)
    // nel localStorage puoi salvare un array di numeri che rappresentano i giorni aperti, ad esempio: [1, 2, 3] significa che i giorni 1, 2 e 3 sono stati aperti.
    // usiamo JSON.parse perche nel localStorage i dati vengono salvati come stringhe, quindi dobbiamo convertirli in array.
    // la parte finale || [] serve a dire che se non ci sono giorni aperti salvati, allora l'array sarà vuoto.

    // RESET: se nell'indirizzo c'è "reset" (es. index.html?reset oppure ?reset=1)
    // cancello i giorni salvati, così tutte le caselle ripartono chiuse.
    // URLSearchParams legge i parametri dopo il "?"; has() dice se c'è quel nome.
    const parametri = new URLSearchParams(window.location.search);
    if (parametri.has('reset')) {
        localStorage.removeItem('openDays');
        // tolgo "reset" dall'indirizzo (senza ricaricare la pagina):
        // così se poi si ricarica, le caselle aperte non vengono richiuse di nuovo
        parametri.delete('reset');
        const resto = parametri.toString();
        history.replaceState(null, '', window.location.pathname + (resto ? '?' + resto : ''));
    }

    const openDays = JSON.parse(localStorage.getItem('openDays')) || [];


    // data di oggi (calcolata prima del ciclo: serve per sapere quali giorni sono bloccati)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // se stiamo facendo una prova, sostituisco la data vera con quella finta
    // (setMonth cambia mese e giorno insieme, l'anno resta quello attuale)
    if (GIORNO_PROVA !== null) {
        today.setMonth(MESE_AVVENTO, GIORNO_PROVA);
    }

    for(let i = 1; i <= 25; i++){
        const d = days[i - 1];
        const clone = template.content.cloneNode(true);
        const dayBox = clone.querySelector('.day-box');
        const numberSpan = clone.querySelector('.card-number');
        const back = clone.querySelector('.card-back');
        dayBox.setAttribute('data-day', i);
        numberSpan.textContent = i;

        // il 25 resta da solo sull'ultima riga: gli do una classe
        // così nel CSS possiamo limitarne la grandezza (vedi .card-container.natale)
        if (i === 25) {
            clone.querySelector('.card-container').classList.add('natale');
        }

        // Aggiungi la classe 'is-flipped' se il giorno è già aperto
        if (openDays.includes(i)) {
            dayBox.classList.add('is-flipped');
        } 
        // Aggiungi un event listener per aprire il giorno
        dayBox.addEventListener('click', () => {
            dayBox.classList.toggle('is-flipped');
            // Aggiorna la lista dei giorni aperti in localStorage
            if (dayBox.classList.contains('is-flipped')) {
                // conteggio: quale casella è stata aperta (vedi conta.js)
                if (window.contaAvvento) window.contaAvvento.casella(i);
                // aggiorno l'array openDays solo se il giorno non è già presente
                if (!openDays.includes(i))
                    openDays.push(i);
            } else {
                // rimuovo il giorno dall'array openDays
                // uso indexOf per trovare l'indice dell'elemento da rimuovere
                const index = openDays.indexOf(i);
                if (index > -1) {
                    // uso splice per rimuovere l'elemento dall'array tramite l'indice trovato
                    openDays.splice(index, 1);
                }
            }
            // Salvo l'array aggiornato in localStorage
            localStorage.setItem('openDays', JSON.stringify(openDays));
        });
        
        container.appendChild(clone);

        // GIORNO BLOCCATO: non costruisco il retro della carta (testo, immagini,
        // video...). Così il browser non scarica niente di quel giorno finché non
        // arriva la sua data; dal giorno dopo le sue immagini restano in cache.
        // "continue" salta il resto del ciclo e passa al giorno successivo.
        const dataCasella = new Date(today.getFullYear(), MESE_AVVENTO, i);
        if (dataCasella > today) {
            // se era salvato come aperto (es. dopo una prova), lo mostro chiuso
            dayBox.classList.remove('is-flipped', 'alreadyflipped');
            continue;
        }
        const content = document.createElement("div");
        content.className = "cont";
        content.innerHTML=`<h2 class="text">${d.text}</h2>`;
        back.appendChild(content);
        if(d.image!=""){
            const img = document.createElement("img");
            // "lazy": il browser scarica l'immagine solo quando la carta
            // si avvicina alla parte visibile della pagina (va messo PRIMA di src)
            img.loading = "lazy";
            img.src = d.image;
            img.className = "image"
            // se il file dell'immagine non esiste (o non si carica), la tolgo:
            // meglio nessuna immagine che l'icona dell'immagine rotta
            img.onerror = () => img.remove();
            content.appendChild(img);
        }
        if(d.download!=""){
            const icon = document.createElement("img");
            icon.src = "assets/icon-download.png";
            icon.className = "logo-download";
            const a = document.createElement("a");
            // d.pdf non esiste si chiama d.download
            // a.href = d.pdf;
            a.href = d.download;
            a.download = d.text + ".pdf";  
            a.addEventListener('click', (e) => e.stopPropagation());
            back.appendChild(a);
            a.appendChild(icon);
        };
        if (d.audio != "") {
            const player = new Audio(d.audio);
            player.preload = "none";

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "audio-btn";
            btn.innerHTML = '<img src="assets/play.svg" alt="audio">'; // ti ho cambiato la immagine con il play  

            btn.addEventListener("click", (evt) => {
                evt.stopPropagation() // ti ho aggiunto cosi non si chiude se fai click sull'icona, ti ho cancellato sotto perche lo avevi messo sbagliato
                if (player.paused) {
                    player.play();
                    btn.innerHTML = '<img src="assets/stop.svg" alt="audio">';
                } else {
                    btn.innerHTML = '<img src="assets/play.svg" alt="audio">';
                    player.pause();
                }
                // btn.addEventListener('click', (e) => e.stopPropagation()); // questo non va bene, ogni volta che premi aggiungi un listener click che poi si sofrappongono e non partono.
            });
            back.appendChild(btn);
        }
        if (d.link != "") {
            const videoId = getYouTubeId(d.link);

            if (videoId) {
                // Al posto del video incorporato (troppo piccolo nella carta)
                // mostro la copertina con il play: cliccando, il video parte
                // GRANDE sopra la pagina (vedi apriVideo più sotto).
                // È un link a YouTube: se il JavaScript del video non funzionasse,
                // il click aprirebbe comunque YouTube in una nuova scheda.
                const wrapper = document.createElement("a");
                wrapper.className = "video-wrapper";
                wrapper.href = d.link;
                wrapper.target = "_blank";
                wrapper.rel = "noopener";

                // YouTube pubblica la copertina di ogni video a un indirizzo fisso.
                // "maxresdefault" è quella grande; se manca, si passa a "hqdefault".
                const copertina = document.createElement("img");
                copertina.loading = "lazy"; // come per le immagini: solo quando serve
                copertina.src = "https://img.youtube.com/vi/" + videoId + "/maxresdefault.jpg";
                copertina.alt = "Guarda il video";
                copertina.onerror = function () {
                    copertina.onerror = null; // evita di riprovare all'infinito
                    copertina.src = "https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg";
                };

                // il cerchio rosso con il triangolo del play
                const play = document.createElement("span");
                play.className = "video-play";
                play.textContent = "▶";

                wrapper.appendChild(copertina);
                wrapper.appendChild(play);

                wrapper.addEventListener("click", (e) => {
                    e.preventDefault();   // niente nuova scheda
                    e.stopPropagation();  // così la carta non si richiude
                    apriVideo(videoId, d.link);
                });

                content.appendChild(wrapper);
            }
        }
    }


    //const openedDaysFromBackend = [?];
    const dayBoxes = document.querySelectorAll('.day-box');

    dayBoxes.forEach(box =>{ 

        const dayNum = parseInt(box.getAttribute('data-day'));

        // data della casella: giorno "dayNum" del mese MESE_AVVENTO (vedi in cima al file)
        const boxDate = new Date(today.getFullYear(), MESE_AVVENTO, dayNum);
        boxDate.setHours(0, 0, 0, 0);

        if(boxDate.getTime() === today.getTime()){
            box.classList.add('today');
            box.classList.add('selected')
        }
        else if(boxDate > today){
            box.classList.add('locked')
        }
        else{
            /*if(openedDaysFromBackend.includes(dayNum)){
                box.classList.add('open');
            }
            else{
                box.classList.add('closed');
            }*/
           box.classList.add('closed');
        }
    });


    /* ----------------------------------------------------------
       VIDEO GRANDE SOPRA LA PAGINA ("overlay")

       Usiamo il player ufficiale di YouTube (la "IFrame API"):
       rispetto a un semplice <iframe> ci avvisa se un video
       non si può vedere fuori da YouTube (lo decide chi l'ha
       caricato). In quel caso mostriamo un pulsante per
       guardarlo direttamente su YouTube.
       ---------------------------------------------------------- */

    const videoOverlay = document.getElementById("video-overlay");
    const videoRiquadro = document.getElementById("video-riquadro");
    const videoErrore = document.getElementById("video-errore");
    const videoSuYouTube = document.getElementById("video-su-youtube");

    // il player di YouTube in uso (null = nessun video aperto)
    let playerVideo = null;

    // la libreria di YouTube la carico solo la prima volta che serve
    let libreriaYouTubeRichiesta = false;

    // NB: questa è una "function" normale e non una funzione freccia,
    // così si può usare anche più in alto nel codice (nel ciclo delle carte)
    function apriVideo(idVideo, link) {
        // preparo il pulsante di riserva (usato solo se il video è bloccato)
        videoSuYouTube.href = link;
        videoErrore.classList.remove("visibile");

        // il player di YouTube SOSTITUISCE l'elemento che gli diamo con il suo
        // <iframe>: per questo ogni volta creo un <div> nuovo dove "attaccarlo"
        const posto = document.createElement("div");
        posto.id = "video-player";
        videoRiquadro.prepend(posto); // prepend = mettilo come primo figlio

        videoOverlay.classList.add("visibile");

        // la libreria di YouTube è già pronta? creo subito il player.
        // Altrimenti la carico: quando sarà pronta YouTube chiamerà da solo
        // la funzione window.onYouTubeIframeAPIReady (nome deciso da YouTube).
        if (window.YT && window.YT.Player) {
            creaPlayer(idVideo);
        } else {
            window.onYouTubeIframeAPIReady = () => creaPlayer(idVideo);
            if (!libreriaYouTubeRichiesta) {
                libreriaYouTubeRichiesta = true;
                const script = document.createElement("script");
                script.src = "https://www.youtube.com/iframe_api";
                document.head.appendChild(script);
            }
        }
    }

    function creaPlayer(idVideo) {
        // se nel frattempo l'overlay è stato chiuso, non faccio niente
        if (!videoOverlay.classList.contains("visibile")) {
            return;
        }

        playerVideo = new YT.Player("video-player", {
            videoId: idVideo,
            width: "100%",
            height: "100%",
            playerVars: {
                autoplay: 1,    // parte subito
                rel: 0,         // a fine video suggerisce solo video dello stesso canale
                playsinline: 1  // su iPhone resta nella pagina invece di andare a tutto schermo
            },
            events: {
                // chiamata da YouTube se il video non si può riprodurre qui
                // (bloccato dal proprietario, rimosso, pagina aperta come file, ...)
                onError: () => videoErrore.classList.add("visibile")
            }
        });
    }

    function chiudiVideo() {
        videoOverlay.classList.remove("visibile");

        // destroy() ferma il video e toglie il player dalla pagina
        if (playerVideo) {
            playerVideo.destroy();
            playerVideo = null;
        }
        // tolgo anche l'eventuale <div> rimasto (se il player non era ancora partito)
        const posto = document.getElementById("video-player");
        if (posto) {
            posto.remove();
        }
    }

    // si chiude con: la X, un click fuori dal video, il tasto Esc
    document.getElementById("video-chiudi").addEventListener("click", chiudiVideo);

    videoOverlay.addEventListener("click", (e) => {
        // e.target è l'elemento cliccato: se è lo sfondo scuro chiudo
        if (e.target === videoOverlay) {
            chiudiVideo();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && videoOverlay.classList.contains("visibile")) {
            chiudiVideo();
        }
    });
});
