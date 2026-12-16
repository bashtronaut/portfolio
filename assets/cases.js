/* ============ Daten: Über mich ============ */
const INTRO = [
  "<span class=\"s\"><span class=\"nw\">Hands-on</span> Design&nbsp;Leader für <span class=\"nw\">KI-Innovation</span>.</span> <span class=\"s\">Ich&nbsp;konzipiere digitale Produkte und Geschäftsmodelle und baue sie bis zum finalen Produkt, direkt im&nbsp;Unternehmen, Forward&nbsp;Deployed.</span>",
  '<span class="cta"><a class="btn" href="mailto:alex@sonoisy.de">Gespräch anfragen</a></span>'
];const INTRO_NOTE = "";

/* ============ Daten: Cases ============
   images: Pfade unter /cases/<id>/ (jpg, webp oder mp4). Leer = grauer Platzhalter.
   Ordner auf deinem Rechner: smartways=SmartWay, reisacher=Reisacher, eintracht=Eintracht Frankfurt,
   auris=Soundbar-Samsung, games=BlackFriday, cosmos=cosmos, amg=AMG, ecommerce=Samsung E-Commerce */
/* Bilder: images:img("reisacher","01.jpg","02.mp4") lädt cases/reisacher/01.jpg und cases/reisacher/02.mp4 */
const img = (id, ...files) => files.map(f => "cases/" + id + "/" + f);
/* Bilder aus dem Figma-Export: shots("reisacher","01","02") nutzt cases/reisacher/01-1600.webp mit 01-1000.webp als kleinere Größe.
   Reihenfolge der Nummern = Reihenfolge im Slider. */
const shots = (id, ...nums) => nums.map(n => "cases/" + id + "/" + n + "-1600.webp");
const CASES = {
  reisacher:{name:"Aufbereiter Portal", client:"Reisacher GmbH<br>Garage51 GmbH<br>2025–2026",
    lead1:"Die Geschäftsführung sieht Engpässe, bevor sie Geld kosten.",
    lead2:"Ich habe Analyse, UX-Konzept, Prototyp und UI verantwortet und die Entwicklung bis zum Rollout begleitet.",
    body:"Papier-Checklisten, Zeitarbeit, Sprachbarrieren und langsame Software liefen nebeneinander. Die Geschäftsführung sah Engpässe erst, wenn sie Geld kosteten. Zuerst habe ich mit Mechanikern und Management gesprochen. Daraus folgte die Entscheidung für ein Portal mit zwei Sichten: Live-Dashboards fürs Management, geführte Checklisten für die Werkstatt. Danach entstanden Wireframes und ein klickbarer Prototyp, bevor gebaut wurde. Ich habe das Portal in Figma gestaltet und mit KI schneller zu einem System ausgebaut. Bis zum Rollout an allen Standorten habe ich Hand in Hand mit der Entwicklung gearbeitet und die Umsetzung begleitet.",
    result:"Jedes Team sieht die Auslastung live, Aufträge laufen ohne Umwege, Fehler werden seltener. Die Geschäftsführung verschiebt Kapazitäten zwischen den Häusern. Rollout an allen 8 Standorten in 6 Monaten.",
    metrics:[["8", "Standorte"], ["6 Monate", "vom Papier zum Live-Cockpit"], ["2", "Plattformen: Web und iOS"]],
    note:"Mittelstand · Head of UX / CX · Prozessdesign · KI-gestützt in Figma · Web und iOS", images:shots("reisacher","01","02","03","04","05","06","07","08","09","10")},

  ben:{name:"Ben App", client:"Ben App (eigenes Produkt)<br>Garage51 GmbH<br>seit 2024",
    lead1:"Ein Wartesystem, das keine persönlichen Daten braucht.",
    lead2:"Wir haben über 40 Interviews mit Klinikleitungen, Endkunden und Dienstleistern geführt. Mit den Gründern habe ich daraus das Konzept entwickelt und Prototyp, App, Web-App, Website und Marke weitgehend allein gebaut.",
    body:"Volle Wartezimmer, Sprachbarrieren und fehlende Übersicht kosteten Patienten Zeit und das Personal Ruhe. Wer Namen und Nummern erfasst, übernimmt Datenschutz-Pflichten. In den Gesprächen in Praxen und Krankenhäusern fiel die Entscheidung: Weglassen statt Erfassen. Der Wartende scannt einen QR-Code an der Anmeldung, geht und wird per Push zurückgeholt.",
    result:"Wartende warten dort, wo sie wollen, und kommen zurück, wenn sie dran sind. Es werden keine persönlichen Daten geteilt und nichts getrackt.",
    metrics:[["0", "persönliche Daten nötig"], ["40+", "Interviews mit Leitungen, Kunden, Dienstleistern"], ["3", "Plattformen: App, Web-App, Website"]],
    note:"SaaS · Produkt · Service Design · Behavioral Design", images:shots("ben","01","02","03","04","05","06","07","08","09","10")},

  ecommerce:{name:"Samsung E-Commerce", client:"Samsung Deutschland<br>Cheil Germany GmbH<br>2021–2024",
    lead1:"Auf Samsung.de führt der Kaufweg Seite für Seite vom Gerät über den Tarif bis zum Trade-in.",
    lead2:"Ich habe das Figma-Team für das Designsystem geführt, selbst mitgebaut und Hypothesen in testbare Varianten übersetzt.",
    body:"Tarifseite, Trade-in, Kampagnen und Kaufprozess waren über Jahre gewachsen. Wer Gerät, Vertrag und Eintausch verbinden wollte, wechselte zwischen Seiten und musste selbst rechnen. Mit Analyse und A/B-Tests haben wir die Seiten auf die Entscheidung ausgerichtet, die dort fällt. Auf der Tarifseite wählen Kunden Gerät und Vertrag zusammen, Rabatte, Bündel, Cashback und Sondertarife stehen bei der Auswahl. Ich habe Buy-Komponenten und Designsystem in Figma gepflegt, Favoriten ohne Login über Cookies gebaut und für Black Friday Launch-Events und Gamification-Module gestaltet. In Figma-Workshops habe ich rund 30 Samsung-Mitarbeitende, darunter Head-ofs und Direktoren, darin geschult: Feedback direkt am Entwurf kommentieren und erste Ideen selbst als Wireframe skizzieren.",
    result:"Samsung HQ erklärte die Tarifseite zum Best-Practice-Beispiel dafür, wie UX den Verkauf von Services steigert. Andere Märkte können sie als Vorlage lokal anpassen (laut Cheil, April 2021). Black Weeks 2023, Gesamtkampagne laut Cheil: 20 % mehr Umsatz, 63,5 % höhere Conversion bei Spielern.",
    metrics:[["Best Practice", "laut Samsung HQ, Tarifseite"], ["+20 %", "Umsatz, Black Weeks 2023, Gesamtkampagne laut Cheil"], ["+63,5 %", "Conversion bei Spielern, Black Weeks 2023, laut Cheil"]],
    note:"E-Commerce · Designsystem · Funnel-Optimierung · A/B-Tests", images:shots("ecommerce","01","02","03","04","05","06","07","08","09")},

  cosmos:{name:"cosmos", client:"cosmos GmbH<br>Inhouse<br>2025",
    lead1:"Geschäftsführer sehen, welche Maßnahmen ihre Unternehmensziele erreichen.",
    lead2:"Ich habe die UX-Strategie für den Rebrand gesetzt, zwei Teams zu einem Produktteam geführt und Onboarding, TargetLens und KPI Map gebaut.",
    body:"Entscheider trafen Entscheidungen auf veralteten Zahlen und vagen Berichten. Bei cosmos arbeiteten UX und Entwicklung getrennt, Releases stauten sich, und die Produktidee war größer als der Ablauf, der sie lieferte. In Workshops zur Prozessoptimierung fiel die Entscheidung: ein Produktteam statt zwei Teams, mit Peer Groups, kurzen Feedback-Schleifen und früh geklärten technischen Engpässen. Auf diesem Ablauf habe ich die UX-Strategie für den Rebrand gesetzt und drei Bausteine gebaut: Onboarding, TargetLens und KPI Map. TargetLens führt Nutzer durch Zielgruppen, Werte und Kennzahlen, die KPI Map zeigt, was wirkt.",
    result:"Das Produktteam arbeitete nach vier Wochen in einem gemeinsamen Ablauf und lieferte schneller, mit weniger Reibung. Geschäftsführer ordnen Maßnahmen ihren Zielen zu und sehen, was wirkt. Im März ging die Beta mit Marken aus dem DACH-Raum live. Nutzer bewerten cosmos auf OMR mit 4,9 von 5.",
    metrics:[["2 → 1", "Teams zu einem Produktteam"], ["4 Wochen", "bis zum gemeinsamen Ablauf"], ["4,9 / 5", "Bewertung auf OMR"]],
    note:"SaaS · Head of UX / CX · Teamaufbau · Rebrand", images:shots("cosmos","01","02","03","04","05","06","07","08","09","10")},

  auris:{name:"AURIS", client:"Samsung Deutschland und Österreich<br>Cheil Germany GmbH<br>2023–2024",
    lead1:"Kunden hören den Unterschied zwischen Soundbars mit einem Tipp.",
    lead2:"Ich habe Interface, Kundenbetreuung und Projektorganisation geleitet, vom Konzept bis zum Roll-out.",
    body:"Am Regal standen immer mehr Soundbars, erklärt über Datenblätter, die niemand versteht. Den Unterschied hört man. Dazu ist es laut, Kunden laufen weiter, die Aufmerksamkeit reicht für Sekunden. Nach der Auswertung von Durchlauf, Lautstärke und Aufmerksamkeit am Regal fiel die Entscheidung: Hören statt Lesen. Das Interface zeigt drei Informationen: welche Soundbar spielt, was sie unterscheidet, ein Tipp zum Wechseln. Film, Gaming und Sport bleiben beim Wechsel erhalten, damit Kunden denselben Moment auf verschiedenen Geräten hören. Ich habe das Projekt mit dem Umsetzungspartner und den Stakeholdern bei Samsung vom Konzept bis zum Roll-out geführt.",
    result:"Kunden wählen ein Szenario, tippen und hören den Unterschied sofort. Die Verweildauer liegt im Schnitt bei 4 Minuten. Samsung führt AURIS als Best Practice, die Shop! D-A-CH Awards 2025 zeichneten es mit Silber aus. Start in Österreich, danach Roll-out in weiteren europäischen Ländern.",
    metrics:[["4 Min.", "durchschnittliche Verweildauer"], ["Silber", "Shop! D-A-CH Awards 2025"], ["Österreich", "Start, dann Europa"]],
    note:"Retail · Phygital · Interface · Head of UX / CX", images:shots("auris","01","02","03","04","05","06","07","08")},

  dhl:{name:"DHL.com", client:"DHL International<br>Razorfish GmbH<br>2014–2016",
    lead1:"Ein Komponentensystem wird zum Standard für DHL-Websites weltweit.",
    lead2:"Ich habe als Art Director Grid, Look and Feel, Typografie und Komponenten entwickelt, vom Workshop bis zum Launch.",
    body:"DHL hatte über Jahre internationale Websites aufgebaut, jede etwas anders, jede mit eigenen Regeln. Das kostete Pflegeaufwand, und die Marke wirkte uneinheitlich. Die Entscheidung: ein System statt vieler Websites, streng genug für eine Marke und offen genug für lokale Inhalte. Ich habe das Grid entwickelt, Look and Feel und das Verhalten der Typografie gesteuert und die Komponenten über alle Breakpoints gebaut. Beispiel-Layouts und Klickdummys in InVision standen vor dem Roll-out, die Qualitätssicherung habe ich begleitet. Für die globale Kampagne 2015 habe ich die Website mit interaktiven Infografiken und eigenem Icon-Set gestaltet.",
    result:"Alle DHL-Gruppeneinheiten bauen auf dem System auf. Es wurde der Standard für DHL-Websites und senkte den Pflegeaufwand. Commarts Webpick 2015. Kennzahlen unterliegen einer Geheimhaltungsvereinbarung.",
    metrics:[["220+", "Länder und Gebiete"], ["1", "System für alle Gruppeneinheiten"], ["2015", "Commarts Webpick"]],
    note:"Konzern · Design System · Website-System · Art Direction", images:shots("dhl","01","02","03","04","05","06","07")},

  games:{name:"Black Friday", client:"Samsung Europe<br>Cheil Germany GmbH<br>2022–2025",
    lead1:"Samsung macht aus Black Friday ein Spiel, in dem Kunden den Rabatt selbst verdienen.",
    lead2:"Ich habe die Spiele von 2022 bis 2025 gestaltet, 2023 als Head of UX.",
    body:"Zum Black Friday werben alle mit Rabatten. Samsung brauchte einen Grund, im Shop zu bleiben. Ich gestaltete drei Ausgaben: 2022 Level Up Your Deal, 2023 Smartopia (3D-Welt mit täglich neuem Spiel in 17 Ländern), 2025 Galaxy AI Arcade (26 Tage, 26 Länder, sechs Minispiele, Gewinner erhalten einen Rabattcode). Auszeichnungen: Cresta Bronze 2023, Cresta Finalist 2024.",
    result:"Smartopia 2023 war eine der erfolgreichsten Black-Weeks-Kampagnen von Samsung: 20 % mehr Umsatz als im Vorjahr, 63,5 % höhere Conversion bei Spielern, 27 % höherer Bestellwert pro Besucher.",
    metrics:[["+20 %", "Umsatz, Black Weeks 2023"], ["+63,5 %", "Conversion bei Spielern"], ["17", "Länder"]],
    note:"E-Commerce · Branded Game · Gamification · Head of UX", images:shots("games","01","02","03","04","08")},

  amg:{name:"Mercedes-AMG", client:"Mercedes-AMG GmbH<br>BOLD digital GmbH<br>2018–2019",
    lead1:"Eine Plattform verbindet Website, Community und Customer Racing.",
    lead2:"Ich habe als Creative Lead alle Kanäle analysiert und Konzept und Gestaltung verantwortet.",
    body:"Die Website wirkte veraltet. Die Community war ein Forum für eine Minderheit der Fahrer. Das Händlerportal hielt nicht mit, Customer Racing kam digital kaum vor, und jeder Markt hatte seinen eigenen Auftritt. An jeder Nahtstelle stand die Marke neu da, obwohl sich ein Fahrzeug im sechsstelligen Bereich über Vertrauen und Begeisterung verkauft. Wir entschieden uns für eine Marke statt für Kanäle: eine Plattform vom Inhalt bis zur Bestellanfrage und eine Community, in der Fahrer ihre Fahrzeuge zeigen. Ich analysierte alle Kanäle entlang der Customer Journey und präsentierte das dem Kunden. Danach habe ich Konfigurator, Storytelling je Fahrzeug, Community-Profile und das Bestellformular für GT3 und GT4 konzipiert und gestaltet. Junioren habe ich betreut, die Kundengespräche geführt.",
    result:"Fahrer konfigurieren ihr Fahrzeug, zeigen es in ihrem Profil und folgen anderen. Rennteams planen die Saison und stellen die Bestellanfrage online, danach meldet sich AMG zur Beratung.",
    metrics:[["1", "Markenwelt statt einzelner Kanäle"], ["GT3 und GT4", "Bestellanfrage online"], ["3", "Konfigurator, Community, Customer Racing"]],
    note:"Premium-Marke · Creative Lead · Konfigurator und Bestellprozess", images:shots("amg","01","02","03","04","05","06","07","08","09","10")},

  smartways:{name:"SmartWays", client:"Samsung Deutschland<br>Cheil Germany GmbH<br>2019–2023",
    lead1:"SmartWays plant den Außendienst für 8.000 Samsung-Verkaufsstellen und spart Wege, Zeit und CO<sub>2</sub>.",
    lead2:"Ich habe als UX Lead Karte, Rollen und Designsystem für Web und Mobile gestaltet.",
    body:"Fahrer planten ihre Touren von Hand und schafften 2,5 Verkaufsstellen am Tag. Ich habe das Interaktionsmodell um die Karte gebaut: Disponenten sehen Fahrer, Gebiete und Ziele an einem Ort, Fahrer checken mobil ein. Ein Designsystem für Web und Mobile hält KI-Tourenplanung, Live-Tracking und Auswertung zusammen.",
    result:"Der Jahres-ROI stieg um 200 Prozent, die Store-Besuche verdoppelten sich, der CO<sub>2</sub>-Ausstoß im Außendienst sank um 22 Prozent und die Zeit im Back-Office um über 70 Prozent.",
    metrics:[["+200 %", "Jahres-ROI"], ["+100 %", "Store-Besuche"], ["−22 %", "CO<sub>2</sub> im Außendienst"]],
    note:"Plattform · UX Lead · Designsystem", images:[]},

  eintracht:{name:"mainaqila App", client:"Eintracht Frankfurt<br>Cheil Germany GmbH<br>2019–2023",
    lead1:"Tickets, Fanshop und mobiles Bezahlen in einer App: Eintracht Frankfurt holte eine Million Downloads in zwei Wochen.",
    lead2:"Ich habe das UI Design gestaltet und die Customer Journey im Stadion erarbeitet.",
    body:"Fans erleben ihren Verein im Stadion, im Shop und beim Ticketkauf, und jeder Weg lief getrennt. Ich habe die Herleitung in Workshops im Stadion mit den Projektverantwortlichen besprochen, die Customer Journey im Stadion als Entscheidungsgrundlage ausgearbeitet und das Core-Team von Sketch auf Figma umgestellt.",
    result:"Die App holte in zwei Wochen eine Million Downloads und Platz 1 im Store, die Mitgliederregistrierungen stiegen um 240 Prozent, die Nutzungszeit um 130 Prozent. Das Team arbeitete danach in einer gemeinsamen Figma-Datei.",
    metrics:[["1 Mio.", "Downloads in 2 Wochen"], ["+240 %", "Mitglieder-Registrierung"], ["+130 %", "Nutzungszeit"]],
    note:"Mobile App · Customer Journey · UI Design", images:[]},

};

/* ============ REIHENFOLGE der Startseite ============
   Hier ändern, sonst nirgends. Eine Zeile verschieben = der Case wandert samt Text, Kennzahlen und Bildern.
   // vor einer Zeile blendet den Case aus (Daten bleiben erhalten).
   Zeilen mit "#" sind Zwischenüberschriften: "# Titel | Zusatz".
   Logik: erst die drei Arbeiten mit der größten Wirkung, danach alle weiteren nach Startjahr, neueste zuerst. */
const REIHENFOLGE = [
  "reisacher",     // 2025–2026  Plattform, KI, Prozess
  "amg",           // 2018–2019  Premium-Marke, Konfigurator
  "ben",           // seit 2024  eigenes Produkt
  "cosmos",        // 2025
  "ecommerce",     // 2021–2024  Plattform, Designsystem
  // "# Weitere Arbeiten | Neueste zuerst",  // Trennzeile, bei Bedarf wieder einblenden
  "dhl",           // 2014–2016  Konzern, Design System
  "auris",         // 2023–2024
  // "games",     // 2022–2025  (ausgeblendet bis Bilder sauber sind, Daten und Bilder bleiben erhalten)
  // "smartways",  // 2019–2023  (ausgeblendet, Daten bleiben im Case-Block)
  // "eintracht",  // 2019–2023  (ausgeblendet bis Bilder vorliegen, Daten bleiben im Case-Block)
];

/* ============ Daten: Link-Profile (?f=plattform) ============
   Jedes Profil zeigt eine eigene Auswahl in eigener Reihenfolge. "alle" ist die Startseite. */
const PROFILES = {
  alle:{h1:"Customer Experience & Innovation Lead", cases:REIHENFOLGE},
  plattform:{h1:"Plattformen, die Teams jeden Tag benutzen.", cases:["reisacher","ecommerce","cosmos","ben","dhl"]},
  mobile:{h1:"Apps, die man auch zum zweiten Mal öffnet.", cases:["ben","reisacher"]},
  retail:{h1:"Erlebnisse am Regal, die Kaufabsicht messen.", cases:["auris","ecommerce"]},
  marke:{h1:"Ideen, die Preise gewinnen und verkaufen.", cases:["amg","ecommerce","dhl"]},
  mittelstand:{h1:"Abläufe, die Geld sparen, bevor es jemand sieht.", cases:["reisacher","ben","cosmos"]}
};

/* ============ Rendering ============ */
const $ = (id) => document.getElementById(id);
const ARROW_L = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M9 2 4 7l5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW_R = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="m5 2 5 5-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const nb = (s) => s.replace(/ (%|Mio\.|Min\.|Monate|Standorte|Länder)/g, " $1");

function profileKey(){
  let f = "";
  try{ f = new URLSearchParams(location.search).get("f") || ""; }catch(e){}
  if(!f) f = (location.hash || "").replace("#","");
  return Object.prototype.hasOwnProperty.call(PROFILES, f) ? f : "alle";
}

function slideHTML(src, alt){
  if(/\.(mp4|webm)$/i.test(src)) return `<figure class="slide"><video src="${src}" muted loop playsinline autoplay preload="metadata" aria-label="${alt}"></video></figure>`;
  /* Bilder tragen ihre Adresse zuerst in data-Attributen. lazyImages() setzt sie erst, wenn das Bild in die Nähe des Bildschirms kommt. */
  if(/-1600\.webp$/.test(src)){
    const v = (w) => src.replace("-1600.webp", "-" + w + ".webp");
    return `<figure class="slide"><img data-src="${src}" data-srcset="${v(480)} 480w, ${v(800)} 800w, ${v(1000)} 1000w, ${v(1200)} 1200w, ${src} 1600w" sizes="(max-width:699px) calc(100vw - 40px), (max-width:1099px) 67vw, 845px" width="1600" height="1000" alt="${alt}" decoding="async"></figure>`;
  }
  return `<figure class="slide"><img data-src="${src}" alt="${alt}" decoding="async"></figure>`;
}

function caseHTML(id, first){
  const c = CASES[id];
  const slides = (c.images.length ? c.images.map((s,k)=>slideHTML(s, `${c.name}, Bild ${k+1}`)) : [0,1,2].map(()=>'<figure class="slide" aria-hidden="true"></figure>')).join("");
  const count = c.images.length || 3;
  const dots = Array.from({length:count}, (_,k)=>`<button class="dot" type="button" aria-label="Bild ${k+1}"${k===0?' aria-current="true"':''}></button>`).join("");
  const parts = c.note.split(". ");
  const tags = parts[0].split(" · ").map(t=>`<li>${t}</li>`).join("");
  const metrics = c.metrics.map(m=>`<div class="metric"><b>${nb(m[0])}</b><span>${m[1]}</span></div>`).join("");
  return `<article class="block" ${first?'id="arbeiten"':''} data-case="${id}">
    <div class="label"><b>${c.name}</b><br>${c.client}</div>
    <div class="main">
      <div class="stack">
        <h2 class="lead">${c.lead1} <span>${c.lead2}</span></h2>
        <p class="body">${c.body}</p>
        ${c.result?`<p class="body">${c.result}</p>`:""}
        <ul class="tags" aria-label="Kategorien">${tags}</ul>
        <div class="metrics">${metrics}</div>
      </div>
      <div class="slider" role="region" aria-roledescription="Karussell" aria-label="Bilder zu ${c.name}">
        <div class="track" tabindex="0">${slides}</div>
        <div class="controls">
          <div class="dots">${dots}</div>
          <div class="arrows">
            <button class="arrow" type="button" data-dir="-1" aria-label="Vorheriges Bild">${ARROW_L}</button>
            <button class="arrow" type="button" data-dir="1" aria-label="Nächstes Bild">${ARROW_R}</button>
          </div>
        </div>
      </div>
    </div>
  </article>`;
}

function groupHTML(spec){
  const [t, n] = spec.slice(1).split("|").map(x=>x.trim());
  return `<div class="block grp"><div class="label">${t}</div><div class="main"><p class="note">${n||""}</p></div></div>`;
}
function listHTML(ids){
  let first = true;
  return ids.map(id => {
    if(id.charAt(0) === "#") return groupHTML(id);
    const h = caseHTML(id, first); first = false; return h;
  }).join("");
}

/* ============ Slider: Feder-Physik, Mausziehen, Gummiband ============
   Touch und Trackpad scrollen nativ (Scroll-Snap, Systemphysik, läuft ohne JavaScript).
   Maus, Pfeile, Tastatur und Punkte nutzen dieselbe gedämpfte Feder. */
const REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Gedämpfte Feder: Position zur Zeit t (Sekunden), Startgeschwindigkeit v0 (px/s) bleibt erhalten */
function spr(x0, v0, to, w, z, t){
  const a = x0 - to;
  if(z >= 1) return to + (a + (v0 + w * a) * t) * Math.exp(-w * t);
  const wd = w * Math.sqrt(1 - z * z), b = (v0 + z * w * a) / wd;
  return to + Math.exp(-z * w * t) * (a * Math.cos(wd * t) + b * Math.sin(wd * t));
}
function cancelGlide(track){
  if(track._raf){ cancelAnimationFrame(track._raf); track._raf = 0; }
  track.classList.remove("anim");
}
function glide(track, to, v0){
  /* anim zuerst setzen: jeder Layout-Zugriff davor würde das Einrasten auslösen und die Position verschieben */
  if(track._raf){ cancelAnimationFrame(track._raf); track._raf = 0; }
  track.classList.add("anim");
  to = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, to));
  const from = track.scrollLeft;
  const rb0 = parseFloat(track.style.getPropertyValue("--rb")) || 0;
  const finish = ()=>{ track.scrollLeft = to; track.style.removeProperty("--rb"); track.classList.remove("anim"); track._raf = 0; };
  if(REDUCE || (Math.abs(to - from) < 1 && Math.abs(rb0) < 1)){ finish(); return; }
  const t0 = performance.now(), W = 11, Z = 0.82;
  const tick = (now)=>{
    const t = (now - t0) / 1000;
    const x = spr(from, v0, to, W, Z, t);
    const r = rb0 ? spr(rb0, 0, 0, 14, 1, t) : 0;
    track.scrollLeft = x;
    if(rb0) track.style.setProperty("--rb", r.toFixed(2) + "px");
    const v = (spr(from, v0, to, W, Z, t + 0.01) - x) / 0.01;
    if(t > 2 || (t > 0.1 && Math.abs(x - to) < 0.3 && Math.abs(v) < 8 && Math.abs(r) < 0.3)) finish();
    else track._raf = requestAnimationFrame(tick);
  };
  track._raf = requestAnimationFrame(tick);
}

/* Maus und Stift ziehen: 1:1 mit der Hand, Gummiband am Rand, Schwung beim Loslassen */
function enableDrag(track, step){
  let id = null, moved = false, startX = 0, startL = 0, startI = 0, startRb = 0, samples = [];
  const rubber = (x)=>{ const W = track.clientWidth; return (1 - 1 / (x * 0.55 / W + 1)) * W; };
  track.addEventListener("pointerdown", (e)=>{
    if(e.pointerType === "touch" || e.button !== 0 || id !== null || e.target.closest(".zoom")) return;
    track.classList.add("drag");   /* vor dem Lesen von scrollLeft, sonst rastet der Browser ein */
    cancelGlide(track);
    startRb = parseFloat(track.style.getPropertyValue("--rb")) || 0;
    id = e.pointerId; moved = false; startX = e.clientX; startL = track.scrollLeft;
    startI = Math.round(startL / step());
    samples = [[e.timeStamp, e.clientX]];
    track.setPointerCapture(id);
  });
  track.addEventListener("pointermove", (e)=>{
    if(e.pointerId !== id) return;
    const dx = e.clientX - startX;
    if(Math.abs(dx) > 4) moved = true;
    const max = track.scrollWidth - track.clientWidth;
    const raw = startL - dx, pos = Math.max(0, Math.min(max, raw)), over = raw - pos;
    track.scrollLeft = pos;
    const rb = over > 0 ? -rubber(over) : over < 0 ? rubber(-over) : startRb;
    track.style.setProperty("--rb", rb.toFixed(2) + "px");
    samples.push([e.timeStamp, e.clientX]);
    while(samples.length > 2 && e.timeStamp - samples[0][0] > 90) samples.shift();
  });
  const end = (e)=>{
    if(e.pointerId !== id) return;
    id = null;
    if(track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
    const s = step(), last = track.children.length - 1, dx = e.clientX - startX;
    const a = samples[0], b = samples[samples.length - 1];
    const stale = e.timeStamp - b[0] > 80;                     /* Hand lag still: kein Schwung */
    let v = (!stale && b[0] > a[0]) ? -(b[1] - a[1]) / (b[0] - a[0]) * 1000 : 0; /* Scroll-px pro Sekunde */
    v = Math.max(-6000, Math.min(6000, v));
    let i = Math.round((track.scrollLeft + v * 0.22) / s);
    if(i === startI && Math.abs(dx) > s * 0.12) i = startI + (dx < 0 ? 1 : -1);
    i = Math.max(0, Math.min(last, Math.max(startI - 1, Math.min(startI + 1, i))));
    glide(track, i * s, v);
    track.classList.remove("drag");
  };
  track.addEventListener("pointerup", end);
  track.addEventListener("pointercancel", end);
  track.addEventListener("click", (e)=>{ if(moved){ e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener("dragstart", (e)=>e.preventDefault());
  ["wheel","touchstart"].forEach(n=>track.addEventListener(n, ()=>cancelGlide(track), {passive:true}));
}

function initSlider(root){
  const track = root.querySelector(".track");
  const slides = [...track.children];
  const dots = [...root.querySelectorAll(".dot")];
  const prev = root.querySelector('[data-dir="-1"]');
  const next = root.querySelector('[data-dir="1"]');
  const step = () => slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
  const index = () => Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / step())));
  const sync = () => {
    const i = index();
    dots.forEach((d,k)=>{ if(k===i) d.setAttribute("aria-current","true"); else d.removeAttribute("aria-current"); });
    prev.disabled = i === 0;
    next.disabled = i >= slides.length - 1;
  };
  /* Ziel zählt weiter, wenn schnell hintereinander geklickt wird */
  const goTo = (i)=>{
    i = Math.max(0, Math.min(slides.length - 1, i));
    track._target = i;
    glide(track, i * step(), 0);
  };
  const current = () => track._raf ? track._target : index();
  prev.addEventListener("click", ()=>goTo(current() - 1));
  next.addEventListener("click", ()=>goTo(current() + 1));
  dots.forEach((d,k)=>d.addEventListener("click", ()=>goTo(k)));
  track.addEventListener("scroll", ()=>requestAnimationFrame(sync), {passive:true});
  track.addEventListener("keydown", (e)=>{
    if(e.key==="ArrowRight"){ e.preventDefault(); next.click(); }
    if(e.key==="ArrowLeft"){ e.preventDefault(); prev.click(); }
    if(e.key==="Home"){ e.preventDefault(); goTo(0); }
    if(e.key==="End"){ e.preventDefault(); goTo(slides.length - 1); }
  });
  enableDrag(track, step);
  slides.forEach((s)=>{
    if(!s.querySelector("img") || s.querySelector(".zoom")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "zoom"; b.setAttribute("aria-label", "Bild vergrößern");
    b.innerHTML = ICON_MAX;
    b.addEventListener("click", (e)=>{ e.stopPropagation(); openFocus(root, track, slides, s, b, step); });
    s.appendChild(b);
    /* Große Fassung vorwärmen, sobald jemand das Bild anfasst: dieses Bild und seine Nachbarn */
    s.addEventListener("pointerenter", ()=>warmFull(slides, s), {once:true});
    b.addEventListener("focus", ()=>warmFull(slides, s), {once:true});
  });
  /* Videos nur abspielen, solange sie sichtbar sind */
  const vids = track.querySelectorAll("video");
  if(vids.length && "IntersectionObserver" in window){
    const io = new IntersectionObserver((es)=>es.forEach((en)=>{ if(en.isIntersecting) en.target.play().catch(()=>{}); else en.target.pause(); }), {threshold:0.35});
    vids.forEach(v=>io.observe(v));
  }
  window.addEventListener("resize", sync);
  sync();
}

/* ============ Fokus-Modus: Bild vergrößern ============
   Jedes Bild wird einmal in Zielgröße gebaut und per Transform vom Slider-Platz an seinen Fokus-Platz geschoben.
   Beim Schließen läuft derselbe Weg zurück. Nachbarbilder rücken seitlich herein, Pager und Pfeile bleiben unter dem Bild. */
const FX_ICON = (d)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const ICON_MAX = FX_ICON('<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>');
const ICON_MIN = FX_ICON('<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/>');
const FX_RATIO = 1.6, FX_RADIUS = 24;
function fxMetrics(){
  const vw = innerWidth, vh = innerHeight, sm = vw < 700;
  const pad = sm ? 16 : 40, side = sm ? 16 : 48, ctl = 60;
  const W = Math.max(200, Math.min(vw - side * 2, (vh - pad * 2 - ctl) * FX_RATIO));
  const H = W / FX_RATIO;
  return { W, H, gap: sm ? 12 : 24, left: (vw - W) / 2, top: Math.max(pad, (vh - H - ctl) / 2) };
}
const FULL_WARM = new Set();
function warmFull(slides, from){
  const i = slides.indexOf(from);
  [i, i + 1, i - 1].forEach((k)=>{
    const im = slides[k] && slides[k].querySelector("img");
    if(!im) return;
    const set = im.getAttribute("srcset") || im.getAttribute("data-srcset") || "";
    const u = set ? set.split(",").pop().trim().split(" ")[0] : (im.getAttribute("src") || im.getAttribute("data-src"));
    if(!u || FULL_WARM.has(u)) return;
    FULL_WARM.add(u); const p = new Image(); p.decoding = "async"; p.src = u;
  });
}
function openFocus(root, track, slides, from, trigger, stepFn){
  if(document.querySelector(".fx")) return;
  const items = slides.filter((s)=>s.querySelector("img"));
  let idx = Math.max(0, items.indexOf(from)), M = fxMetrics(), closing = false, px = null;
  const fx = document.createElement("div");
  fx.className = "fx" + (REDUCE ? " rm" : "");
  fx.setAttribute("role", "dialog"); fx.setAttribute("aria-modal", "true"); fx.setAttribute("aria-label", "Bildansicht");
  const bg = document.createElement("div"); bg.className = "fx-bg"; fx.appendChild(bg);
  const els = items.map((it, k)=>{
    const im = it.querySelector("img");
    const f = document.createElement("figure"); f.className = "fx-s";
    const i2 = document.createElement("img"); i2.alt = im.alt || ""; i2.decoding = "async"; i2.draggable = false;
    const full = im.getAttribute("src") || im.getAttribute("data-src") || "";
    i2.src = im.currentSrc || full;
    if(full && i2.src !== full){ const p = new Image(); p.onload = ()=>{ i2.src = full; }; p.src = full; }
    f.appendChild(i2);
    fx.appendChild(f);
    return f;
  });
  const ui = document.createElement("div"); ui.className = "fx-ui";
  const dotsBox = document.createElement("div"); dotsBox.className = "dots";
  const dots = items.map((_, k)=>{
    const d = document.createElement("button"); d.type = "button"; d.className = "dot"; d.setAttribute("aria-label", "Bild " + (k + 1));
    d.addEventListener("click", ()=>go(k)); dotsBox.appendChild(d); return d;
  });
  const arrows = document.createElement("div"); arrows.className = "arrows";
  const mk = (dir, label)=>{
    const b = root.querySelector('[data-dir="' + dir + '"]').cloneNode(true);
    b.removeAttribute("data-dir"); b.disabled = false; b.setAttribute("aria-label", label);
    b.addEventListener("click", ()=>go(idx + dir)); arrows.appendChild(b); return b;
  };
  const prev = mk(-1, "Vorheriges Bild"), next = mk(1, "Nächstes Bild");
  ui.appendChild(dotsBox); ui.appendChild(arrows); fx.appendChild(ui);
  const x = document.createElement("button"); x.type = "button"; x.className = "fx-x"; x.setAttribute("aria-label", "Ansicht schließen"); x.innerHTML = ICON_MIN;
  x.addEventListener("click", close); fx.appendChild(x);

  const pos = (k)=>"translate(" + (M.left + (k - idx) * (M.W + M.gap)) + "px," + M.top + "px)";
  const layout = ()=>{
    els.forEach((f)=>{ f.style.width = M.W + "px"; f.style.height = M.H + "px"; });
    ui.style.left = M.left + "px"; ui.style.top = (M.top + M.H + 16) + "px"; ui.style.width = M.W + "px";
    x.style.left = (M.left + M.W - 56) + "px"; x.style.top = (M.top + 16) + "px";
  };
  const place = ()=>{
    els.forEach((f, k)=>{ f.style.transform = pos(k); f.style.borderRadius = FX_RADIUS + "px"; f.style.opacity = k === idx ? 1 : 0.35; f.classList.toggle("on", k === idx); });
    dots.forEach((d, k)=>{ if(k === idx) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    prev.disabled = idx === 0; next.disabled = idx === items.length - 1;
  };
  function go(i){ i = Math.max(0, Math.min(items.length - 1, i)); if(i === idx) return; idx = i; place(); }
  const srcPlace = (k)=>{
    const r = items[k].getBoundingClientRect(), s = r.width / M.W;
    return { t: "translate(" + r.left + "px," + r.top + "px) scale(" + s + ")", rad: FX_RADIUS / s };
  };
  function close(){
    if(closing) return; closing = true;
    cancelGlide(track);
    track.scrollLeft = slides.indexOf(items[idx]) * stepFn();
    els.forEach((f, k)=>{ const p = srcPlace(k); f.style.transform = p.t; f.style.borderRadius = p.rad + "px"; f.style.opacity = 1; });
    fx.classList.remove("show");
    setTimeout(()=>{
      fx.remove(); root.classList.remove("is-focus");
      document.documentElement.style.overflow = ""; document.documentElement.style.paddingRight = "";
      document.removeEventListener("keydown", onKey); removeEventListener("resize", onResize);
      trigger.focus({ preventScroll: true });
      track.dispatchEvent(new Event("scroll"));
    }, REDUCE ? 30 : 720);
  }
  function onKey(e){
    if(e.key === "Escape"){ e.preventDefault(); close(); }
    else if(e.key === "ArrowRight"){ e.preventDefault(); go(idx + 1); }
    else if(e.key === "ArrowLeft"){ e.preventDefault(); go(idx - 1); }
    else if(e.key === "Tab"){
      const f = [...fx.querySelectorAll("button:not([disabled])")], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }
  function onResize(){ M = fxMetrics(); fx.classList.add("rs"); layout(); place(); requestAnimationFrame(()=>fx.classList.remove("rs")); }
  /* Ziehen mit Maus und Finger: Bilder folgen dem Zeiger, danach Einrasten. Klick ohne Ziehen auf freie Fläche schließt. */
  let drag = null, dx = 0, moved = false, lastX = 0, lastT = 0, vel = 0;
  const shift = (d)=>els.forEach((f, k)=>{ f.style.transform = "translate(" + (M.left + (k - idx) * (M.W + M.gap) + d) + "px," + M.top + "px)"; });
  fx.addEventListener("pointerdown", (e)=>{
    if(e.button > 0 || e.target.closest("button")) return;
    drag = e.pointerId; dx = 0; moved = false; px = e.clientX; lastX = e.clientX; lastT = e.timeStamp; vel = 0;
    try{ fx.setPointerCapture(e.pointerId); }catch(_){}
  });
  fx.addEventListener("pointermove", (e)=>{
    if(drag !== e.pointerId) return;
    dx = e.clientX - px;
    if(!moved && Math.abs(dx) > 6){ moved = true; fx.classList.add("dg"); }
    if(!moved) return;
    const dt = e.timeStamp - lastT; if(dt > 0){ vel = (e.clientX - lastX) / dt; lastX = e.clientX; lastT = e.timeStamp; }
    let d = dx;
    if((idx === 0 && d > 0) || (idx === items.length - 1 && d < 0)) d *= 0.3;
    shift(d);
  });
  const end = (e, cancel)=>{
    if(drag !== e.pointerId) return;
    drag = null;
    try{ fx.releasePointerCapture(e.pointerId); }catch(_){}
    fx.classList.remove("dg");
    if(moved){
      const th = Math.min(120, M.W * 0.15);
      if(!cancel && (Math.abs(dx) > th || Math.abs(vel) > 0.5)) go(idx + ((dx < 0 || vel < -0.5) ? 1 : -1));
      place();
      fx.dataset.moved = "1"; setTimeout(()=>{ delete fx.dataset.moved; }, 0);
    }
  };
  fx.addEventListener("pointerup", (e)=>end(e, false));
  fx.addEventListener("pointercancel", (e)=>end(e, true));
  fx.addEventListener("click", (e)=>{
    if(fx.dataset.moved || e.target.closest("button")) return;
    const fig = e.target.closest(".fx-s");
    if(fig){ const k = els.indexOf(fig); if(k !== idx) go(k); return; }
    close();
  });

  /* Start: jedes Bild an seinem Slider-Platz, danach Übergang an den Fokus-Platz */
  const sb = innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.overflow = "hidden";
  if(sb > 0) document.documentElement.style.paddingRight = sb + "px";
  layout();
  els.forEach((f, k)=>{ const p = srcPlace(k); f.style.transform = p.t; f.style.borderRadius = p.rad + "px"; });
  document.body.appendChild(fx);
  root.classList.add("is-focus");
  void fx.offsetWidth;
  els.forEach((f)=>f.classList.add("go"));
  fx.classList.add("show");
  place();
  document.addEventListener("keydown", onKey); addEventListener("resize", onResize);
  x.focus({ preventScroll: true });
}


/* Slider über die ganze Fensterbreite: Maße der Textspalte messen */
function measure(){
  const m = document.querySelector("#cases .main");
  if(!m) return;
  const b = document.body.getBoundingClientRect();
  const r = m.getBoundingClientRect();
  const root = document.documentElement.style;
  const left = Math.round(r.left - b.left);
  root.setProperty("--vw", b.width + "px");
  root.setProperty("--main-left", left + "px");
  root.setProperty("--main-w", Math.round(r.width) + "px");
  root.setProperty("--main-right", Math.max(0, Math.round(b.width - left - r.width)) + "px");
}
/* Bilder laden in drei Stufen. 1) Sobald ein Slider auf 1600 px an den Bildschirm heranrückt, laden seine ersten drei Bilder. 2) Wenn die Seite fertig ist und der Browser Luft hat, laden alle übrigen Bilder nacheinander im Hintergrund, nächstgelegene Slider zuerst. 3) Jedes Bild blendet erst ein, wenn es dekodiert ist, damit nichts aufpoppt. Bei Datensparmodus oder langsamer Verbindung bleibt es bei Stufe 1 und dem jeweils nächsten Bild. */
function lazyImages(){
  const imgs = Array.from(document.querySelectorAll("img[data-src]"));
  const conn = navigator.connection || {};
  const lean = !!conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType || "") || matchMedia("(hover:none)").matches || matchMedia("(max-width:699px)").matches;
  /* Ausfallsicher: jedes Bild gibt nach spätestens 10 s auf, decode() darf höchstens 1,5 s dauern (Safari lässt es manchmal ewig hängen), bei Ladefehler gibt es einen zweiten Versuch ohne srcset */
  const load = (img) => new Promise((done)=>{
    if(!img || !img.hasAttribute("data-src")){ done(); return; }
    const set = img.getAttribute("data-srcset");
    const full = img.getAttribute("data-src");
    const hasPh = img.hasAttribute("data-ph");
    if(!hasPh) img.classList.add("pend");
    let ended = false, retried = false;
    const end = ()=>{ if(ended) return; ended = true; clearTimeout(hard); img.classList.remove("pend"); img.removeAttribute("data-ph"); done(); };
    const hard = setTimeout(end, 10000);
    const fin = ()=>{
      const t = setTimeout(end, 1500);
      (img.decode ? img.decode() : Promise.resolve()).catch(()=>{}).then(()=>{ clearTimeout(t); end(); });
    };
    img.addEventListener("load", fin, {once:true});
    const fail = ()=>{
      if(retried){ end(); return; }
      retried = true; img.removeAttribute("srcset"); img.removeAttribute("sizes");
      img.addEventListener("error", fail, {once:true});
      img.src = full + (full.indexOf("?") < 0 ? "?r=1" : "&r=1");
    };
    img.addEventListener("error", fail, {once:true});
    if(set) img.srcset = set;
    img.src = full;
    img.removeAttribute("data-src"); img.removeAttribute("data-srcset");
  });
  const pending = (root, n)=>Array.from(root.querySelectorAll("img[data-src]")).slice(0, n);
  /* Stufe 0: Mini-Vorschau (480 px, 4 bis 14 KB) für das erste Bild jedes Sliders, damit beim schnellen Scrollen nie eine leere Fläche steht */
  const sliders = Array.from(document.querySelectorAll(".slider"));
  sliders.forEach((sl)=>{
    const im = sl.querySelector("img[data-src]");
    if(!im || im.getAttribute("src")) return;
    im.setAttribute("data-ph", "1");
    im.fetchPriority = "high";
    im.src = im.getAttribute("data-src").replace("-1600.webp", "-480.webp");
  });
  const nextSlider = (sl)=>{ const i = sliders.indexOf(sl); return i >= 0 ? sliders[i + 1] : null; };
  const nextOf = (img) => { const f = img.closest("figure"); const n = f && f.nextElementSibling; return n ? n.querySelector("img[data-src]") : null; };
  if(!("IntersectionObserver" in window)){ imgs.forEach(load); return; }
  const near = new IntersectionObserver((es)=>es.forEach((en)=>{
    if(!en.isIntersecting) return;
    near.unobserve(en.target);
    pending(en.target, 3).forEach(load);
    /* Kette: der nächste Slider bekommt seine ersten zwei Bilder gleich mit */
    const nx = nextSlider(en.target);
    if(nx) pending(nx, 2).forEach(load);
  }), {rootMargin: Math.round(innerHeight * 2) + "px 0px"});
  document.querySelectorAll(".slider").forEach((sl)=>near.observe(sl));
  /* Wer den Slider bedient, bekommt immer das nächste Bild schon vorher */
  document.querySelectorAll(".slider .track").forEach((t)=>{
    let last = -1;
    t.addEventListener("scroll", ()=>{
      const w = t.firstElementChild ? t.firstElementChild.getBoundingClientRect().width : 0;
      if(!w) return;
      const i = Math.round(t.scrollLeft / w);
      if(i === last) return; last = i;
      pending(t, 99).slice(0, 2).forEach(load);
    }, {passive:true});
  });
  if(lean) return;
  /* Stufe 2: alles Übrige im Hintergrund, drei Bilder gleichzeitig */
  const warmAll = ()=>{
    const sliders = Array.from(document.querySelectorAll(".slider"));
    const vy = innerHeight / 2;
    sliders.sort((x, y)=>{
      const rx = x.getBoundingClientRect(), ry = y.getBoundingClientRect();
      return Math.abs(rx.top + rx.height / 2 - vy) - Math.abs(ry.top + ry.height / 2 - vy);
    });
    /* Erst die ersten zwei Bilder jedes Sliders (zuerst die unterhalb des Bildschirms, dann die oberhalb), danach der Rest */
    const below = sliders.filter((sl)=>sl.getBoundingClientRect().top >= -sl.offsetHeight / 2);
    const ordered = below.concat(sliders.filter((sl)=>below.indexOf(sl) < 0));
    const all = ordered.map((sl)=>Array.from(sl.querySelectorAll("img[data-src]")));
    const queue = all.flatMap((l)=>l.slice(0, 2)).concat(all.flatMap((l)=>l.slice(2)));
    let running = 0;
    const pump = ()=>{
      while(running < 3 && queue.length){
        const im = queue.shift();
        if(!im.hasAttribute("data-src")) continue;
        running++; load(im).then(()=>{ running--; pump(); });
      }
    };
    pump();
  };
  const start = ()=>{ if("requestIdleCallback" in window) requestIdleCallback(warmAll, {timeout:2500}); else setTimeout(warmAll, 1200); };
  if(document.readyState === "complete") start(); else addEventListener("load", start, {once:true});
}
/* Portrait im Weißraum: erscheint nur, solange die Maus auf der Headline-Schrift liegt, und folgt ihr leicht seitlich */
function heroPic(){
  const hero = document.querySelector(".hero"), h1 = $("h1"), pic = hero && hero.querySelector(".hero-pic");
  if(!pic || !matchMedia("(hover:hover) and (min-width:900px)").matches) return;
  const over = (e)=>{
    const r = document.createRange(); r.selectNodeContents(h1);
    return Array.from(r.getClientRects()).some((q)=>e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom);
  };
  h1.addEventListener("mousemove", (e)=>{
    const on = over(e);
    hero.classList.toggle("pic-on", on);
    if(on){ const b = h1.getBoundingClientRect(); const x = (e.clientX - b.left) / Math.max(b.width, 1) - 0.5; pic.style.setProperty("--px", Math.round(x * -36) + "px"); }
  }, {passive:true});
  h1.addEventListener("mouseleave", ()=>{ hero.classList.remove("pic-on"); pic.style.setProperty("--px", "0px"); });
}
function render(){
  const key = profileKey(), p = PROFILES[key];
  const h1 = $("h1");
  h1.textContent = "";
  p.h1.split("\n").forEach((line, i) => {
    if(i) h1.appendChild(document.createElement("br"));
    h1.appendChild(document.createTextNode(line));
  });
  $("intro").innerHTML = INTRO.map(t=>`<p>${t}</p>`).join("");
  $("intro-note").innerHTML = INTRO_NOTE;
  $("cases").innerHTML = listHTML(p.cases);
  measure();
  document.querySelectorAll(".slider").forEach((sl)=>{ try{ initSlider(sl); }catch(e){ if(window.console) console.error(e); } });
  try{ lazyImages(); }catch(e){ if(window.console) console.error(e); document.querySelectorAll("img[data-src]").forEach((im)=>{ const ss=im.getAttribute("data-srcset"); if(ss) im.srcset=ss; im.src=im.getAttribute("data-src"); im.removeAttribute("data-src"); im.removeAttribute("data-srcset"); }); }
  try{ heroPic(); }catch(e){ if(window.console) console.error(e); }
}
render();
window.addEventListener('resize', measure);
if(document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
