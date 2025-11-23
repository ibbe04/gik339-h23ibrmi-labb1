/* -------------------------
   GIK339 - Labb 1 (ibra)
   script.js
   ------------------------- */

/* ======================
   Reflektion uppgift 2 (skriven i blockkommentar enligt instruktion)
   1. var, let och const och block:
      - var: funktion/global scope. Ignorerar block ({}). Variabler deklarerade med var blir
        tillgängliga utanför blocket (om inte deklarerade i funktion).
      - let och const: blockscope. De finns endast inuti { ... } där de deklarerats.
      - const går inte att reasignera (för primitiva värden); objekt som är const kan fortfarande ändras
        internt (egenskaper).
   2. console.log-placeringar:
      - Om du försöker console.log en block-scoped variabel (let/const) UTANFÖR blocket så
        kommer det att ge ReferenceError om du riktar dig mot en variabel som finns i TDZ eller
        om du försöker accessa en name som inte är definierad.
      - För att undvika krascher i slutversionen kan man logga med try/catch eller använda typeof
        (men vara försiktig: typeof på variabel i TDZ kan orsaka ReferenceError i vissa fall).
      - I den här filen använder vi try/catch för att demonstrera vad som händer utan att krascha.
   ====================== */

/* ---------------- Uppgift 2 - Variabler och scope ---------------- */
// Test: flera console.log före, inuti och efter block.
// Vi använder try/catch när vi försöker accessa variabler utanför deras scope för att undvika
// att scriptet kraschar (slutversionen ska vara felfri).

console.log("=== Uppgift 2: scope-test START ===");

// Före block: försök läsa a, b, c (säkert via try/catch)
try {
  console.log("Före block - a:", a);
} catch (e) {
  console.log("Före block - a: ReferenceError (a är ej deklarerad än eller ej i scope)");
}
try {
  console.log("Före block - b:", b);
} catch (e) {
  console.log("Före block - b: ReferenceError (b är ej deklarerad eller i TDZ)");
}
try {
  console.log("Före block - c:", c);
} catch (e) {
  console.log("Före block - c: ReferenceError (c är ej deklarerad eller i TDZ)");
}

{
  // Inom blocket
  var a = 100;     // var (ignorerar block scope)
  let b = 200;     // let (block scope)
  const c = 300;   // const (block scope)

  console.log("Inuti blocket - a:", a); // 100
  console.log("Inuti blocket - b:", b); // 200
  console.log("Inuti blocket - c:", c); // 300
}

console.log("Efter blocket:");
// Efter blocket: a är fortfarande tillgänglig eftersom det deklarerades med var.
try {
  console.log("Efter blocket - a:", a); // 100 (var är inte blockscope)
} catch (e) {
  console.log("Efter blocket - a: ReferenceError");
}
// För let och const kommer vi inte få exception tack vare try/catch (visar istället meddelande).
try {
  console.log("Efter blocket - b:", b);
} catch (e) {
  console.log("Efter blocket - b: ReferenceError (b är blockscoped, ej åtkomlig här)");
}
try {
  console.log("Efter blocket - c:", c);
} catch (e) {
  console.log("Efter blocket - c: ReferenceError (c är blockscoped, ej åtkomlig här)");
}

console.log("=== Uppgift 2: scope-test SLUT ===\n");

/* ======================
   Reflektion uppgift 3 (skriven i blockkommentar enligt instruktion)
   1. == vs ===:
      - == gör typkonvertering (coercion) före jämförelse, t.ex. '3' == 3 är true.
      - === gör strikt jämförelse utan typkonvertering, t.ex. '3' === 3 är false.
      - NaN === NaN är false — NaN är inte lika med något, inte ens sig själv.
   2. När ett uttryck står för sig självt i en ternary eller if:
      - uttrycket utvärderas för sitt truthy/falsy-värde. Om uttrycket är falsy (t.ex. undefined, null, 0, '', NaN)
        så räknas det som false i en if eller som vänster-sida i ?-operatorn.
   3. Vad NaN, undefined och null representerar:
      - NaN: Not-a-Number, resultat av ogiltig numerisk operation (t.ex. parseInt('abc') eller 0/0).
      - undefined: variabel som deklarerats men inte tilldelats ett värde, eller värde som saknas.
      - null: avsiktligt tomt/icke-värde — en developer-satt "ingen" värde.
   ====================== */

/* ---------------- Uppgift 3 - Jämförelser och specialvärden ---------------- */
console.log("=== Uppgift 3: jämförelser START ===");

console.log("'3' == 3 ->", '3' == 3);     // true (typkonvertering)
console.log("'3' === 3 ->", '3' === 3);   // false (olika typer)

console.log("NaN === NaN ->", NaN === NaN); // false, NaN är unikt
console.log("Number.isNaN(NaN) ->", Number.isNaN(NaN)); // true (rätt sätt att testa NaN)

console.log("null == undefined ->", null == undefined);   // true (== anser dem lika)
console.log("null === undefined ->", null === undefined); // false (olika typer)

/* Ternary: testa undefined som expression (undefined är falsy) */
let ternaryResult = (undefined) ? "undefined är truthy" : "undefined är falsy";
console.log("Ternary test för undefined:", ternaryResult);

console.log("=== Uppgift 3: jämförelser SLUT ===\n");

/* ---------------- Uppgift 4 - Funktioner ---------------- */

/* Reflektion uppgift 4 (blockkommentar enligt instruktion)
   1. Skillnad mellan funktionssätt:
      - Funktionsdeklaration (function foo() { ... }): hoistas — kan anropas innan deklarationen i koden.
      - Funktionsuttryck (const foo = function() { ... }): hoistas inte samma sätt; variabeln hoistas men
        tilldelningen görs först vid körning, så anrop före tilldelning ger error.
      - Arrowfunktion (const foo = () => { ... }): kort syntax, lexikal this (behöver inte eget this), hoistas inte.
      Jag valde arrowfunktion för enkel syntax och för att det är tydligt i modern JS.
   2. Varifrån kan du anropa funktioner:
      - Funktionsdeklaration kan anropas även ovanför deklarationen pga hoisting.
      - Funktionsuttryck och arrowfunktioner måste vara tilldelade innan anrop.
   3. Vad händer om du ändrar variabeln/parametern name:
      - Parametern name i funktionen är lokal för funktionen — ändringar där påverkar inte en global variabel
        med samma namn (skuggar den bara inom funktionsscopen).
      - En global variabel name kan ändras och då reflekteras ändringen utanför funktionen.
   4. Parameter vs variabel vs argument:
      - Parameter: namnet i funktionsdefinitionen (t.ex. function f(x) { ... } — x är parameter).
      - Argument: värdet du skickar in vid anrop (t.ex. f(3) — 3 är argument).
      - Variabel: en generell behållare i ett scope (let/const/var).
*/

/* Global variabel med samma namn som parametern */
let name = "ibra";
console.log("Global name (root scope):", name);

// Arrowfunktion greet som returnerar "Hej <name>"
const greet = (name) => {
  // name här är en parameter (lokal)
  console.log("Inuti greet - parameter name:", name);
  return `Hej ${name}`;
};

// Anropa greet med argument "ibra"
const greeting = greet("ibra");
console.log("Returvärde från greet:", greeting);

// Visa att global name inte ändrades av funktionen (parametern skuggar global endast inuti funktionen)
console.log("Global name efter anrop:", name);

/* ---------------- Extrauppgift (frivillig) - liten räknare (implementerad) ----------------
   - Vi använder prompt för att läsa två tal, validerar att input finns och är numerisk.
   - Returnerar både sträng, array och objekt (vi skriver ut dem).
   OBS: Prompt fungerar i Live Server när webbläsaren tillåter popup.
*/
function parseNumberInput(promptText) {
  const raw = prompt(promptText);
  if (raw === null) return null; // användaren avbröt
  const trimmed = raw.trim();
  if (trimmed === "") return NaN;
  const num = Number(trimmed);
  return num;
}

function smallCalculator() {
  const n1 = parseNumberInput("Ange tal 1 (tryck Cancel för att avbryta):");
  if (n1 === null) { console.log("Räknare avbröts (ingen input)."); return; }
  const n2 = parseNumberInput("Ange tal 2 (tryck Cancel för att avbryta):");
  if (n2 === null) { console.log("Räknare avbröts (ingen input)."); return; }

  if (Number.isNaN(n1) || Number.isNaN(n2)) {
    alert("Ogiltig input: båda värden måste vara siffror.");
    console.log("Ogiltig input för småtal: n1, n2", n1, n2);
    return;
  }

  const summa = n1 + n2;
  const produkt = n1 * n2;
  const lika = (n1 === n2);

  const str = `Summan är ${summa}, produkten är ${produkt} och talen är ${lika ? "lika" : "inte lika"}.`;
  const arr = [summa, produkt, lika];
  const obj = { summa, produkt, lika };

  console.log("Räknare - sträng:", str);
  console.log("Räknare - array:", arr);
  console.log("Räknare - objekt (console.table):");
  console.table([obj]); // wrapper-array för snygg tabell

  return { str, arr, obj };
}

// OBS: Kommentera in nedan rad om du vill köra extrauppgiften automatiskt vid laddning.
// smallCalculator();
