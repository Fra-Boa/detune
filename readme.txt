DETUNE — sito statico

CONTENUTO
- index.html: pagina
- style.css: grafica
- script.js: legge automaticamente la line-up dal Google Sheet pubblicato in CSV

PUBBLICAZIONE GRATUITA CON NETLIFY
1. Estrai il file ZIP sul computer.
2. Vai su https://app.netlify.com/drop
3. Trascina la cartella "detune_site" (quella che contiene index.html) nell'area di caricamento.
4. Netlify pubblicherà il sito e mostrerà un indirizzo pubblico .netlify.app.
5. Conserva quell'indirizzo: sarà il link da trasformare in QR code.

AGGIORNARE LA LINE-UP
Modifica le righe nel Google Sheet. La pagina legge il CSV quando viene aperta.
Intestazioni richieste: ORARIO, ARTISTA, FOTO, SPOTIFY, SOUNDCLOUD.
Per le foto usa URL pubblici diretti alle immagini. I link musicali possono restare vuoti finché non li hai.

DATA E LOCATION
Quando saranno definite, apri script.js e modifica EVENT_DATE ed EVENT_LOCATION.

NOTA
Il foglio è pubblicato sul Web: i dati presenti nel foglio pubblicato sono visibili pubblicamente.
