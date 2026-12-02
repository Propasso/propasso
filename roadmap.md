# Roadmap

## SEO en AI-vindbaarheid (29 okt 2026)
- [x] Actuele foundations-scan en live pagina's gecontroleerd: beide openbare hosts serveren sitemap en llms.txt (200); alle 35 sitemap-pagina's hebben één titel, beschrijving en canonical. Scanmelding ontbrekende sitemap spreekt live verificatie tegen; niet als fixed gemarkeerd zonder correctie. Metadata-basisscanner onbekend/onbeschikbaar.
- [x] Familiebedrijf in sitemap: live bevestigd 3 nov 2026 (taak 1.6). Artikel-lastmod blijft een afzonderlijk, geparkeerd punt onder Claude.
- [x] Nederlandse zoekkansen onderbouwd met Semrush: bedrijf verkoopklaar maken (260/mnd, KD13), familiebedrijf overdragen (90, KD14), bedrijfsoverdracht mkb (50, KD8), exit planning (40, KD23). Schattingen, geen garanties; bestaande pagina's eerst verbeteren. Google-indexering/verkeer onbekend zonder toegankelijke Search Console; AI-vermeldingen niet gemeten.

## Huidige taken (instructie 21 okt 2026)
- [x] 1. Redirects 301 toegevoegd, oude thema-slug uit beide sitemaps, interne links bijgewerkt; alle redirects waren al 301; catch-all 404 bestaat al
- [~] 2. /exit-planning-pagina gebouwd (route + Sanity-query op type "pagina"); BLOKKER: type "pagina" bestaat nog niet in Sanity Studio — Karel moet schema + document aanmaken; daarna redirect /exit-planning → /werkwijze uit netlify/edge-functions/routing.ts halen en pagina opnemen in sitemap, llms.txt en navigatie
- [x] 3. llms.txt: drie tekstvervangingen, themalink gecorrigeerd, twee artikelen toegevoegd
- [x] 4. Structured data: description en knowsAbout aangepast, JSON-LD gevalideerd; Rich Results Test moet Karel na publicatie zelf draaien
- [x] 5. E-mailadres overal info@propasso.nl

## Routing en statuscodes (21 okt 2026)
- Alle 301-doorverwijzingen staan in netlify/edge-functions/routing.ts. Nieuwe doorverwijzingen ALLEEN daar toevoegen, niet in netlify.toml: routing.ts draait als eerste, geldt voor mens en bot en is getest. netlify.toml bevat alleen rewrites naar /app-shell.html, de 410's en de 404-catch-all.
- routing.ts geeft een echte 404 voor /kennisbank/<slug> en /kennisbank/thema/<slug> die niet gepubliceerd in Sanity staan (artikelen met publishedAt in de toekomst tellen als niet gepubliceerd).
- Thema-slugs zijn definitief: ondernemingswaarde-en-winstgevendheid-verbeteren en het-persoonlijke-en-financiele-plan-na-overdracht. Oude varianten krijgen een 301.

## Prerendering (build-time, live sinds 21 okt 2026)
- NIET WIJZIGEN zonder overleg: het buildcommando in netlify.toml is `bash scripts/netlify-build.sh`.
  Dat script draait `npm run build`, installeert puppeteer los en draait `node scripts/prerender.mjs`.
  Wordt het buildcommando teruggezet naar alleen `npm run build`, dan krijgen bots weer lege HTML.
- Op een deploy preview staat de volledige builduitvoer op /prerender-log.txt (het Netlify-buildlog laadt niet altijd).
- puppeteer staat bewust NIET in package.json; het wordt alleen tijdens de Netlify-build los geïnstalleerd. De Lovable-preview draait geen prerender.
- scripts/prerender.mjs rendert na vite build elke pagina naar statische HTML: dist/werkwijze.html, dist/kennisbank/<slug>.html, dist/kennisbank/thema/<slug>.html, / -> dist/index.html. De lege app staat in dist/app-shell.html.
- Alle SPA-rewrites en de 404-catch-all in netlify.toml wijzen naar /app-shell.html, niet naar /index.html (index.html is de geprerenderde homepage). Alleen de regel voor / wijst naar /index.html.
- Routes: vaste routes uit src/App.tsx (zonder parameters en zonder *, behalve /styleguide en /exit-planning) plus uit Sanity: gepubliceerde posts (publishedAt <= now, noIndex != true), alle categories en documenten van type pagina (alleen als App.tsx een route voor die slug heeft). Nieuwe vaste pagina in App.tsx = vanzelf meegenomen.
- Faalt één pagina (ook na een tweede poging), dan faalt de build en blijft de vorige versie live.
- Het script draait op http://localhost:4173; die origin staat in Sanity CORS (zonder credentials).
- Content verversen: .github/workflows/netlify-rebuild.yml. Sanity-webhook -> deze workflow (3 minuten wachten) -> Netlify build hook. Daarnaast elk uur een check op ingeplande artikelen die live gingen. Secret NETLIFY_BUILD_HOOK in GitHub. Workflowbestanden kan alleen Karel via GitHub toevoegen; de Claude-koppeling heeft daar geen rechten voor.
- routing.ts geeft een 301 van elk pad met een slash aan het eind (behalve /) naar het pad zonder slash.
- De Netlify Prerender-extensie staat uit (21 okt 2026). Niet opnieuw aanzetten: die draait vóór routing.ts en geeft bots dan weer 200 in plaats van 301.
- Wie wat wijzigt: technische en SEO-code (routing.ts, sitemap.ts, netlify.toml, scripts/, SEO.tsx, index.html-head, structured data) wijzigt Claude via GitHub (branch, deploy preview, merge na akkoord Karel). Lovable doet pagina's, componenten en vormgeving en houdt zich aan de regels in dit bestand.
- Tabellen (9 nov 2026): Sanity-blok `dataTable` (plugin @sanity/table in de Studio) wordt gerenderd door src/components/PortableTable.tsx, gekoppeld via `types: { dataTable: PortableTable }` in portableTextComponents van KennisbankArticle.tsx en KennisbankPillar.tsx. Niet vervangen of verwijderen; bij nieuwe PortableText-renderers van blockContent dezelfde koppeling toevoegen.
- Afbeeldingen in de body (10 nov 2026): Sanity-blok `image` (met alt en caption) wordt gerenderd door src/components/PortableImage.tsx, gekoppeld via `types: { image: PortableImage }` op dezelfde plekken als PortableTable. Niet vervangen of verwijderen.
- SEO.tsx: JSON-LD binnen Helmet moet als children (`{safeJsonLd(schema)}`), niet via dangerouslySetInnerHTML; dat laatste negeert react-helmet-async en dan verschijnt het JSON-LD nergens.

## Hero's van subpagina's (19 nov 2026, Claude via GitHub)
- Subpagina's gebruiken altijd `src/components/PageHero.tsx` (broodkruimel, eyebrow, H1, intro, knoppenrij, scrollpijl). Geen eigen hero-sectie meer bouwen per pagina.
- De hero vult precies het scherm onder de header (`min-h-[calc(100svh-5rem)] lg:min-h-[calc(100svh-6rem)]`), zodat de volgende sectie op de vouw begint. Inhoud staat bovenaan: geen `flex items-center` en geen verticale centrering (dat verschoof de tekst van de logolijn). Geen extra `pt-20`: PageLayout geeft al `pt-20 lg:pt-24`.
- Tekst links op de section-container-lijn. Eén kopmaat: `text-4xl sm:text-5xl lg:text-6xl`.
- Knoppenrij: "Boek een gratis 1-op-1 sessie" (primair, /contact#agenda, event `cta_click_sessie`) en "Ontdek jouw score" (secundair, /quickscan, event `cta_click_quickscan`), beide met `event_source: "page_hero"`. Tekst, doel en event van de sessieknop staan centraal in `src/constants/cta.ts`.
- Geen illustraties of lijntekeningen in hero's (besluit Karel 19 nov 2026).
- Gele stip: `src/components/PageAccentDot.tsx`, automatisch via PageLayout op alle pagina's behalve de homepage (de homepage houdt de eigen grote stip in HeroSection). Geen eigen gele cirkels of gloed meer toevoegen in hero's.
- Header: `h-20 lg:h-24`. De linkerrand (`borderLeft`) van de Verkoopklaarscan-knop is bewust ontwerp, niet verwijderen.
- QuickscanSideCallout staat niet meer in hero's; het component blijft bestaan voor gebruik elders.

## Openstaand uit eerdere rondes
- HubSpot floating chat: wacht op antwoorden (chatflow gepubliceerd? teasertekst? nudge-timing?)
- Bing meta-description: keuze Optie A (edge function) of B (fallback) nog niet gemaakt
- Quickscan-plan (HubSpot-trigger + pushnotificatie) goedkeuren
- GTM: GA4-tag Consent Mode laten respecteren
- [x] Artikeltemplate stap 1: direct antwoord bovenaan
- [x] Artikeltemplate stap 2-3: byline (foto 40px, naam als link naar /over-propasso, rol zonder reservetekst, datums in <time>, "Bijgewerkt op" alleen bij andere dag) + leestijd (woorden in body / 220 wpm, minimaal 1); getest op 375px zonder horizontaal scrollen
- [x] Artikeltemplate stap 4: typografie (17px/grit naar text-lg, foreground/85, leading 1,75, kolom 68ch, H2 mt-14 met scroll-mt-28, H3 medium); interne links (propasso.nl en /) same-tab via Link, externe links nieuw tabblad, focusring; getest op 375px
- [x] Artikeltemplate stap 9: auteursbox onderaan (kop "Over de auteur" als h2, foto 80px rond, naam, rol, bio via PortableText, links "Volg Karel op LinkedIn" extern en "Meer over Karel" intern; geen kaart zonder auteur, ontbrekende bio/rol/foto/link weggelaten); getest op 1280 en 375px, geen horizontaal scrollen
- [x] Artikeltemplate stap 10: eind-CTA (PageCTA onderaan: titel uit pillarCta.ctaTitle anders "Wil je weten waar jouw bedrijf staat?", tekst uit pillarCta.ctaText anders de quickscan-tekst; primary "Start de quickscan" → /quickscan, secondary "Neem contact op" → /contact). ctaType en ctaLabel worden niet meer gelezen (type blijft in types/sanity.ts), losse QuickscanCalloutBlock is weg. Volgorde: body, Over de auteur, Verder lezen, PageCTA. PageCTA.tsx niet aangepast. Getest met en zonder pijlerteksten op 1280 en 375px, geen horizontaal scrollen
- [x] Artikeltemplate stap 6: compacte quickscan-oproep vóór de tweede H2 (alleen bij ≥2 H2's), knop data-cta="kennisbank-midden"
- [x] Artikeltemplate stap 8: veelgestelde vragen (alleen articleType "antwoord" met gevulde vraag+antwoord, altijd open, geen JSON-LD)
- [x] Artikeltemplate stap 7: inhoudsopgave "In dit artikel" ALLEEN bij articleType "antwoord" én ≥4 H2's (bij inzichtartikelen geen inhoudsopgave), altijd open, unieke ankers; ids op de h2's blijven bij alle artikelen staan; laatste regel "Veelgestelde vragen" → #veelgestelde-vragen, alleen als het FAQ-blok ook getoond wordt (dezelfde helper getFaqItems als stap 8); FAQ-h2 heeft die id; getest op 1280 en 375px
- [ ] Artikeltemplate stap 5 en 11: wachten op akkoord (stap 5 heeft lege velden nodig — vulling pas bij artikel van 17 december)
- [x] Artikeltemplate afsluiter: post.closingNote als één cursieve alinea na de body en vóór "Veelgestelde vragen" (dunne lijn erboven, max-w-[68ch], geen kop of knop; leeg = niets). sanityQueries.ts en types/sanity.ts niet aangeraakt

## Gratis sessie als tweede route (1 dec 2026, Claude via GitHub)
- De Verkoopklaarscan blijft de primaire knop in de homepage-hero; de gratis sessie met Karel is de tweede route. Eén doel = één label: overal "Boek een gratis 1-op-1 sessie" (SESSIE_LABEL in src/constants/cta.ts) naar /contact#agenda (HubSpot-agenda).
- Teksten, doel en events centraal in `src/constants/cta.ts` (SESSIE_*, TELEFOON_*). Niet per component hardcoden.
- Events: `cta_click_sessie` en `cta_click_bellen`, met `event_source` per plek: homepage_hero, probleem, meet_karel, sessie_blok, quickscan_banner, cta_section, page_hero, over_propasso. In GTM moet hiervoor een trigger bestaan.
- Homepage: knop onder ProblemSection (met "Herken je dit?" erboven en geruststelling eronder), knop en belregel in MeetKarelSection, `src/components/SessieSection.tsx` direct na TestimonialsSection, tekstlink onder QuickscanBanner (prop `showSessieLink`, default aan).
- App.tsx ScrollToTop volgt nu ankers (#agenda, #zo-werk-ik); zonder anker blijft hij naar boven scrollen.
- Nog niet omgezet (wacht op akkoord Karel over duur en naam): werkwijze/persoonlijk-plan (content.ts, StickyCta, SaleYearTimeline, ApproachSection, ClosingSection), Werkwijze.tsx PageCTA, PageCTA-standaardtekst, kennisbank-CTA's, QuickscanResults. Daar staat nog "kennismaking".

## Portretfoto (29 okt 2026)
- [x] Nieuw portret van Karel gecropt naar 4:5 (1240x1550) als src/assets/images/karel-portret-2026.jpg; vervangt karel-portrait.jpg (contact), karel-portret-warm.jpg (homepage) en karel-portret-formeel.jpg (over-propasso); die drie oude bestanden zijn verwijderd. Foto getoond en bekeken op home, contact en over-propasso op 1280 en 375px.
- [ ] Portret in kennisbankartikelen (byline en "Over de auteur") komt uit Sanity (author.image) en is hier NIET aangepast: Karel moet daar in Studio hetzelfde beeld uploaden, Lovable heeft geen schrijfrechten op Sanity.


## Actueel masterplan (2 nov 2026) - Files: Propasso_Masterplan_Autoriteit.md
- [x] 1.3a ThemesSection vervangt de verwijderde SaleReadySection. Live-controle afgerond door Claude (deploy 6ae8e5b4) en zeven themalinks bevestigd in eigen openbare HTML-controle. Introtekst Karel akkoord en ongewijzigd.
- [x] 1.3b Familiebedrijf op homepage; live zeven themalinks, volgorde Sanity volgens Claude (deploy 6ae8e5b4). Eigen HTML-controle bevestigt zeven unieke links.
- [x] 1.5 Feitelijke bio: canonieke bio uitgerold over llms.txt (kort), OverPropasso (lang) en MeetKarelSection (eerste persoon homepage) op 4 nov 2026. Alle drie bevatten dezelfde feiten: CRH plc Strategy & Development (M&A), Worxx 130 medewerkers, eind 2024 management-buy-out van het grootste deel.
- [x] 1.6 Thema familiebedrijf staat live in de sitemap (bevestigd 3 nov 2026).

## Claude-audit masterplan (2 nov 2026)
- [x] Masterplan (één bestand, bijwerken, geen nieuwe versies): mobile-first = wens Karel; 4.1 = keyInsight (20/22 leeg volgens eerdere inventaris); 1.3a/1.3b inmiddels live gecontroleerd. Eerdere melding van buildstilstand tot 9-11 vervallen op basis van nieuwe live-controle.
- [x] H10 opnieuw op metaTitle van alle 7 categorieën, met ruwe Semrush-export
- [x] Ruwe GSC-export query x pagina x positie x vertoningen met exacte periode; totalen laten sluiten
- [x] H11 opnieuw tellen: alleen queries met >=2 URL's met vertoningen in top 30
- [x] 1.8 Bodi, Worxx en CRH verwijderd; vier klantlogo’s live volgens Claude en bevestigd in code.
- [ ] Zichtbare toetsenbordfocus op pijlerlinks (bij 1.3b)


## Aangeleverde live-controle 2 november, 20:45
- [x] 1.3a live: ThemesSection, zeven echte themalinks in statische HTML (Claude deploy 6ae8e5b4; eigen openbare controle). SaleReadySection bestaat niet meer. Intro geschreven door KC en akkoord, niet herschrijven.
- [x] Familiebedrijf-OG en pillarOgImages-mapping al aanwezig; lokaal en live afbeelding HTTP 200, visueel gecontroleerd. Geen nieuwe afbeelding nodig.
- [x] Lokale supabase/functions/sitemap/ bestaat niet meer; niets te verwijderen. Geen live functieverwijdering uitgevoerd.
- STOP opgeheven (3 nov 2026): nulmeting 1.7 ligt vast. Volgende taak: 1.5 bio-uitrol.
- Bij wijzigingen aan ThemesSection: behoud alle Sanity-themalinks. scripts/prerender.mjs laat de build falen als een link ontbreekt; beschermde scripts niet wijzigen.
- Gebruik “thema’s” consequent in zichtbare tekst.

- [x] 1.7 AI-nulmeting afgerond en goedgekeurd door Claude (3 nov 2026); nulpunt vastgelegd.
- [x] Bio-implementatie afgerond (4 nov 2026): korte canonieke bio in public/llms.txt, lange canonieke bio in src/pages/OverPropasso.tsx, eerste-persoonsversie in src/components/MeetKarelSection.tsx. Feiten sluiten op elkaar aan.

## Werkwijzepagina persoonlijk plan (20 nov 2026, Claude via GitHub)
- /werkwijze/persoonlijk-plan-opstellen: componenten in src/components/werkwijze/persoonlijk-plan/ (AgendaScroll, KarelMoment, KarelQuote, PlanSection, RouteStep, ApproachSection, SaleYearTimeline, ClosingSection, StickyCta). Niet laten vervangen of herschrijven door Lovable: gedrag zonder JavaScript, de statische HTML en de scroll-effecten zijn getest.
- Teksten staan in content.ts. Karel past ze zelf aan via GitHub; alleen tekst tussen de aanhalingstekens wijzigen, geen commentaar (`/** */`) gebruiken voor paginatekst.
- Header.tsx: Werkwijze heeft een submenu (Overzicht, Je persoonlijke plan). De links staan altijd in de HTML; niet vervangen door een menu dat links pas bij hover in de pagina zet.

## Werkwijze-overzicht en homepage in drie stappen (22 nov 2026, Claude via GitHub)
- Stappenblok /werkwijze (opzet 24 nov 2026, besluit Karel; vervangt de navy versie van 23 nov): `src/components/werkwijze/WerkwijzeStepsSection.tsx`. Lichte sectie (`section-neutral-bg`), eyebrow "Exit planning in drie stappen", kop H2 (de pagina heeft al een H1), staptitels Ontdekken, Bouwen, Kiezen in gewone hoofdletters (DM Sans Bold), stappen in een `<ol>`. Twee sporen: "Je bedrijf" (drie stappen, één teal lijn, token --tint-teal, die bij Kiezen vertakt naar Verkopen, Overdragen aan familie of management, Doorgaan) en "Jijzelf" (dunne stippellijn met de link naar /werkwijze/persoonlijk-plan-opstellen; desktop horizontaal onder de stappen, mobiel verticaal links naast de stappen). Onder Verkopen staat letterlijk de rolafbakening "Kies je voor verkoop, dan help ik je de juiste verkooppartij te kiezen; het verkoopproces zelf doet die partij." Limoen alleen als vlak of stip met donkerblauw erop (knooppunt 03, eindstippen); link en labels donkerblauw. Alleen de lijn van "Je bedrijf" animeert: vult zich één keer bij het scrollen, bij prefers-reduced-motion direct volledig. Lijnen en knooppunten aria-hidden. De stappen zijn ook de bron voor de ItemList-JSON-LD in Werkwijze.tsx (export `werkwijzeSteps`): tekst alleen in de component wijzigen. Tekst letterlijk van Karel: niet herschrijven, niet vervangen door een ander stappenblok, geen losse alinea's onder het blok terugzetten. Geen vierfasenmodel meer terugzetten; MethodologyFramework.tsx is verwijderd.
- /werkwijze volgorde: PageHero, MKBRealitySection, ThreeStoriesSection (id `drie-verhalen`, elke kaart linkt door), WerkwijzeStepsSection (id `zo-werk-ik`; de homepage linkt naar /werkwijze#zo-werk-ik, id niet wijzigen), QuickscanBanner, OutcomesSection (vier bedrijfsresultaten plus de strook "Een plan voor daarna"), PageCTA.
- Homepage: ValueOptionsSection ("Waarde geeft keuzes") staat op de plek van het oude vierfasenblok en linkt naar /werkwijze#zo-werk-ik. De stappen zelf staan alleen op /werkwijze.
- Geen CEPA-labels (Value Acceleration Methodology e.d.) in zichtbare tekst. Ik-vorm, geen "wij" of "onze aanpak".
- Het ritme (vierwekelijkse sessie kwartaaldoelen, tweewekelijkse check-in, persoonlijk plan om de twee à drie maanden) en de check-in "ben je persoonlijk klaar voor de exit?" staan alleen op /werkwijze/persoonlijk-plan-opstellen (content.ts), niet meer op /werkwijze (besluit Karel 24 nov 2026: te veel detail en dubbel).

## ThemesSection homepage (23 nov 2026, Claude via GitHub)
- src/components/ThemesSection.tsx: thema's als kaarten met icoon per slug (THEME_ICONS), limoen icoonvlak bij hover en artikelaantal in DM Serif Display. Niet laten vervangen of herschrijven door Lovable. Nieuw thema in Sanity: icoon toevoegen in THEME_ICONS, anders valt het terug op BookOpen.
- Limoen (accent) hier alleen als vlak of stip met donkerblauw erop, nooit als tekst of dunne lijn (contrast op lichte achtergrond).
- Iconen: eigen set in src/components/ThemeIcons.tsx (richting "Lijn", 24px-raster, lijndikte 1,75 zoals lucide, kleur via currentColor; akkoord Karel 24 nov 2026), gekoppeld per slug in THEME_ICONS. Niet vervangen door lucide-iconen; een nieuw thema krijgt een eigen icoon in dezelfde stijl.

## Knoppen en links (besluit Karel 02-12-2026)

- **Knop** = actie die tot contact of conversie leidt: gratis sessie boeken, Verkoopklaarscan starten, contact. Altijd de klassen uit `src/styles/buttons.css` (geladen in src/main.tsx): `btn` plus één variant. Wijzig knopopmaak alleen daar.
  - `btn btn-primary`: gevuld (donkerblauw, hover teal). Hoofdactie.
  - `btn btn-secondary`: omlijnd (hover gevuld). Tweede actie naast een primaire knop.
  - `btn btn-accent` en `btn btn-outline-light`: dezelfde twee op een donkere achtergrond (slotblokken).
  - Maat volgt de knoppen van de werkwijzepagina (px-6 py-3). Geen eigen padding, kleur of hover per bestand; alleen marge of breedte (`mt-8`, `w-full`) mag erbij.
- **Tekstlink met pijltje** (ChevronRight) = doorlinken naar meer inhoud, bijvoorbeeld "Meer over Karel" of "Zo werkt exit planning". Geen contactoproep.
- **Onderstreepte tekst in een zin** = alternatief naast een knop, bijvoorbeeld "Liever eerst even bellen?" of "Liever direct persoonlijk inzicht?". Geen tweede knop.
- Lange pagina's hebben minstens drie momenten met een contactknop (homepage: hero, "Wat ondernemers onderschatten", "Maak kennis", sessieblok, slot). Niet elk blok hoeft een knop.
- Knopteksten kort (enkele woorden); context of geruststelling gaat in een regel erboven of eronder, niet in de knop.
- Uitzonderingen met eigen opmaak: de knoppen in de header (desktop en mobiel menu) en de vaste knop onderaan op mobiel (StickyCta).
