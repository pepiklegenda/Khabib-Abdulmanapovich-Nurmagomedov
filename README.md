# Khabib "The Eagle" Nurmagomedov - Scrollytelling Web

## Úvod
**Název projektu:** The Eagle - Undisputed 29-0
**Popis tématu:** Interaktivní scrollytelling webová prezentace věnovaná odkazu neporaženého šampiona UFC Khabiba Nurmagomedova. Cílem projektu bylo vytvořit prémiový, atmosférický web s důrazem na plynulé animace a vizuální storytelling bez použití jakýchkoliv frameworků.
**Živý web (GitHub Pages):** [https://pepiklegenda.github.io/Khabib-Abdulmanapovich-Nurmagomedov/]

## Použité technologie
* **Základ:** Čisté HTML5, CSS3 a Vanilla JavaScript (ES6+).
* **Omezení:** Projekt byl záměrně postaven bez JS/CSS frameworků (žádný React, Bootstrap ani Tailwind). Cílem bylo ukázat hlubokou znalost nativních technologií.
* **Vývojové prostředí (IDE):** Visual Studio Code (v1.85+)
* **Další nástroje:** Figma (hrubý wireframing), TinyPNG (komprese obrázků), Live Server (lokální testování).

## Adresářová struktura
Rozložení souborů v projektu je navrženo pro maximální přehlednost:

```text
/
├── index.html        # Sémantická kostra webu a obsah
├── style.css         # Veškerý styling, CSS grid a hardwarově akcelerované animace
├── app.js            # Interaktivita, observer pro scroll a audio logika
├── /img              # Zkomprimované lokální obrázky (WebP/JPG formáty)
├── /audio            # Zvukové stopy pro interaktivní tlačítka
└── README.md         # Technická dokumentace

//** 1. Výkon (Performance) **// 
Popis řešení: Nechtěl jsem, aby se web při scrollování sekal, což se u parallax efektů často stává. Proto jsem pro všechny animace využil výhradně CSS vlastnosti transform a opacity, které umí prohlížeč počítat přímo přes grafickou kartu (GPU). V JavaScriptu jsem navíc omezil překreslování obrazovky pomocí requestAnimationFrame. Obrázky jsou lokálně hostované a zkomprimované. U obrázků mimo první zorné pole je nastaven atribut loading="lazy".

Code Snippet (JS - Optimalizace scrollu):
JavaScript
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    // Omezí počet spuštění parallax výpočtu na frekvenci monitoru (např. 60 FPS).
    // Zabraňuje zahlcení procesoru a trhání webu.
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

//** 2. SEO (Sémantika a vyhledávače) **//
Popis řešení: Kód je napsán v platném HTML5 standardu se správným zanořením tagů (<header>, <main>, <section>, <footer>). Byly nastaveny meta tagy pro popis stránky. Nadpisy dodržují striktní hierarchii (jeden H1, následovaný H2 pro jednotlivé sekce).

Code Snippet (HTML):
HTML
<meta name="description" content="Khabib Nurmagomedov. Neporažený šampion UFC, 29-0. Odkaz dagestánského orla.">
<main>
    <section class="editorial-section">
        </section>
</main>
//** 3. Přístupnost (Accessibility / WCAG) **//
Popis řešení: Web sice používá vlastní kurzor pro prémiový vzhled, ale nepřepisuje výchozí ovládání klávesnicí. Všechny obrázky mají vyplněné alternativní texty (alt) a interaktivní prvky bez textového obsahu nebo specifické funkce (jako audio tlačítko) využívají atributy aria-label, aby čtečky obrazovky věděly, k čemu slouží. Kontrast textu vůči tmavému pozadí byl měřen a splňuje normy.

Code Snippet (HTML):
HTML
<button id="smash-btn" aria-label="Přehrát slavnou hlášku Khabiba">
    <span class="pulse-icon"></span> SEND ME LOCATION
</button>


//** 4. Sociální sítě (Open Graph & Twitter Cards) **//
Popis řešení: Do hlavičky index.html byly implementovány Open Graph (OG) protokoly. Pokud někdo sdílí odkaz na web např. do zprávy na Facebooku, Messengeru nebo na platformě X, nevygeneruje se jen prázdný link, ale atraktivní náhledová karta s titulní fotkou a popisem.

Code Snippet (HTML):
HTML
<meta property="og:title" content="Khabib Nurmagomedov | 29-0">
<meta property="og:description" content="Interaktivní prezentace neporaženého šampiona.">
<meta property="og:image" content="img/khabib-hero.jpg">
<meta name="twitter:card" content="summary_large_image">


//** 5. UI/UX (Design a responzivita) **//
Popis řešení: Web využívá asymetrický rozložení inspirované redakčními články (Editorial design). Pro uspořádání prvků je použit moderní CSS Grid (grid-template-columns: 1fr 1fr;), který se na mobilních zařízeních láme pod sebe (Mobile First přístup). Do designu byl zakomponován vlastní kurzor a Glassmorphism efekt pro navigaci.

Code Snippet (CSS):
CSS
/* Responzivní zlom pro tablety a mobily */
@media (max-width: 1024px) {
    .grid-2-cols, .grid-2-cols.reversed { 
        grid-template-columns: 1fr; /* Na mobilu se obsah složí do jednoho sloupce */
        gap: 3rem; 
    }
    .cursor, .cursor-follower { display: none; } /* Na dotykových zařízeních skryjeme kurzor */
    * { cursor: auto; }
}
//** 6. AI Integrace (Generování a optimalizace) //**
Popis řešení: Umělou inteligenci (konkrétně modely rodiny GPT) jsem využil jednak jako sparing partnera pro optimalizaci kódu (hledání úzkých hrdel ve výkonu u scrollovacích eventů) a pro generování dat/struktury logiky.


AI DENÍK.

Zde je soupis klíčových momentů, jak mi umělá inteligence pomohla v projektu:

Optimalizace výkonu: Původní parallax efekt způsoboval trhání při scrollování. AI mi vysvětlila rozdíl mezi běžným odposloucháváním scroll eventu a využitím requestAnimationFrame spolu s proměnnou ticking. Výrazně to zlepšilo plynulost webu na slabších zařízeních.

Logika počítadla (Counters): Požádal jsem AI o vygenerování matematického vzorce pro Vanilla JS počítadlo, které se plynule zastaví na požadovaném čísle za přesně stanovený čas (např. 1.5 sekundy), nezávisle na tom, jak velké cílové číslo je.

Prompt: "Napiš mi v čistém JS logiku pro počítadlo (counter), které odpočítá od 0 do data-atributu target. Musí to trvat vždy 1.5s a spustit se to až ve chvíli, kdy tam uživatel doscrolluje (Intersection Observer)."

Taktéž mi dosti pomohla s celkovým JS. něco z CSS i HTML, ale bylo to buď něco, co ještě neumím, nebo něco co umím, ale bylo to moc obsáhle, tak jsem si ušetřil čas tím, že jsem si nechal takhle pomoct.



Instalace a spuštění
Pro zprovoznění webu na vašem lokálním počítači:

Naklonujte si repozitář: git clone [odkaz na repo] ----- Důležité: Aby tento příkaz fungoval, musíte mít v počítači nainstalovaný program jménem Git. Pokud ho nemáte, počítač nebude slovu "git" rozumět.

Otevřete složku v libovolném editoru (doporučuji VS Code).

Nainstalujte si rozšíření Live Server (pokud používáte VS Code).

Klikněte pravým tlačítkem na soubor index.html a zvolte Open with Live Server.

Web se automaticky otevře ve vašem výchozím prohlížeči a bude reagovat na změny v kódu.

