# Funnel Tracker — Guida

## 📋 Cosa è il Funnel Tracker

Il **Funnel Tracker** è una nuova sezione dell'app che ti permette di tracciare ogni cliente **dalla porta del negozio fino al "sì, accetto il preventivo"**. Complementare agli ordini, perché un ordine nasce solo quando il preventivo viene accettato.

---

## 🎯 Le 5 tappe del funnel

### 1️⃣ **INGRESSO**
- **Data e ora** di ingresso
- **Canale** (walk-in, telefono, email, WhatsApp, Instagram, Google, passaparola, altro)
- **Cliente nuovo o ritorno?**
- Nome, telefono, email del cliente

### 2️⃣ **ASCOLTO**
- **Cosa cerca?** (descrizione libera)
- **È regalo?** Se sì → **quale occasione** (es. laurea, pensione, matrimonio, compleanno, etc.)
- **Per chi?** (destinatario)
- **Budget dichiarato?** Quanto è disposto a spendere?

### 3️⃣ **PROPOSTA**
- **Descrizione della proposta** fatta al cliente
- **Oggetto proposto** (è uno del vostro catalogo o cliente porta il suo?)
- **Minuti di consulenza** spesi ad ascoltare/proporre

### 4️⃣ **PREVENTIVO**
- **Importo proposto**
- **Data** in cui è stato scritto
- **Preventivo scritto su carta** o solo verbale?

### 5️⃣ **SÌ**
- **Status finale**:
  - ✅ **"Sì, accetto subito"** → diventa ordine nella stessa giornata
  - 🤔 **"Sì, ma dopo"** → accetta ma rimanda la consegna
  - ❌ **"Non accettato"** → inserisci il motivo
  - ⏳ **"In attesa"** → aspetti la risposta

---

## 📊 Le tre sezioni della pagina Funnel Negozio

### **TAB 1: Preventivi in sospeso**
Vedi tutti i preventivi che hai mandato, raggruppati per status:
- **In attesa di risposta** (giallo) → cliente non ha ancora deciso
- **Accettato (subito)** (verde) → diventa ordine lo stesso giorno
- **Accettato (dopo)** (blu) → cliente dice sì ma rimanda
- **Non accettato** (rosso) → perché? Prezzo, tempi, ci ripensa, deve chiedere ad altri...

Ogni card mostra:
- Nome cliente + link WhatsApp/Email
- Data di ingresso e ore
- Canale di provenienza (è nuovo?)
- Cosa cercava
- Budget dichiarato
- **Importo del preventivo proposto**
- Se non accettato: il motivo
- Se in attesa: quando richiamare

Bottone **"Converti in ordine"** per i preventivi accettati.

### **TAB 2: Da richiamare**
Lista dei clienti che hanno detto "ci penso" e vanno richiamati.
- Mostra la **data di richiamata prevista**
- Vedi chi è stato già richiamato e chi no
- Bottone WhatsApp/Email per contattarli

### **TAB 3: Analytics**
Visualizza il tasso di conversione dell'intero funnel:
- **Totale ingressi** nel periodo (week/month/all)
- **% che chiedono un preventivo** (passaggio dall'ascolto al preventivo)
- **% che accettano** (passaggio dal preventivo al "sì")
- **% che accettano "subito"** (numero di ordini garantiti giorno stesso)
- **Valore medio preventivo proposto**
- **Valore medio ordine finalizzato**

Colori per capire subito il trend:
- 🟢 Verde: trend buono (>70%)
- 🟡 Giallo: da migliorare (50-70%)
- 🔴 Rosso: critico (<50%)

---

## ➕ Come creare un nuovo preventivo

Clicca il pulsante **"Nuovo preventivo"** in alto a destra.

Si apre una **procedura guidata a 5 step** (una per tappa):

### **Step 0: Cliente**
Immetti:
- Nome *
- Canale (dropdown) *
- Email (facoltativo)
- Telefono (facoltativo)
- È nuovo? (radio)

### **Step 1: Ascolto**
- Cosa cercava? (textarea) *
- È regalo? (radio)
  - Se SÌ → si apre il dropdown **Occasione** (laurea, matrimonio, etc.)
- Per chi? (libero)
- Budget dichiarato? (numero)

### **Step 2: Proposta**
- Descrizione della proposta (textarea) *
- Oggetto proposto: nostro_oggetto / oggetto_cliente (radio)
- Minuti di consulenza (numero)

### **Step 3: Preventivo**
- Importo proposto (numero) *
- Data preventivo (data, default oggi)
- Preventivo scritto? (radio)

### **Step 4: Risposta**
- Status (radio) *
  - In attesa
  - Sì, subito
  - Sì, dopo
  - Non accettato
- Se "In attesa": quando richiamare? (data)
- Se "Non accettato": perché? (dropdown)

Poi salva → il preventivo è creato, entra in uno dei tab a seconda dello status.

---

## 🔄 Flusso di conversione: Preventivo → Ordine

Quando un cliente **accetta il preventivo**, hai due opzioni:

### **Opzione A: Converti in ordine** (1 click)
Bottone **"Converti in ordine"** nella card del preventivo.
Crea un **nuovo ordine** con i dati già riempiti:
- Nome cliente da preventivo
- Telefono, email
- Descrizione della proposta → "Cosa ordinato"
- Importo preventivo → Prezzo
- Canale d'ingresso → Canale ordine
- Data ingresso → Data ordine

Poi apri la **scheda ordine** e completa gli altri dettagli (data consegna, tipo lavorazione, etc.).

### **Opzione B: Crea un ordine da zero** (3 click)
Se lo preferisci, vai su **Ordini → Nuovo** e crea manualmente.

---

## 💡 Casi d'uso reali

### **Caso 1: Cliente entra, chiede i regali per laurea**
1. Nuovo preventivo
2. Step 0: Maria Rossi, walk-in, nuovo cliente
3. Step 1: "Vuole un regalo per laurea" → seleziona "Laurea" da occasione
4. Step 2: "Le propongo una targa con incisione + nome completo della laureata"
5. Step 3: Importo 65€
6. Step 4: Accetta subito → "Sì, subito"
7. → Converti in ordine e fissa la consegna a domani

### **Caso 2: Cliente WhatsApp, dice "ci penso"**
1. Nuovo preventivo
2. Step 0: Luca Bianchi, WhatsApp
3. Step 1: "Vuole un'etichetta per bottiglie personalizzate, budget 300€"
4. Step 2: "Propongo grafica personalizzata con logo azienda"
5. Step 3: Importo 350€ (superiore al budget, ma è una proposta)
6. Step 4: "In attesa", richiamare il 25 gennaio
7. → Vedi la card in Tab 1 "In attesa di risposta"
8. Il 25 gennaio: clicca il bottone WhatsApp → contatta Luca
9. Luca dice "va bene" → modifica status a "Sì, subito" e converti in ordine

### **Caso 3: Azienda che vuole un preventivo per buoni regalo**
1. Nuovo preventivo
2. Step 0: Acme SpA, email, è_ente checkbox
3. Step 1: "Buoni regalo personalizzati da 50€ per clienti fedeli"
4. Step 2: "Kit di 50 buoni + packaging personalizzato"
5. Step 3: Importo 2.500€
6. Step 4: "Accettato, ma dopo" (devono fare delibera) → fissa richiamata per il 10 febbraio

---

## 📈 Come leggere l'Analytics

### Scenario 1: Tasso di conversione basso (30% preventivo/ascolto)
- **Significa**: molti clienti che chiedono cose non riesci a fare
- **Azione**: metti sul sito prima di cosa sei capace, seleziona meglio il target

### Scenario 2: Accettano il preventivo ma rari "subito" (10% subito su 60% accettati)
- **Significa**: molti clienti che rimandano la consegna
- **Azione**: comunica chiaramente i tempi di consegna già all'ascolto

### Scenario 3: Valore medio preventivo > valore medio ordine
- **Significa**: quando accettano tendono a negoziare al ribasso
- **Azione**: impara a negoziare al momento del preventivo, non dopo

---

## 📝 Tracciamento anonimo vs nominativo

Attenzione: il numero di telefono **non è obbligatorio**. Per un cliente che dice "ci penso" senza lasciare contatti:
- Puoi comunque salvare la card del funnel
- Ma non puoi cliccare WhatsApp/Email
- La richiamata rimane nei tuoi promemoria (Agenda), non nel funnel

---

## 🔗 Integrazione con gli ordini

La tabella `funnel_steps` ha una colonna `ordine_id` che si riempie quando:
1. Clicchi "Converti in ordine"
2. Viene creato un ordine nuovo
3. L'ordine ottiene un ID
4. Quel link viene registrato nel preventivo

Così puoi **tracciare l'intero percorso**: preventivo → ordine → consegna → pagamento → recensione.

Nel futuro potresti aggiungere una dashboard che mostra "di tutti i preventivi accettati, quanti sono poi stati consegnati a tempo?", etc.

---

## ⚙️ Configurazione tecnica

### Database
Nuova tabella: `funnel_steps` in Supabase.
Migration: `20261221000001_add_funnel_steps.sql`

### Pagine
- `/funnel` → pagina principale con i 3 tab
- Componenti nella cartella `src/app/(dashboard)/funnel/components/`

### Server actions
File: `src/actions/funnel.ts`
- `getFunnelSteps(filters)` → lista preventivi
- `getFunnelStep(id)` → dettagli singolo preventivo
- `createFunnelStep(input)` → crea nuovo preventivo
- `updateFunnelStep(id, updates)` → modifica preventivo
- `deleteFunnelStep(id)` → elimina preventivo
- `getFunnelMetrics(dataInizio, dataFine)` → calcola analytics

---

## 🚀 Prossimi passi

Una volta che usi il funnel tracker:
1. **Verifica i dati** per 1-2 settimane
2. **Leggi l'analytics** e capire dove perdi clienti
3. **Automatizza** il link ordine/preventivo (già fatto)
4. **Monitora il tasso di conversione** per migliorare la consulenza

Buona fortuna! 🍀

