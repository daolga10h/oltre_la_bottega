// PDF del quiz "Quanto tieni a mente?" per spiegare la strategia e far rivedere i testi.
// Uso: npm run quiz:pdf   → cartella quiz-pdf/ (ignorata da git)
//   00-quiz-strategia-e-testi.pdf   documento costruito dai testi veri del quiz (site/quiz-data.js)
//   01..03                          i tre regali, come si stampano (site/*.html)
// Design: docs/superpowers/specs/2026-10-04-quiz-landing-design.md
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { chromium } from "@playwright/test"

const radice = process.cwd()
const SITE = path.join(radice, "site")
const USCITA = path.join(radice, "quiz-pdf")

type Domanda = { testo: string; risposte: string[] }
type Profilo = {
  id: string
  da: number
  a: number
  nome: string
  intro: string
  consigli: string[]
  regalo: { titolo: string; testo: string; href: string; bottone: string }
}
type Quiz = { domande: Domanda[]; profili: Profilo[] }
type Config = { messaggioQuiz?: string }

/** Legge un file del sito che si registra su `window` (come fa il browser). */
function leggiWindow<T>(file: string, chiave: string): T {
  const finestra: Record<string, unknown> = {}
  new Function("window", readFileSync(path.join(SITE, file), "utf-8"))(finestra)
  return finestra[chiave] as T
}

const esc = (testo: string) =>
  testo.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** Righe vuote su cui chi rilegge può scrivere a penna. */
const RIGHE_NOTE = (n = 3) => `<div class="note"><p>Note e correzioni</p>${"<i></i>".repeat(n)}</div>`

function costruisciDocumento(quiz: Quiz, config: Config): string {
  const font = pathToFileURL(path.join(SITE, "fonts", "inter-latin.woff2")).href
  const logo = pathToFileURL(path.join(SITE, "img", "logo.png")).href

  const domande = quiz.domande
    .map(
      (d, i) => `
    <div class="domanda">
      <p class="dom-testo"><b>${i + 1}.</b> ${esc(d.testo)} <span class="tipo">${i < 4 ? "situazione" : "sensazione"}</span></p>
      <ol class="risposte">${d.risposte.map((r, p) => `<li><span class="pt">${p} pt</span> ${esc(r)}</li>`).join("")}</ol>
    </div>`
    )
    .join("")

  const profili = quiz.profili
    .map(
      (p) => `
    <section class="profilo">
      <p class="cap">Punteggio da ${p.da} a ${p.a}</p>
      <h3>${esc(p.nome)}</h3>
      <p>${esc(p.intro)}</p>
      <ul>${p.consigli.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      <div class="regalo">
        <p class="cap">Regalo</p>
        <p><b>${esc(p.regalo.titolo)}</b> — ${esc(p.regalo.testo)}</p>
        <p class="bottone">Pulsante: «${esc(p.regalo.bottone)}»</p>
      </div>
    </section>`
    )
    .join("")

  return `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><title>Quiz — strategia e testi da rivedere</title>
<style>
@font-face { font-family: Inter; src: url("${font}") format("woff2"); font-weight: 100 900; }
@page { size: A4; margin: 16mm 15mm; }
* { box-sizing: border-box; }
body { font-family: Inter, system-ui, sans-serif; color: #3b2716; font-size: 11pt; line-height: 1.5; margin: 0; background: #fff; }
h1 { font-size: 24pt; line-height: 1.15; margin: 8pt 0 6pt; letter-spacing: -0.02em; }
h2 { font-size: 15pt; margin: 0 0 8pt; padding-bottom: 4pt; border-bottom: 2px solid #e89b01; }
h3 { font-size: 13pt; margin: 2pt 0 4pt; }
p { margin: 0 0 6pt; }
.cap { font-size: 8.5pt; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #b87800; margin: 0 0 3pt; }
.sezione { margin-bottom: 18pt; }
.nuova-pagina { break-before: page; }
header img { height: 22pt; }
.sotto { color: #61594a; font-size: 10pt; }
.stato { display: inline-block; background: #f6e3b4; border-radius: 4pt; padding: 2pt 8pt; font-size: 9pt; font-weight: 700; }
.percorso { display: flex; gap: 6pt; margin: 8pt 0 4pt; }
.passo { flex: 1; border: 1px solid #e3dfd5; border-radius: 6pt; padding: 7pt; background: #f8f7f5; font-size: 9.5pt; }
.passo b { display: block; color: #b87800; font-size: 8.5pt; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 2pt; }
table { width: 100%; border-collapse: collapse; font-size: 10pt; }
th { text-align: left; background: #e3dfd5; padding: 4pt 6pt; font-size: 9pt; }
td { vertical-align: top; padding: 5pt 6pt; border-bottom: 1px solid #e3dfd5; }
td:first-child { width: 28%; font-weight: 600; }
ul, ol { margin: 0 0 6pt; padding-left: 16pt; }
.punti li { margin-bottom: 3pt; }
.schermata { border: 1px solid #e3dfd5; border-radius: 8pt; padding: 12pt 14pt; background: #f8f7f5; }
.schermata h1 { font-size: 20pt; margin: 2pt 0 6pt; }
.btn { display: inline-block; background: #3b2716; color: #f2e4c9; border-radius: 6pt; padding: 4pt 12pt; font-weight: 600; font-size: 10pt; }
.domanda { break-inside: avoid; margin-bottom: 9pt; }
.dom-testo { margin-bottom: 2pt; }
.tipo { font-size: 8pt; color: #8f897e; text-transform: uppercase; letter-spacing: 0.08em; margin-left: 4pt; }
.risposte { list-style: none; padding-left: 12pt; margin: 0; }
.risposte li { padding: 1pt 0; }
.pt { display: inline-block; min-width: 26pt; font-size: 8.5pt; font-weight: 700; color: #b87800; }
.profilo { break-inside: avoid; border: 1px solid #e3dfd5; border-radius: 8pt; padding: 10pt 12pt; margin-bottom: 10pt; }
.regalo { background: #f8f7f5; border-radius: 6pt; padding: 7pt 9pt; margin-top: 6pt; }
.regalo p { margin: 0 0 2pt; }
.bottone { color: #61594a; font-size: 9.5pt; }
.note { margin-top: 10pt; break-inside: avoid; }
.note p { font-size: 8.5pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #8f897e; margin: 0 0 2pt; }
.note i { display: block; height: 17pt; border-bottom: 1px solid #aca89f; }
.aperti li { margin-bottom: 4pt; }
</style></head>
<body>

<header><img src="${logo}" alt="Oltre la Bottega"></header>
<p class="cap" style="margin-top:10pt">Pagina di atterraggio · bozza da rivedere</p>
<h1>Quiz «Quanto tieni a mente?»<br>Strategia e testi</h1>
<p class="sotto">Aggiornato il 12 ottobre 2026 · <span class="stato">Non ancora pubblicato</span></p>

<section class="sezione">
  <h2>A cosa serve</h2>
  <p>Una pagina pensata per chi arriva da un annuncio sui social, o da un link condiviso a mano. Un quiz breve fa riconoscere il problema «tengo tutto in testa»; poi si riceve in regalo un foglio da stampare, scelto in base al risultato; solo dopo c'è un invito leggero a scrivere su WhatsApp.</p>
  <p>Serve a far <b>assaggiare il valore</b> a chi ancora non conosce Oltre la Bottega, <b>senza chiedere nessun dato</b>.</p>
  <div class="percorso">
    <div class="passo"><b>1 · Arriva</b>Da un annuncio o da un link condiviso</div>
    <div class="passo"><b>2 · Quiz</b>7 domande, circa due minuti</div>
    <div class="passo"><b>3 · Risultato</b>Uno di tre profili, con due consigli pratici</div>
    <div class="passo"><b>4 · Regalo</b>Un foglio da stampare, uno per profilo</div>
    <div class="passo"><b>5 · Invito</b>«Se vuoi, ti faccio vedere come» su WhatsApp</div>
  </div>
</section>

<section class="sezione">
  <h2>Le scelte di strategia</h2>
  <table>
    <tr><th>Tema</th><th>Scelta e motivo</th></tr>
    <tr><td>Una pagina sola</td><td>Separata dal sito vetrina e non collegata dal menu: chi arriva da un annuncio deve fare una cosa sola. L'unica uscita è l'invito finale.</td></tr>
    <tr><td>Nessun dato richiesto</td><td>Per scaricare il regalo non serve lasciare nulla: meno diffidenza. Nessun cookie, nessun tracciamento, il punteggio si calcola nel browser.</td></tr>
    <tr><td>Un regalo per profilo</td><td>Ognuno riceve ciò che gli manca. Chi è già organizzato riceve uno strumento pratico (il modulo), non consigli.</td></tr>
    <tr><td>Invito finale leggero</td><td>Un messaggio WhatsApp già scritto, mai «mandami il risultato»: non spaventare chi ha appena fatto un quiz.</td></tr>
    <tr><td>Tono</td><td>Si dà del «tu», italiano semplice, nessuna promessa scientifica o medica.</td></tr>
    <tr><td>Visibilità</td><td>Pagina non indicizzata dai motori di ricerca (<i>noindex</i>), fuori dalla mappa del sito.</td></tr>
  </table>
</section>

<section class="sezione">
  <h2>Punti ancora aperti</h2>
  <ul class="aperti">
    <li><b>Titolo e nomi dei profili</b> sono provvisori fino alla prova con una titolare vera.</li>
    <li><b>Le soglie</b> dei tre risultati (0-4, 5-9, 10-14 punti) sono da rivedere.</li>
    <li><b>Pubblicità a pagamento:</b> se farla e dove (zona o tutta Italia) non è ancora deciso. La pagina funziona anche condivisa a mano.</li>
    <li><b>Seconda scelta nell'invito finale</b> («Guarda come funziona»): si aggiunge quando esisterà una demo online.</li>
  </ul>
  ${RIGHE_NOTE(4)}
</section>

<section class="sezione nuova-pagina">
  <h2>1 · Cosa legge chi apre la pagina</h2>
  <div class="schermata">
    <p class="cap">Quiz di due minuti</p>
    <h1>Quanto tieni a mente?</h1>
    <p>Sette domande per capire quanto la tua bottega dipende dalla tua memoria.<br>Alla fine ricevi in regalo un foglio da stampare.<br>Non ti chiedo nessun dato.</p>
    <span class="btn">Comincia il quiz</span>
  </div>
  ${RIGHE_NOTE(3)}
</section>

<section class="sezione">
  <h2>2 · Le sette domande</h2>
  <p class="sotto">Ogni domanda ha tre risposte che valgono 0, 1 o 2 punti, nell'ordine in cui sono scritte. Il totale va da 0 a 14. Le prime quattro raccontano <b>situazioni</b>, le ultime tre <b>sensazioni</b>.</p>
  ${domande}
  ${RIGHE_NOTE(4)}
</section>

<section class="sezione nuova-pagina">
  <h2>3 · I tre risultati</h2>
  ${profili}
  ${RIGHE_NOTE(4)}
</section>

<section class="sezione">
  <h2>4 · Dopo il regalo</h2>
  <p>In fondo al risultato compare questo invito:</p>
  <div class="schermata">
    <p>Se vuoi che invece di scriverlo a mano lo faccia un'app, ti faccio vedere come.</p>
    <p><span class="btn">Scrivimi su WhatsApp</span> &nbsp; <span class="sotto">oppure</span> &nbsp; <b>Rifai il quiz</b></p>
  </div>
  <p style="margin-top:8pt">Il pulsante WhatsApp apre una conversazione con questo messaggio già scritto:</p>
  <p class="schermata">«${esc(config.messaggioQuiz ?? "")}»</p>
  ${RIGHE_NOTE(3)}
</section>

<section class="sezione">
  <h2>5 · I tre regali (file separati)</h2>
  <ul class="punti">
    ${quiz.profili.map((p) => `<li><b>${esc(p.regalo.titolo)}</b> — per il profilo «${esc(p.nome)}»</li>`).join("")}
  </ul>
  <p class="sotto">Ogni regalo è un foglio A4 da stampare, in un PDF a parte.</p>
</section>

</body></html>`
}

async function main() {
  const quiz = leggiWindow<Quiz>("quiz-data.js", "QUIZ")
  const config = leggiWindow<Config>("config.js", "SITE")
  if (!quiz?.domande?.length || !quiz?.profili?.length) throw new Error("Non riesco a leggere site/quiz-data.js.")

  mkdirSync(USCITA, { recursive: true })
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()

    // 00 · documento di strategia e testi (si scrive accanto al PDF per poter caricare font e logo)
    const sorgente = path.join(USCITA, "_documento.html")
    writeFileSync(sorgente, costruisciDocumento(quiz, config), "utf-8")
    await page.goto(pathToFileURL(sorgente).href, { waitUntil: "load" })
    await page.evaluate(() => document.fonts.ready)
    await page.emulateMedia({ media: "print" })
    const file0 = path.join(USCITA, "00-quiz-strategia-e-testi.pdf")
    await page.pdf({ path: file0, format: "A4", printBackground: true, preferCSSPageSize: true })
    rmSync(sorgente, { force: true })
    console.log(`  ${file0}`)

    // 01..03 · i regali, con gli stili di stampa del sito
    const regali: Array<[string, string]> = [
      ["modulo.html", "01-regalo-modulo-presa-ordine.pdf"],
      ["un-foglio-solo.html", "02-regalo-un-foglio-solo.pdf"],
      ["svuota-la-testa.html", "03-regalo-svuota-la-testa.pdf"],
    ]
    for (const [pagina, nome] of regali) {
      await page.goto(pathToFileURL(path.join(SITE, pagina)).href, { waitUntil: "load" })
      await page.evaluate(() => document.fonts.ready)
      await page.emulateMedia({ media: "print" })
      const file = path.join(USCITA, nome)
      await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true })
      console.log(`  ${file}`)
    }
    console.log(`\nPDF pronti in ${USCITA}`)
  } finally {
    await browser.close()
  }
}

main().catch((errore: unknown) => {
  console.error("ERRORE:", errore instanceof Error ? (errore.stack ?? errore.message) : errore)
  process.exit(1)
})
