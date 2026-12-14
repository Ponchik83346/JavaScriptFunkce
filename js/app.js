// ============================================================================
// Část 1 (Krok 2): Kontrola životního cyklu a konfigurace
// ============================================================================

console.group("[2] Inicializace");

if (!document.body || typeof KONFIGURACE === "undefined") {
  console.error(
    "[app.js] Inicializace selhala (readyState:",
    document.readyState + ", body:",
    document.body + ", KONFIGURACE:",
    typeof KONFIGURACE + ")"
  );
  console.groupEnd();
} else {
  console.log(document.readyState, document.body !=null, KONFIGURACE)
  // TODO (Krok 2): vypište document.readyState, document.body !== null a údaje z KONFIGURACE
  console.groupEnd();

  // ==========================================================================
  // Část 2 (Krok 4): Tři chyby způsobené var
  // ==========================================================================
  console.group("[4] Problémy s var");

  // 4a) Hoisting
const celkemVarW = zakladniTDPVar + 50; // před var -> NaN
console.warn("4a) var před deklarací:", celkemVarW, "W");
var zakladniTDPVar = 125;

// TODO (4a): výpočet před `let tdpCpu = 125;` (ReferenceError)
try {
  const celkemLetW = tdpCpu + 50; // tdpCpu je v TDZ -> ReferenceError
  console.log("4a) let před deklarací:", celkemLetW, "W");
} catch (err) {
  console.warn("Zachyceno v catch:", err.name, err.message);
}

let tdpCpu = 125;
console.log("4a) let po deklaraci:", tdpCpu + 50, "W");
  // TODO (4a): přidejte try/catch s výpočtem před `let tdpCpu = 125;` (ReferenceError)

  // 4b) Únik z bloku
  var pretaktovani = true;
  var rezerva = 1.15;
  if (pretaktovani) {
    var rezerva = 1.35;
    console.log("4b) v if bloku:", rezerva);
  }
  console.log("4b) mimo if blok:", rezerva);
  // TODO (4b): opravte pomocí const/let uvnitř bloku { ... }, aby venku zůstalo 1.15

  console.groupEnd();

  // ==========================================================================
  // Část 3 (Krok 5): Porovnávání == vs. ===
  // ==========================================================================
  console.group("[5] == vs. ===");

  const prazdnyVstup = "";
  const textTdp = "65";
  const testHodnoty = [null, undefined, 0, "", false];

  // TODO (5a): porovnejte v console.table() "" == 0 vs === a "65" == 65 vs ===;
  //            vypište rozdíl mezi "65" + 100 a Number("65") + 100

  // TODO (5b): projděte testHodnoty a v console.table() srovnejte h == null, h === null a !h

  console.groupEnd();

  // ==========================================================================
  // Část 4 (Krok 6): Výpočet příkonu PC sestavy
  // ==========================================================================
  console.group("[6] Výpočet příkonu sestavy");

  const sestava = [
    { nazev: "CPU Ryzen 7", kategorie: "cpu", tdp: 120, kusy: 1 },
    { nazev: "GPU RTX 4070", kategorie: "gpu", tdp: 220, kusy: 1 },
    { nazev: "SSD NVMe", kategorie: "disk", tdp: 8, kusy: 2 },
    { nazev: "Pasivní chladič", kategorie: "ostatni", tdp: 0, kusy: 1 },
    { nazev: "Deska + RAM", kategorie: "ostatni", tdp: "65", kusy: 1 },
    { nazev: "HDD (nevybráno)", kategorie: "disk", tdp: null, kusy: 1 },
    { nazev: "Ventilátor", kategorie: "ostatni", tdp: 4, kusy: 0 },
    { nazev: "Mechanika", kategorie: "ostatni", tdp: "neznamo", kusy: 1 },
  ];

  // TODO (Krok 6):
  // 1. Projděte `sestava` přes for...of: přeskočte (console.warn + continue) položky
  //    s kusy <= 0, chybějícím tdp (tdp == null || tdp === "") a po Number(tdp) s Number.isNaN() nebo < 0.
  // 2. Přes switch (kategorie) určete koeficient (gpu: 1.3, cpu: 1.2, disk: 1.1, jinak: 1.0).
  // 3. Spočítejte prikonW = Math.round(tdpW * kusy * koeficient * 10) / 10, uložte do pole a vypište console.table().
  // 4. Vynásobte součet KONFIGURACE.rezerva, zaokrouhlete zdroj na 50 W (Math.ceil(x / 50) * 50)
  //    a zkontrolujte limit KONFIGURACE.maxLimitW (console.error při překročení).

  console.groupEnd();
}

// 4c) Objekt window (deklarace na nejvyšší úrovni skriptu)
var interniDebugKlic = "cfg-998";
const bezpecnyKlic = "cfg-998";
let bezpecnyStav = "ok";
// TODO (4c): vypište přes console.table(), které z proměnných jsou na objektu window
console.table({
  interniDebugKlic : window.interniDebugKlic,
  bezpecnyKlic: window.bezpecnyKlic,
  bezpecnyStav: window.bezpecnyStav
});