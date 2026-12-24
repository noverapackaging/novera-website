# NOVERA — Stato del progetto e passaggio su un altro Mac

Ultimo aggiornamento: ottobre 2026.
Documento di consegna: dove sta il sito, cosa è stato fatto, cosa manca,
e come ripartire da un'altra macchina. Per l'uso quotidiano vedi `README.md`.

---

## 1. Coordinate

| Cosa | Dove |
|---|---|
| Sito online | https://sensational-salamander-a5f064.netlify.app (`/fr/`, `/en/`, `/it/`, `/es/`) |
| Codice | https://github.com/noverapackaging/novera-website (privato, branch `main`) |
| Hosting | Netlify — progetto `sensational-salamander-a5f064`, site ID `b72cd6bb-f94c-43a2-af97-fb6c1ef868bb` |
| Account GitHub | `noverapackaging` |
| Account Netlify | andrea@noverapackaging.com |
| Dominio da collegare | `noverapackaging.com` (registrato su OVH) — **non ancora collegato** |

**Pubblicazione automatica**: ogni `git push` su `main` fa ripartire la build su
Netlify e il sito si aggiorna da solo in circa un minuto.

---

## 2. Cosa c'è nel sito

Due pagine (Home e Servizi) in **quattro lingue** — FR (default), EN, IT, ES —
con selettore lingua, form contatti (Netlify Forms), SEO completa (hreflang,
sitemap, Open Graph), pagina 404 e pagina di ringraziamento.

**Contenuti**
- Testi definitivi nelle 4 lingue, presi dal documento `NOVERA_Sito_Testi_4lingue.md`
  e poi riscritti per scorrevolezza (frasi intere invece di elenchi di sostantivi).
- Settori: **Spirits · Vino · Épicerie fine** (FR) / **Gourmet** (IT, ES) / **Gourmet food** (EN).
- Famiglie prodotto: **Vetro · Tappi · Capsule · Design & décor**
  (le teste in legno stanno dentro Tappi, non sono una famiglia separata).
- Dati legali reali dal Kbis: NOVERA SAS, capitale 1.000 €, RCS Lyon 993 491 729,
  TVA FR43993491729, sede 30 Avenue Maréchal Foch, Bureau 3, 69006 Lyon.
- Contatti: contact@noverapackaging.com, +33 7 81 99 32 48, +1 (305) 954-6828.

**Immagini** (`public/images/`)
- `hero-bottle.jpg` — **foto reale** della bottiglia al forno in vetreria. Vale più
  di qualsiasi immagine generata: non sostituirla senza un buon motivo.
- Le altre otto sono **foto vere da banche immagini gratuite** (licenza Unsplash e
  Pexels: uso commerciale libero, attribuzione non obbligatoria). Hanno sostituito le
  immagini generate con l'IA a novembre 2026. Fonti, per ritrovarle o riscaricarle:
  - `family-glass.jpg` — Unsplash photo-1575651955683-a65b032c5081 (bottiglie da spirits vuote su una linea, ritagliata e specchiata)
  - `family-closures.jpg` — foto fornita da Andrea il 22/12/2026 (tappo testa legno inciso, 1600×900).
    Alternativa libera: Pexels 7253621
  - `family-capsules.jpg` — Unsplash photo-1554230561-b04b0394d4ef (capsule rosse)
  - `family-decoration.jpg` — Unsplash photo-1770301410072-f6ef6dad65b2 (flacone dorato)
  - `sector-spirits.jpg` — Unsplash photo-1777791374532-f2ac42bc6ac9 (scaffale rum)
  - `sector-wine.jpg` — Unsplash photo-1560089168-4169937e37d5 (bottiglie in cantina)
  - `sector-food.jpg` — Unsplash photo-1587049352851-8d4e89133924 (barattolo di miele)
  - `story-sand.jpg` — Unsplash photo-1548759806-821febf1275c (sabbia increspata)
- Formati: famiglie 1200×600, settori 1200×800, storia 1400×763, hero 1400×1050.
- Logo e favicon sono gli originali dalla cartella Brand. Il file del wordmark aveva
  una `&` non codificata che rompeva l'SVG: **è corretta solo nella copia del sito**,
  non nel file originale su iCloud.

---

## 3. Da fare

1. **Collegare il dominio** `noverapackaging.com` da OVH (Netlify → Domain settings →
   Add custom domain, poi i record DNS su OVH). Dopo, aggiornare `SITE_URL` in
   `astro.config.mjs` e l'indirizzo in `public/robots.txt`.
2. **Rinominare il sito** su Netlify (Site configuration → Change site name), così il
   link intanto è leggibile, es. `novera-packaging.netlify.app`. Se lo rinomini,
   aggiorna anche `SITE_URL` e `robots.txt`.
3. **Pannello `/admin` non attivo.** La pagina si apre ma il login non funziona:
   Netlify Identity non è attivabile su questo sito (Netlify lo sta dismettendo per i
   siti nuovi). Finché non si configura un'alternativa, i testi si modificano
   dal codice. Tutto il contenuto sta comunque nei file JSON in `src/content/<lingua>/`,
   quindi è modificabile senza toccare i componenti.
4. **Foto proprie** al posto di quelle di repertorio, a partire dai **tappi**: NOVERA
   lavora soprattutto con chiusure sintetiche (tipo Tapì, Guala Prestige) e le banche
   immagini non ne hanno. Poi le capsule. Basta sostituire il file mantenendo lo stesso
   nome e lo stesso formato.

---

## 4. Ripartire da un altro Mac

Tutto il lavoro è su GitHub: **niente è bloccato sul Mac di origine** tranne le
credenziali, che si rifanno in pochi minuti.

### Serve installare

1. **Node.js** (versione 18 o più recente) da https://nodejs.org
2. **Il progetto**:
   ```bash
   cd ~ && git clone https://github.com/noverapackaging/novera-website.git
   cd novera-website && npm install
   npm run dev     # anteprima su http://localhost:4321
   ```
3. **GitHub CLI** — serve per autenticare i `git push` senza password.
   Scarica il binario per Mac (Apple Silicon) da https://github.com/cli/cli/releases,
   mettilo in `~/bin/gh`, poi:
   ```bash
   ~/bin/gh auth login --hostname github.com --git-protocol https --web
   ~/bin/gh auth setup-git     # <-- senza questo, git push non trova le credenziali
   ```
   Il login è a codice: si apre una pagina GitHub dove si incolla un codice usa e getta.
4. **Netlify CLI** (opzionale, serve solo per cambiare impostazioni del sito da terminale):
   ```bash
   npm install --prefix ~/.netlify-cli netlify-cli
   ~/.netlify-cli/node_modules/.bin/netlify login
   ```

### Da sapere

- La cartella Brand (loghi, brand book) sta su **iCloud Drive**, in
  `#1 AUBOULEAU/#3 NOVERA/Marketing/Brand/` — si sincronizza da sola se il Mac mini
  usa lo stesso account iCloud.
- Se usi l'anteprima dall'app Claude, ricrea `~/.claude/launch.json` con il percorso
  del progetto sulla nuova macchina (contiene un percorso assoluto).
- `node_modules/` e `dist/` non sono nel repo: li ricrea `npm install` e `npm run build`.

### Pubblicare una modifica

```bash
cd ~/novera-website
npm run build          # controlla che compili
git add -A && git commit -m "descrizione" && git push
```
Netlify fa il resto.

---

## 5. Dove sta cosa

- `src/content/<lingua>/` — **tutti i testi**: `home.json`, `services.json`,
  `footer.json`, `site.json`. Nessuna stringa visibile è scritta nei componenti.
- `public/images/` — immagini, logo, favicon.
- `tailwind.config.mjs` — i sei colori del brand, definiti una volta sola.
- `src/styles/global.css` — i font. Satoshi per i titoli (self-hosted); il testo usa
  Mulish come sostituto gratuito di Avenir Next Pro, con un commento
  `>>> SWAP BODY FONT HERE <<<` che spiega come cambiarlo se compri la licenza.
- `src/pages/[lang]/` — le due pagine. `astro.config.mjs` — lingue e indirizzo del sito.

---

## 6. Aggiornamento del 21/12/2026 (fatto con Claude, in locale, non ancora pubblicato)

- **Carattere unico Manrope** (regola di marca dell'11/11/2026), ospitato sul sito in `public/fonts/`.
  Tolto il collegamento a Google Fonts (privacy). I file Satoshi in `public/fonts/` non sono più usati
  e si possono cancellare.
- **Home**: sottotitolo "Sourcing and Supply Partner", nuova promessa, due pulsanti
  (richiesta campioni, presentazione PDF), nuova sezione "Comment nous travaillons" in 5 passi.
  Corretto "nous maîtrisons" in "nous connaissons et orchestrons" nelle 4 lingue. Niente corsivo.
- **Nuove pagine**: `/<lingua>/about/` (presentazione di Andrea, testi in `about.json`) e
  `/<lingua>/legal/` (mentions légales e privacy, testi in `legal.json`).
  La foto di Andrea è `public/images/andrea-brondi.jpg` (1016×1270), indicata nel campo `photo` di
  `about.json` (4 lingue); se il campo è vuoto compare l'emblema NVR.
- **Piè di pagina**: capitale 20 000 €, link a "À propos" e alle note legali.
- **Pulsante WhatsApp** fisso in basso a destra (numero in `site.json`).
- **Modulo contatti**: frase sulla privacy con link alla pagina legale.
- **Presentazione** scaricabile, una per lingua: `public/docs/NOVERA_Presentation_<FR|EN|IT|ES>.pdf`.
  EN ha una pagina in più per gli Stati Uniti, ES una per l'America Latina. PowerPoint modificabili su iCloud, `08 Marketing/Présentations`.
- Il pannello `/admin` (Decap) non è stato aggiornato per i nuovi campi: resta comunque non attivo.

Decisioni del 22/12/2026: foto di Andrea inserita nella pagina "Chi siamo",
direttore della pubblicazione Andrea Brondi, pubblicazione fatta da Andrea quando decide.
`SITE_URL` (astro.config.mjs) e `robots.txt` puntano già al dominio definitivo
https://www.noverapackaging.com : da pubblicare lo stesso giorno in cui si collega il dominio.

**Indirizzo**: Lione è solo la sede legale, lì non c'è nessuno a ricevere. Ovunque compaia va indicata
come "sede legale", con "incontri su appuntamento". Non scrivere "sud della Francia" (scelta di Andrea).

## 6 bis. Nuova impostazione grafica (22/12/2026)

- Il sito segue il **brand book v2** (`08 Marketing/Brand/NOVERA_Brand_Book.pdf` su iCloud): titoli Medium,
  fondi solo verde o avorio, logo mai sotto 120 px, una sola firma per zona.
- **Logo**: `novera-wordmark.svg` ora è la versione vettoriale (cartella `Logos vectorisés`). Quella di prima
  usciva in Helvetica. Non rimettere il file della cartella `Logos`.
- **Icone di marca** in `public/images/icons/` (dalla cartella `Icônes`).
- **Home**: cifre chiave, prodotti con foto, sezione per i piccoli produttori, Andrea, metodo, settori, invito finale.
  I valori e MATERIALS · DESIGN · SOLUTIONS sono passati nella pagina "Chi siamo" (testi sempre in `home.json`).
- **Servizi**: dettagli tecnici e tre livelli (standard, personalizzato, stampo) presi dalla presentazione PDF.
- **Design e decorazione** (pagina Servizi): bottiglia disegnata che si decora in 5 passi, `src/components/Decoration.astro`;
  testi in `services.json`, quarta famiglia (`tagline`, `mark`, `steps`).
- **Modulo**: dopo l'invio si arriva su `/<lingua>/thanks/`, nella lingua del cliente.
- Stili comuni (titoli, pulsanti, link) in `src/styles/global.css`.

## 7. Pubblicare e collegare il dominio (passo per passo)

1. **Pulizia e pubblicazione** (Terminale):
   ```bash
   cd ~/novera-website
   npm run build                            # deve finire con "Complete!"
   git add -A
   git commit -m "Sito v3: Manrope, come lavoriamo, A propos, note legali, WhatsApp"
   git push
   ```
   Netlify ripubblica da solo in circa un minuto.
2. **Netlify, nome leggibile**: Site configuration > Change site name (es. `novera-packaging`).
3. **Netlify, dominio**: Domain management > Add a domain > `www.noverapackaging.com`
   (Netlify aggiunge anche `noverapackaging.com`). Impostare `www` come dominio principale.
4. **OVH, zona DNS di noverapackaging.com** (non cambiare i server DNS):
   - `www` : record **CNAME** verso `<nome-del-sito>.netlify.app`
   - `@` (dominio nudo): record **A** verso `75.2.60.5` (sostituisce l'eventuale A di OVH)
   - **NON toccare** i record MX, TXT (SPF, verifica Microsoft), CNAME `autodiscover` e i DKIM
     di Microsoft 365: servono alla posta @noverapackaging.com.
5. **Attendere** la propagazione (fino a 24 ore). Netlify attiva da solo il certificato HTTPS.
6. **Netlify, notifiche del modulo**: Site configuration > Notifications > Form submission
   notifications > Email > contact@noverapackaging.com.
7. **Controllo finale**: aprire https://www.noverapackaging.com/fr/ , provare il modulo contatti,
   il pulsante WhatsApp, il PDF e le 4 lingue.

> **Badge "Powered by Netlify":** disattivato il 23/12/2026 in Netlify (Project configuration > General). Se ricompare, copre il pulsante WhatsApp: spegnerlo di nuovo, oppure alzare il pulsante a `bottom-[4.5rem]` in BaseLayout.
