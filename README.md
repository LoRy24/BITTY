# BITTY · La rete della conoscenza

Portale della scuola primaria realizzato con Next.js App Router e TypeScript. La barra di navigazione legge la sessione sul server e mostra il profilo attivo anche sulle pagine pubbliche. Le aree personali controllano la sessione sul server a ogni richiesta. I vecchi indirizzi HTML reindirizzano alle pagine corrispondenti.

## Avvio in sviluppo

Servono Docker con Compose e, per generare la configurazione dal terminale, Node.js 22.12 o successivo. Dalla radice del progetto esegui:

```sh
node scripts/configure.mjs
docker compose -f compose.dev.yaml up -d --build --wait
```

Apri [BITTY su localhost:3000](http://localhost:3000). Il primo comando genera credenziali casuali in `.env` e conserva quelle già presenti negli avvii successivi. Se hai solo Docker, puoi eseguirlo con `docker run --rm -v "$PWD:/app" -w /app node:22-alpine node scripts/configure.mjs`.

Le modifiche in `src/` e `public/` sono visibili con il ricaricamento automatico. Dopo una modifica alle dipendenze riesegui il comando di build. Per i log e per fermare l’ambiente conservando i dati:

```sh
docker compose -f compose.dev.yaml logs -f app
docker compose -f compose.dev.yaml down
```

### Primo accesso

1. Apri [Prima configurazione](http://localhost:3000/setup-maestra). Inserisci il valore di `SETUP_TOKEN` dal file `.env`, un nome utente e una password di almeno 12 caratteri.
2. Dall’area maestre puoi creare altre insegnanti, pubblicare materiali per classe e materia e consultare i lavori personali degli studenti. La prima configurazione si chiude appena esiste una maestra.
3. Gli studenti si registrano su [/register](http://localhost:3000/register) scegliendo la classe e una password di almeno 10 caratteri. Ogni studente ritrova i propri lavori nell’area personale e i materiali condivisi attraverso la pagina della materia.

### Impostazioni personali

Dal menu del profilo si accede a `/impostazioni`, alla propria area e al logout. Il nome è facoltativo. Lo username serve per accedere e rimane univoco anche cambiando maiuscole e minuscole. Dopo il cambio password le altre sessioni vengono chiuse.

Le foto del profilo (JPG, PNG o WebP fino a 5 MB) vengono ritagliate al centro, ridimensionate a 256 × 256 pixel e conservate nel bucket privato. L’endpoint `/api/avatar` serve la foto dell’account autenticato.

## Servizi e persistenza

| Servizio | Funzione | Persistenza |
| --- | --- | --- |
| `app` | Next.js. Verifica le autorizzazioni e serve i download in streaming sulla porta interna 3000 | Immagine ricostruibile |
| `db` | PostgreSQL 17. Account, sessioni, classe, descrizioni e riferimenti agli oggetti | Volume `database` |
| `storage` | SeaweedFS con API S3. Crea il bucket privato `bitty` all’avvio e conserva i file | Volume `objects` |

PostgreSQL e lo storage sono raggiungibili sulla rete interna del progetto Compose. Il browser invia e riceve i file tramite Next.js. Il limite è 25 MiB per file. La galleria accetta JPG, JPEG, PNG, GIF e WEBP. Le sezioni documenti accettano anche PDF, DOC/DOCX, ODT, TXT, PPT/PPTX e XLS/XLSX.

All’avvio dell’app, `scripts/migrate.mjs` applica le migrazioni SQL pendenti in ordine e in transazione. Un lock PostgreSQL coordina gli avvii simultanei. Per evolvere lo schema aggiungi un nuovo file numerato in `db/`. Il database SQLite fornito con il progetto originale conteneva zero account e zero materiali.

Per un backup coerente, ferma i servizi prima di acquisire insieme i volumi `database` e `objects`. Conserva anche le credenziali di quell’ambiente. Ripristina entrambi i volumi con le stesse versioni dei servizi e con lo stesso nome di progetto Compose. I dati sopravvivono a `docker compose down` e ai redeploy. L’opzione `down -v` rimuove i volumi.

## Deploy automatico con Coolify

1. Pubblica i file del progetto nel repository Git. In Coolify crea una **Application** dal repository e scegli il branch da distribuire (in questo progetto è `master`).
2. Seleziona **Docker Compose** come build pack, la radice del repository come base directory e `/compose.yaml` come file. Il Dockerfile multistadio produce il server Next.js standalone e lo esegue con l’utente `node`.
3. Nelle variabili dell’applicazione inserisci valori di produzione distinti e stabili per `POSTGRES_PASSWORD`, `S3_ACCESS_KEY`, `S3_SECRET_KEY` e `SETUP_TOKEN`. Il generatore può produrre un set indipendente eseguendolo da una directory vuota. Metti i segreti nella configurazione runtime di Coolify.
4. Assegna il dominio HTTPS al servizio **app** sulla porta interna **3000**, per esempio `https://bitty.scuola.it:3000` nel campo dominio. Il sito pubblico risponde su HTTPS. I cookie di sessione della build di produzione richiedono HTTPS.
5. Abilita **Deploy on push** nelle impostazioni di deployment. Se usi un collegamento Git manuale, configura nel provider il webhook di push e il segreto indicati da Coolify. Avvia il primo deploy e verifica che il servizio app risulti healthy.
6. Visita `/setup-maestra` sul dominio pubblico per creare la prima maestra. Per verificare l’automazione, controlla nei Deployment Logs che il push successivo sul branch selezionato produca un deploy per quel commit.

Il controllo `GET /api/health` restituisce 200 quando lo schema PostgreSQL e il bucket rispondono, 503 quando una delle due dipendenze è indisponibile. Il Compose di produzione usa il proxy di Coolify per l’ingresso HTTP. Il Compose di sviluppo pubblica la porta 3000 sul loopback e usa volumi dedicati al progetto `bitty-dev`.

Riferimenti ufficiali per il deploy e i trigger Git. [Docker Compose in Coolify](https://coolify.io/docs/applications/builds/docker-compose) · [Deploy automatici](https://coolify.io/docs/applications/deployments/automatic-deployments) · [Webhook Git manuali](https://coolify.io/docs/applications/deployments/manual-webhooks).

## Struttura del codice

- `src/app/` contiene pagine, layout, azioni degli account e route HTTP. Le pagine riservate sono raggruppate in `(account)/`.
- `src/components/` contiene testata, navigazione, moduli e tabelle condivise.
- `src/lib/catalog.ts` definisce classi, materie, colori e sezioni. `globals.css` contiene i colori dei due temi e gli stili condivisi, `home.css` la home e la ragnatela, `interior.css` le pagine interne. Il selettore in `Navigation.tsx` segue il tema del sistema e salva le preferenze nel browser. Le animazioni rispettano `prefers-reduced-motion`.
- `src/lib/auth.ts` gestisce password con scrypt, cookie HttpOnly e sessioni con scadenza. `materials.ts`, `upload.ts` e `storage.ts` gestiscono permessi sui file, limiti di caricamento e accesso al bucket.
- `public/immagini/` conserva gli asset grafici del sito originale.

Per controllare i tipi e generare la build ottimizzata sul computer:

```sh
npm ci
npm run typecheck
npm run build
```
