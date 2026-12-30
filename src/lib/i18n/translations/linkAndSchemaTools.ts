import type { Locale } from "@/lib/i18n/config";
import type { IssueCode, ItemStatus } from "@/lib/tools/schemaValidator";
import type { LinkState } from "@/lib/tools/linkChecker";

/** Result texts of the schema validator and the internal link checker. */

/** Why a page could not be read. The API sends the key, not a sentence. */
export type FetchProblem = "input" | "blocked" | "status" | "network";

export interface SchemaUi {
  tabUrl: string;
  tabCode: string;
  codeLabel: string;
  codePlaceholder: string;
  errorCodeEmpty: string;
  problems: Record<Exclude<FetchProblem, "input">, string>;
  warningsFound: string;
  noneInCode: string;
  rdfa: string;
  rules: string;
  status: Record<ItemStatus, string>;
  /** {f} is replaced by the property name. */
  issues: Record<IssueCode, string>;
}

export interface LinkUi {
  problems: Record<Exclude<FetchProblem, "input">, string>;
  states: Record<LinkState, string>;
  notChecked: string;
  redirects: string;
}

export const schemaUi: Record<Locale, SchemaUi> = {
  en: {
    tabUrl: "Check a URL",
    tabCode: "Paste code",
    codeLabel: "JSON-LD or HTML code",
    codePlaceholder: "Paste a JSON-LD block, a <script> tag or the full HTML of a page",
    errorCodeEmpty: "Please paste some code first.",
    problems: {
      blocked: "This website blocks automated tools (status {s}). Open the page, copy its source code and use \"Paste code\".",
      status: "The page answered with status {s}. Check the URL.",
      network: "We could not reach this page. Check the URL, or use \"Paste code\".",
    },
    warningsFound: "Warnings",
    noneInCode: "No structured data found in this code.",
    rdfa: "This page also uses RDFa markup, which this tool does not check.",
    rules: "Google's rules",
    status: {
      error: "Fix needed",
      warning: "Can be improved",
      valid: "No issues found",
      unchecked: "Readable. We have no Google rich result rules for this type",
      retired: "Readable. Google no longer shows a rich result for this type",
    },
    issues: {
      invalidJson: "The JSON is broken, so search engines can't read this block. Look for a missing quote, an extra comma or an unclosed bracket.",
      emptyBlock: "This block is empty.",
      missingContext: "Add \"@context\": \"https://schema.org\".",
      missingType: "Add \"@type\" to say what this item is.",
      missingRequired: "Add {f}. Google requires it.",
      missingOneOf: "Add at least one of these: {f}. Google requires it.",
      merchantRequired: "Add {f}. Google requires it for merchant listings.",
      missingRecommended: "{f} is missing (recommended).",
      badPrice: "Write {f} as a plain number such as 19.99, without a currency sign or comma.",
      badDate: "Write {f} as a date like 2026-05-12.",
      fewBreadcrumbs: "Only one breadcrumb step. Google needs at least two to show breadcrumbs. This is normal on a homepage.",
    },
  },
  de: {
    tabUrl: "URL prüfen",
    tabCode: "Code einfügen",
    codeLabel: "JSON-LD- oder HTML-Code",
    codePlaceholder: "Fügen Sie einen JSON-LD-Block, ein <script>-Tag oder den HTML-Code einer Seite ein",
    errorCodeEmpty: "Bitte fügen Sie zuerst Code ein.",
    problems: {
      blocked: "Diese Website blockiert automatische Tools (Status {s}). Öffnen Sie die Seite, kopieren Sie den Quellcode und nutzen Sie „Code einfügen“.",
      status: "Die Seite antwortet mit Status {s}. Bitte prüfen Sie die URL.",
      network: "Wir konnten diese Seite nicht erreichen. Prüfen Sie die URL oder nutzen Sie „Code einfügen“.",
    },
    warningsFound: "Warnungen",
    noneInCode: "In diesem Code wurden keine strukturierten Daten gefunden.",
    rdfa: "Diese Seite nutzt auch RDFa. Dieses Format prüft das Tool nicht.",
    rules: "Regeln von Google",
    status: {
      error: "Korrektur nötig",
      warning: "Kann verbessert werden",
      valid: "Keine Probleme gefunden",
      unchecked: "Lesbar. Für diesen Typ haben wir keine Rich-Result-Regeln von Google",
      retired: "Lesbar. Google zeigt für diesen Typ kein Rich Result mehr",
    },
    issues: {
      invalidJson: "Das JSON ist fehlerhaft, Suchmaschinen können diesen Block nicht lesen. Suchen Sie nach einem fehlenden Anführungszeichen, einem Komma zu viel oder einer offenen Klammer.",
      emptyBlock: "Dieser Block ist leer.",
      missingContext: "Ergänzen Sie \"@context\": \"https://schema.org\".",
      missingType: "Ergänzen Sie \"@type\", damit klar ist, worum es geht.",
      missingRequired: "Ergänzen Sie {f}. Google verlangt diese Angabe.",
      missingOneOf: "Ergänzen Sie mindestens eine dieser Angaben: {f}. Google verlangt das.",
      merchantRequired: "Ergänzen Sie {f}. Google verlangt das für Händlereinträge.",
      missingRecommended: "{f} fehlt (empfohlen).",
      badPrice: "Schreiben Sie {f} als einfache Zahl wie 19.99, ohne Währungszeichen und Komma.",
      badDate: "Schreiben Sie {f} als Datum wie 2026-05-12.",
      fewBreadcrumbs: "Nur eine Breadcrumb-Stufe. Google braucht mindestens zwei, um Breadcrumbs anzuzeigen. Auf einer Startseite ist das normal.",
    },
  },
  fr: {
    tabUrl: "Vérifier une URL",
    tabCode: "Coller du code",
    codeLabel: "Code JSON-LD ou HTML",
    codePlaceholder: "Collez un bloc JSON-LD, une balise <script> ou le code HTML d'une page",
    errorCodeEmpty: "Collez d'abord du code.",
    problems: {
      blocked: "Ce site bloque les outils automatiques (statut {s}). Ouvrez la page, copiez son code source et utilisez « Coller du code ».",
      status: "La page répond avec le statut {s}. Vérifiez l'URL.",
      network: "Nous n'avons pas pu joindre cette page. Vérifiez l'URL ou utilisez « Coller du code ».",
    },
    warningsFound: "Avertissements",
    noneInCode: "Aucune donnée structurée trouvée dans ce code.",
    rdfa: "Cette page utilise aussi RDFa, un format que cet outil ne vérifie pas.",
    rules: "Règles de Google",
    status: {
      error: "À corriger",
      warning: "Peut être amélioré",
      valid: "Aucun problème trouvé",
      unchecked: "Lisible. Nous n'avons pas de règles Google pour ce type",
      retired: "Lisible. Google n'affiche plus de résultat enrichi pour ce type",
    },
    issues: {
      invalidJson: "Le JSON est invalide, les moteurs de recherche ne peuvent pas lire ce bloc. Cherchez un guillemet manquant, une virgule en trop ou une accolade non fermée.",
      emptyBlock: "Ce bloc est vide.",
      missingContext: "Ajoutez \"@context\": \"https://schema.org\".",
      missingType: "Ajoutez \"@type\" pour indiquer de quoi il s'agit.",
      missingRequired: "Ajoutez {f}. Google l'exige.",
      missingOneOf: "Ajoutez au moins un de ces champs : {f}. Google l'exige.",
      merchantRequired: "Ajoutez {f}. Google l'exige pour les fiches de marchand.",
      missingRecommended: "{f} est absent (recommandé).",
      badPrice: "Écrivez {f} sous forme de nombre simple, par exemple 19.99, sans symbole monétaire ni virgule.",
      badDate: "Écrivez {f} sous forme de date, par exemple 2026-05-12.",
      fewBreadcrumbs: "Un seul niveau de fil d'Ariane. Google en demande au moins deux pour l'afficher. C'est normal sur une page d'accueil.",
    },
  },
  es: {
    tabUrl: "Comprobar una URL",
    tabCode: "Pegar código",
    codeLabel: "Código JSON-LD o HTML",
    codePlaceholder: "Pega un bloque JSON-LD, una etiqueta <script> o el código HTML de una página",
    errorCodeEmpty: "Pega primero el código.",
    problems: {
      blocked: "Este sitio bloquea las herramientas automáticas (estado {s}). Abre la página, copia su código fuente y usa «Pegar código».",
      status: "La página responde con el estado {s}. Comprueba la URL.",
      network: "No hemos podido acceder a esta página. Comprueba la URL o usa «Pegar código».",
    },
    warningsFound: "Advertencias",
    noneInCode: "No se han encontrado datos estructurados en este código.",
    rdfa: "Esta página también usa RDFa, un formato que esta herramienta no comprueba.",
    rules: "Reglas de Google",
    status: {
      error: "Hay que corregirlo",
      warning: "Se puede mejorar",
      valid: "Sin problemas",
      unchecked: "Legible. No tenemos reglas de Google para este tipo",
      retired: "Legible. Google ya no muestra un resultado enriquecido para este tipo",
    },
    issues: {
      invalidJson: "El JSON no es válido y los buscadores no pueden leer este bloque. Busca una comilla que falta, una coma de más o una llave sin cerrar.",
      emptyBlock: "Este bloque está vacío.",
      missingContext: "Añade \"@context\": \"https://schema.org\".",
      missingType: "Añade \"@type\" para indicar qué es este elemento.",
      missingRequired: "Añade {f}. Google lo exige.",
      missingOneOf: "Añade al menos uno de estos campos: {f}. Google lo exige.",
      merchantRequired: "Añade {f}. Google lo exige para las fichas de comerciante.",
      missingRecommended: "Falta {f} (recomendado).",
      badPrice: "Escribe {f} como un número simple, por ejemplo 19.99, sin símbolo de moneda ni coma.",
      badDate: "Escribe {f} como una fecha, por ejemplo 2026-05-12.",
      fewBreadcrumbs: "Solo hay un nivel de migas de pan. Google necesita al menos dos para mostrarlas. Es normal en una página de inicio.",
    },
  },
  it: {
    tabUrl: "Controlla un URL",
    tabCode: "Incolla il codice",
    codeLabel: "Codice JSON-LD o HTML",
    codePlaceholder: "Incolla un blocco JSON-LD, un tag <script> o il codice HTML di una pagina",
    errorCodeEmpty: "Incolla prima il codice.",
    problems: {
      blocked: "Questo sito blocca gli strumenti automatici (stato {s}). Apri la pagina, copia il codice sorgente e usa \"Incolla il codice\".",
      status: "La pagina risponde con lo stato {s}. Controlla l'URL.",
      network: "Non siamo riusciti a raggiungere questa pagina. Controlla l'URL o usa \"Incolla il codice\".",
    },
    warningsFound: "Avvisi",
    noneInCode: "Nessun dato strutturato trovato in questo codice.",
    rdfa: "Questa pagina usa anche RDFa, un formato che questo strumento non controlla.",
    rules: "Regole di Google",
    status: {
      error: "Da correggere",
      warning: "Si può migliorare",
      valid: "Nessun problema trovato",
      unchecked: "Leggibile. Non abbiamo regole di Google per questo tipo",
      retired: "Leggibile. Google non mostra più un risultato avanzato per questo tipo",
    },
    issues: {
      invalidJson: "Il JSON non è valido e i motori di ricerca non possono leggere questo blocco. Cerca una virgoletta mancante, una virgola di troppo o una parentesi non chiusa.",
      emptyBlock: "Questo blocco è vuoto.",
      missingContext: "Aggiungi \"@context\": \"https://schema.org\".",
      missingType: "Aggiungi \"@type\" per indicare di cosa si tratta.",
      missingRequired: "Aggiungi {f}. Google lo richiede.",
      missingOneOf: "Aggiungi almeno uno di questi campi: {f}. Google lo richiede.",
      merchantRequired: "Aggiungi {f}. Google lo richiede per le schede del commerciante.",
      missingRecommended: "Manca {f} (consigliato).",
      badPrice: "Scrivi {f} come numero semplice, ad esempio 19.99, senza simbolo di valuta né virgola.",
      badDate: "Scrivi {f} come data, ad esempio 2026-05-12.",
      fewBreadcrumbs: "C'è un solo livello di breadcrumb. Google ne richiede almeno due per mostrarli. È normale su una homepage.",
    },
  },
  nl: {
    tabUrl: "URL controleren",
    tabCode: "Code plakken",
    codeLabel: "JSON-LD- of HTML-code",
    codePlaceholder: "Plak een JSON-LD-blok, een <script>-tag of de volledige HTML van een pagina",
    errorCodeEmpty: "Plak eerst code in het veld.",
    problems: {
      blocked: "Deze website blokkeert automatische tools (status {s}). Open de pagina, kopieer de broncode en gebruik \"Code plakken\".",
      status: "De pagina geeft status {s}. Controleer de URL.",
      network: "We konden deze pagina niet bereiken. Controleer de URL of gebruik \"Code plakken\".",
    },
    warningsFound: "Waarschuwingen",
    noneInCode: "Geen gestructureerde data gevonden in deze code.",
    rdfa: "Deze pagina gebruikt ook RDFa. Dat formaat controleert deze tool niet.",
    rules: "Regels van Google",
    status: {
      error: "Aanpassen",
      warning: "Kan beter",
      valid: "Geen problemen gevonden",
      unchecked: "Leesbaar. Voor dit type hebben we geen rich-result-regels van Google",
      retired: "Leesbaar. Google toont voor dit type geen rich result meer",
    },
    issues: {
      invalidJson: "De JSON klopt niet, dus zoekmachines kunnen dit blok niet lezen. Zoek naar een ontbrekend aanhalingsteken, een komma te veel of een haakje dat niet gesloten is.",
      emptyBlock: "Dit blok is leeg.",
      missingContext: "Voeg \"@context\": \"https://schema.org\" toe.",
      missingType: "Voeg \"@type\" toe, zodat duidelijk is wat dit item is.",
      missingRequired: "Voeg {f} toe. Google vereist dit.",
      missingOneOf: "Voeg minstens één van deze velden toe: {f}. Google vereist dit.",
      merchantRequired: "Voeg {f} toe. Google vereist dit voor verkopersvermeldingen.",
      missingRecommended: "{f} ontbreekt (aanbevolen).",
      badPrice: "Schrijf {f} als gewoon getal, zoals 19.99, zonder valutateken of komma.",
      badDate: "Schrijf {f} als datum, zoals 2026-05-12.",
      fewBreadcrumbs: "Er is maar één broodkruimel. Google heeft er minstens twee nodig om ze te tonen. Op een homepage is dit normaal.",
    },
  },
};

export const linkUi: Record<Locale, LinkUi> = {
  en: {
    problems: {
      blocked: "This website blocks automated tools (status {s}), so we can't read its links.",
      status: "The page answered with status {s}. Check the URL.",
      network: "We could not reach this page. Check the URL and try again.",
    },
    states: { ok: "OK", redirect: "Redirect", broken: "Broken", unchecked: "No answer" },
    notChecked: "Not checked",
    redirects: "Redirects",
  },
  de: {
    problems: {
      blocked: "Diese Website blockiert automatische Tools (Status {s}), daher können wir ihre Links nicht lesen.",
      status: "Die Seite antwortet mit Status {s}. Bitte prüfen Sie die URL.",
      network: "Wir konnten diese Seite nicht erreichen. Prüfen Sie die URL und versuchen Sie es erneut.",
    },
    states: { ok: "OK", redirect: "Weiterleitung", broken: "Defekt", unchecked: "Keine Antwort" },
    notChecked: "Nicht geprüft",
    redirects: "Weiterleitungen",
  },
  fr: {
    problems: {
      blocked: "Ce site bloque les outils automatiques (statut {s}), nous ne pouvons donc pas lire ses liens.",
      status: "La page répond avec le statut {s}. Vérifiez l'URL.",
      network: "Nous n'avons pas pu joindre cette page. Vérifiez l'URL et réessayez.",
    },
    states: { ok: "OK", redirect: "Redirection", broken: "Cassé", unchecked: "Sans réponse" },
    notChecked: "Non vérifié",
    redirects: "Redirections",
  },
  es: {
    problems: {
      blocked: "Este sitio bloquea las herramientas automáticas (estado {s}), así que no podemos leer sus enlaces.",
      status: "La página responde con el estado {s}. Comprueba la URL.",
      network: "No hemos podido acceder a esta página. Comprueba la URL e inténtalo de nuevo.",
    },
    states: { ok: "OK", redirect: "Redirección", broken: "Roto", unchecked: "Sin respuesta" },
    notChecked: "Sin comprobar",
    redirects: "Redirecciones",
  },
  it: {
    problems: {
      blocked: "Questo sito blocca gli strumenti automatici (stato {s}), quindi non possiamo leggere i suoi link.",
      status: "La pagina risponde con lo stato {s}. Controlla l'URL.",
      network: "Non siamo riusciti a raggiungere questa pagina. Controlla l'URL e riprova.",
    },
    states: { ok: "OK", redirect: "Reindirizzamento", broken: "Rotto", unchecked: "Nessuna risposta" },
    notChecked: "Non controllato",
    redirects: "Reindirizzamenti",
  },
  nl: {
    problems: {
      blocked: "Deze website blokkeert automatische tools (status {s}), dus we kunnen de links niet lezen.",
      status: "De pagina geeft status {s}. Controleer de URL.",
      network: "We konden deze pagina niet bereiken. Controleer de URL en probeer het opnieuw.",
    },
    states: { ok: "OK", redirect: "Redirect", broken: "Kapot", unchecked: "Geen antwoord" },
    notChecked: "Niet gecontroleerd",
    redirects: "Redirects",
  },
};
