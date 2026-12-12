/* ═══════════════════════════════════════════════════════════════════════
   gf-i18n.js — lingua del portale download (EN / IT / ES / FR / DE)

   1) Disegna il pulsante lingua (bandiera + codice) nell'header, a destra: desktop e mobile.
      Stesso popup, stesso stile e stessa chiave salvata (localStorage "globalfinds_lang") delle sottopagine del sito principale.
   2) Traduce tutto il testo della pagina (menu, schede, guide, popup, footer, attributi aria-label/placeholder/title,
      titolo e descrizione della pagina) con il dizionario DICT qui sotto. Il logo GLOBALFINDS non si traduce.
      L'inglese originale di ogni testo resta in memoria e si ripristina se si torna a EN.
   3) Il modale istruzioni Android mostra solo la lingua scelta (IT = testo italiano originale, le altre = versione inglese tradotta).

   Per aggiungere/cambiare una traduzione: modificare DICT (chiave = testo inglese con gli spazi ridotti a uno solo; valori = [IT, ES, FR, DE]).
══════════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';
    var KL = 'globalfinds_lang';
    var LANGS = [
        { code: 'EN', flag: '🇺🇸', name: 'English',  blk: '🇬🇧', blkName: 'ENGLISH' },
        { code: 'IT', flag: '🇮🇹', name: 'Italiano', blk: '🇮🇹', blkName: 'ITALIANO' },
        { code: 'ES', flag: '🇪🇸', name: 'Español',  blk: '🇪🇸', blkName: 'ESPAÑOL' },
        { code: 'FR', flag: '🇫🇷', name: 'Français', blk: '🇫🇷', blkName: 'FRANÇAIS' },
        { code: 'DE', flag: '🇩🇪', name: 'Deutsch',  blk: '🇩🇪', blkName: 'DEUTSCH' }
    ];
    var IDX = { IT: 0, ES: 1, FR: 2, DE: 3 };

    /* testo inglese (normalizzato) -> [IT, ES, FR, DE] */
    var DICT = {"Can't find what you want? ASK HERE ➥": ["Non trovi quello che cerchi? CHIEDI QUI ➥", "¿No encuentras lo que buscas? PREGUNTA AQUÍ ➥", "Vous ne trouvez pas ce que vous cherchez? DEMANDEZ ICI ➥", "Nicht gefunden? HIER FRAGEN ➥"], "Menu": ["Menu", "Menú", "Menu", "Menü"], "Home Page": ["Home Page", "Inicio", "Page d'accueil", "Startseite"], "Link Converter": ["Convertitore Link", "Convertidor de enlaces", "Convertisseur de liens", "Link-Konverter"], "Size Assistant": ["Assistente Taglie", "Asistente de tallas", "Assistant tailles", "Größen-Assistent"], "How to Buy": ["Come Comprare", "Cómo comprar", "Comment acheter", "Wie kaufen"], "Download The App": ["Scarica l'App", "Descargar la app", "Télécharger l'appli", "App herunterladen"], "Home": ["Home", "Inicio", "Accueil", "Startseite"], "Tools": ["Strumenti", "Herramientas", "Outils", "Werkzeuge"], "Convert any product link to any agent": ["Converti qualsiasi link di prodotto", "Convierte cualquier enlace de producto", "Convertissez n'importe quel lien produit", "Jeden Produkt-Link konvertieren"], "Find your perfect size easily": ["Trova la tua taglia perfetta", "Encuentra tu talla perfecta fácilmente", "Trouvez votre taille parfaite", "Finde deine perfekte Größe"], "Step-by-step buying guide": ["Guida passo-passo agli acquisti", "Guía de compra paso a paso", "Guide d'achat étape par étape", "Schritt-für-Schritt Kaufanleitung"], "Join the community group": ["Entra nel gruppo della community", "Únete al grupo de la comunidad", "Rejoignez le groupe de la communauté", "Tritt der Community-Gruppe bei"], "Ask for Finds": ["Chiedi un Find", "Pide un Find", "Demander un Find", "Find anfragen"], "Support & product requests": ["Supporto e richieste di prodotti", "Soporte y solicitudes de productos", "Support et demandes de produits", "Support & Produktanfragen"], "Open menu": ["Apri il menu", "Abrir menú", "Ouvrir le menu", "Menü öffnen"], "Close menu": ["Chiudi il menu", "Cerrar menú", "Fermer le menu", "Menü schließen"], "Main": ["Principale", "Principal", "Principal", "Hauptmenü"], "Mobile Navigation": ["Navigazione mobile", "Navegación móvil", "Navigation mobile", "Mobile Navigation"], "Tools menu": ["Menu strumenti", "Menú de herramientas", "Menu des outils", "Werkzeugmenü"], "Telegram menu": ["Menu Telegram", "Menú de Telegram", "Menu Telegram", "Telegram-Menü"], "Download the App | Global Finds": ["Scarica l'App | Global Finds", "Descarga la app | Global Finds", "Télécharger l'application | Global Finds", "App herunterladen | Global Finds"], "Install the Global Finds app on iOS and Android in a few taps. The best spreadsheet and finds for Mulebuy, CNFans, Hoobuy and Oopbuy.": ["Installa l'app Global Finds su iOS e Android in pochi tocchi. Il miglior spreadsheet e i migliori find per Mulebuy, CNFans, Hoobuy e Oopbuy.", "Instala la app de Global Finds en iOS y Android en unos pocos toques. La mejor hoja de cálculo y los mejores finds para Mulebuy, CNFans, Hoobuy y Oopbuy.", "Installez l'application Global Finds sur iOS et Android en quelques appuis. Le meilleur spreadsheet et les meilleurs finds pour Mulebuy, CNFans, Hoobuy et Oopbuy.", "Installiere die Global-Finds-App auf iOS und Android mit wenigen Fingertipps. Die beste Spreadsheet und die besten Finds für Mulebuy, CNFans, Hoobuy und Oopbuy."], "| CODE \"GLOBAL30\" ON SHIPPING FOR FREE COUPONS |": ["| CODICE \"GLOBAL30\" SULLA SPEDIZIONE PER COUPON GRATIS |", "| CÓDIGO \"GLOBAL30\" EN EL ENVÍO PARA CUPONES GRATIS |", "| CODE \"GLOBAL30\" SUR LA LIVRAISON POUR DES COUPONS GRATUITS |", "| CODE \"GLOBAL30\" BEIM VERSAND FÜR GRATIS-GUTSCHEINE |"], "Download the": ["Scarica l'", "Descarga la", "Télécharger l'", "Lade die"], "App": ["App", "App", "App", "App"], "APPLE SYSTEM": ["SISTEMA APPLE", "SISTEMA APPLE", "SYSTÈME APPLE", "APPLE-SYSTEM"], "GOOGLE SYSTEM": ["SISTEMA GOOGLE", "SISTEMA GOOGLE", "SYSTÈME GOOGLE", "GOOGLE-SYSTEM"], "INSTALL NOW": ["INSTALLA ORA", "INSTALAR AHORA", "INSTALLER MAINTENANT", "JETZT INSTALLIEREN"], "Back": ["Indietro", "Atrás", "Retour", "Zurück"], "Installation Guide": ["Guida all'installazione", "Guía de instalación", "Guide d'installation", "Installationsanleitung"], "Follow the steps in the video below": ["Segui i passaggi nel video qui sotto", "Sigue los pasos del vídeo de abajo", "Suivez les étapes de la vidéo ci-dessous", "Folge den Schritten im Video unten"], "Your browser does not support the video tag.": ["Il tuo browser non supporta il tag video.", "Tu navegador no admite la etiqueta de vídeo.", "Votre navigateur ne prend pas en charge la balise vidéo.", "Dein Browser unterstützt das Video-Tag nicht."], "Click the 3 dots at the bottom right.": ["Clicca sui 3 puntini in basso a destra.", "Haz clic en los 3 puntos de la parte inferior derecha.", "Cliquez sur les 3 points en bas à droite.", "Tippe unten rechts auf die 3 Punkte."], "Click share.": ["Clicca su Condividi.", "Haz clic en Compartir.", "Cliquez sur Partager.", "Tippe auf Teilen."], "Click the 3 dots again.": ["Clicca di nuovo sui 3 puntini.", "Haz clic de nuevo en los 3 puntos.", "Cliquez à nouveau sur les 3 points.", "Tippe erneut auf die 3 Punkte."], "Click \"Add to Home Screen\".": ["Clicca su \"Aggiungi alla schermata Home\".", "Haz clic en \"Añadir a pantalla de inicio\".", "Cliquez sur \"Sur l'écran d'accueil\".", "Tippe auf \"Zum Home-Bildschirm\"."], "Click Add.": ["Clicca su Aggiungi.", "Haz clic en Añadir.", "Cliquez sur Ajouter.", "Tippe auf Hinzufügen."], "Open and use the app.": ["Apri e usa l'app.", "Abre y usa la app.", "Ouvrez et utilisez l'application.", "Öffne die App und nutze sie."], "Enjoy the best & always updated spreadsheet!": ["Goditi il miglior spreadsheet, sempre aggiornato!", "¡Disfruta de la mejor hoja de cálculo, siempre actualizada!", "Profitez du meilleur spreadsheet, toujours à jour !", "Genieße die beste, immer aktuelle Spreadsheet!"], "Android Installation": ["Installazione Android", "Instalación en Android", "Installation sur Android", "Android-Installation"], "How to add to Home Screen": ["Come aggiungere alla schermata Home", "Cómo añadir a la pantalla de inicio", "Comment ajouter à l'écran d'accueil", "So fügst du die App zum Home-Bildschirm hinzu"], "Click the 3 dots (": ["Clicca sui 3 puntini (", "Haz clic en los 3 puntos (", "Cliquez sur les 3 points (", "Tippe in Chrome auf die 3 Punkte ("], ") in Chrome.": [") in Chrome.", ") en Chrome.", ") dans Chrome.", ")."], "Tap": ["Premi", "Pulsa", "Appuyez sur", "Tippe auf"], "\"Add to Home Screen\"": ["\"Aggiungi a schermata Home\"", "\"Añadir a pantalla de inicio\"", "\"Ajouter à l'écran d'accueil\"", "\"Zum Startbildschirm hinzufügen\""], "or": ["o", "o", "ou", "oder"], "\"Install App\"": ["\"Installa app\"", "\"Instalar aplicación\"", "\"Installer l'application\"", "\"App installieren\""], "Confirm and open the app from your home screen.": ["Conferma e apri l'app dalla tua schermata Home.", "Confirma y abre la app desde tu pantalla de inicio.", "Confirmez et ouvrez l'application depuis votre écran d'accueil.", "Bestätige und öffne die App auf deinem Home-Bildschirm."], "Got it!": ["Capito!", "¡Entendido!", "Compris !", "Verstanden!"], "© 2027 GLOBAL FINDS • ALL RIGHTS RESERVED": ["© 2027 GLOBAL FINDS • TUTTI I DIRITTI RISERVATI", "© 2027 GLOBAL FINDS • TODOS LOS DERECHOS RESERVADOS", "© 2027 GLOBAL FINDS • TOUS DROITS RÉSERVÉS", "© 2027 GLOBAL FINDS • ALLE RECHTE VORBEHALTEN"], "Install App": ["Installa", "Instalar", "Installer", "Installieren"], "Download App": ["Scarica l'app", "Descargar la app", "Télécharger l'appli", "App herunterladen"], "Close": ["Chiudi", "Cerrar", "Fermer", "Schließen"], "Best Finds": ["Best Finds", "Mejores Finds", "Meilleurs Finds", "Beste Finds"], "Android installation": ["Installazione Android", "Instalación en Android", "Installation sur Android", "Android-Installation"]};

    var J = {
        language: { EN: 'Language', IT: 'Lingua', ES: 'Idioma', FR: 'Langue', DE: 'Sprache' },
        close:    { EN: 'Close', IT: 'Chiudi', ES: 'Cerrar', FR: 'Fermer', DE: 'Schließen' },
        tail:     { EN: '', IT: '', ES: '', FR: '', DE: ' herunter' }   /* "Lade die App herunter" */
    };

    function store(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
    function lang() { var l = String(store(KL, 'EN')).toUpperCase(); return (l === 'EN' || IDX[l] !== undefined) ? l : 'EN'; }
    function langObj() { var l = lang(); for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === l) return LANGS[i]; return LANGS[0]; }
    function T(k) { var e = J[k]; return e ? (e[lang()] || e.EN) : k; }
    window.gfLang = lang;
    window.gfT = T;

    /* ───────── traduzione del DOM ───────── */
    var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
    var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, SVG: 1, svg: 1, CODE: 1 };
    var NOT = '#gf-lc-modal,[data-gf-pill],[data-no-i18n],.gm-brand-txt,.desktop-logo-center,.mobile-header-center';   /* logo e popup lingua non si traducono */
    var origText = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;
    var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

    function pick(key, l) { var e = DICT[key]; if (!e) return null; var v = e[IDX[l]]; return v || null; }
    function rewrap(o, tr, node) {
        var lead = o.match(/^\s*/)[0], trail = o.match(/\s*$/)[0], P = /^[,.;:!?)\]]/;
        if (P.test(tr)) lead = '';
        else if (!lead && P.test(norm(o)) && node && node.previousSibling) lead = ' ';
        if (/['’]$/.test(tr)) trail = '';          /* "Scarica l'" + "App" -> "Scarica l'App" */
        return lead + tr + trail;
    }
    function translate(l) {
        if (!document.body || !origText) return;
        var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, list = [];
        while ((n = tw.nextNode())) list.push(n);
        for (var i = 0; i < list.length; i++) {
            n = list[i];
            var p = n.parentNode; if (!p || SKIP[p.nodeName]) continue;
            if (p.closest && p.closest(NOT)) continue;
            var o = origText.get(n);
            if (o === undefined) { o = n.nodeValue; origText.set(n, o); }
            var key = norm(o); if (!key) continue;
            var tr = l === 'EN' ? null : pick(key, l);
            var out = tr === null ? o : rewrap(o, tr, n);
            if (n.nodeValue !== out) n.nodeValue = out;
        }
        var els = document.body.querySelectorAll('[placeholder],[title],[aria-label],[alt]');
        for (var j = 0; j < els.length; j++) {
            var el = els[j]; if (el.closest && el.closest(NOT)) continue;
            var st = el.__gfA || (el.__gfA = {});
            for (var a = 0; a < ATTRS.length; a++) {
                var at = ATTRS[a], cur = el.getAttribute(at); if (cur === null) continue;
                if (st[at] === undefined) st[at] = cur;
                var k2 = norm(st[at]), t2 = l === 'EN' ? null : pick(k2, l);
                var v2 = t2 === null ? st[at] : t2;
                if (cur !== v2) el.setAttribute(at, v2);
            }
        }
        var ti = document.querySelector('title');
        if (ti) { if (ti.__gfO === undefined) ti.__gfO = ti.textContent; var tt = l === 'EN' ? null : pick(norm(ti.__gfO), l); ti.textContent = tt === null ? ti.__gfO : tt; }
        var md = document.querySelector('meta[name="description"]');
        if (md) { if (md.__gfO === undefined) md.__gfO = md.getAttribute('content') || ''; var mt = l === 'EN' ? null : pick(norm(md.__gfO), l); md.setAttribute('content', mt === null ? md.__gfO : mt); }
        try { document.documentElement.lang = l.toLowerCase(); } catch (e) {}
        var tail = document.getElementById('gf-h1-tail'); if (tail) tail.textContent = T('tail');
        syncAndroid(l);
    }

    /* modale Android: IT = blocco italiano originale, tutte le altre lingue = blocco inglese tradotto */
    function syncAndroid(l) {
        var it = document.getElementById('android-block-it'), en = document.getElementById('android-block-en');
        if (!it || !en) return;
        var lo = langObj();
        it.style.display = l === 'IT' ? '' : 'none';
        en.style.display = l === 'IT' ? 'none' : '';
        var f = document.getElementById('android-en-flag'), nm = document.getElementById('android-en-name');
        if (f) f.textContent = lo.blk; if (nm) nm.textContent = lo.blkName;
    }

    /* ───────── pulsante + popup ───────── */
    function pillHTML() {
        var lg = langObj(), tl = T('language');
        return '<button type="button" class="mix-products-btn gf-lc-btn" data-gf-lc="lang" title="' + tl + '" aria-label="' + tl + '">' +
               '<span class="gf-lc-flag">' + lg.flag + '</span><span>' + lg.code + '</span></button>';
    }
    function renderPill() {
        var ps = document.querySelectorAll('[data-gf-pill]');
        for (var i = 0; i < ps.length; i++) ps[i].innerHTML = pillHTML();
    }

    var closeT = null;
    function buildList() {
        var list = document.getElementById('gf-lc-list'), title = document.getElementById('gf-lc-title'), close = document.getElementById('gf-lc-close');
        if (!list) return;
        if (title) title.textContent = T('language');
        if (close) close.setAttribute('aria-label', T('close'));
        var cl = lang();
        list.innerHTML = LANGS.map(function (l) {
            var sel = l.code === cl;
            return '<button type="button" class="gf-lc-opt' + (sel ? ' selected' : '') + '" data-gf-pick="' + l.code + '">' +
                   '<span class="gf-lc-opt-flag">' + l.flag + '</span><span class="gf-lc-opt-name">' + l.name + '</span>' +
                   (sel ? '<i class="fa-solid fa-check gf-lc-opt-check"></i>' : '') + '</button>';
        }).join('');
    }
    function openModal() {
        var m = document.getElementById('gf-lc-modal'); if (!m) return;
        clearTimeout(closeT);
        buildList();
        m.classList.add('modal-visible');
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        var m = document.getElementById('gf-lc-modal'); if (!m) return;
        m.classList.remove('modal-visible');
        clearTimeout(closeT);
        closeT = setTimeout(function () { document.body.style.overflow = ''; }, 300);
    }
    function setLang(code) {
        try { localStorage.setItem(KL, code); } catch (e) {}
        translate(lang());
        renderPill();
        try { window.dispatchEvent(new CustomEvent('gf:langchange', { detail: { lang: lang() } })); } catch (e) {}
    }
    window.gfSetLang = setLang;

    function init() {
        renderPill();
        translate(lang());
        document.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('[data-gf-lc]') : null;
            if (b) openModal();
        });
        var ov = document.getElementById('gf-lc-overlay'), cb = document.getElementById('gf-lc-close'), ls = document.getElementById('gf-lc-list');
        if (ov) ov.addEventListener('click', closeModal);
        if (cb) cb.addEventListener('click', closeModal);
        if (ls) ls.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('[data-gf-pick]') : null; if (!b) return;
            closeModal(); setLang(b.getAttribute('data-gf-pick'));
        });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
    window.addEventListener('pageshow', function (e) { if (e.persisted) { translate(lang()); renderPill(); } });
    window.addEventListener('storage', function (e) { if (e && e.key === KL) { translate(lang()); renderPill(); } });
})();
