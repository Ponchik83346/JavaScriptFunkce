// Krok 3a: výchozí zápis s var (zdvojí počítadlo při 2x vložení)
/* var pocetZobrazeni = (pocetZobrazeni || 0) + 1; */
var pocetZobrazeni = 0;
if (!window.__TELEMETRIE_HOTOVA){
    window.__TELEMETRIE_HOTOVA = true;
    window.__TELEMETRIE_ZOBRAZENI = 1;
    const idMereni = "TM-01"
    console.log("Telemetrie spuštěna:", idMereni, window.__TELEMETRIE_ZOBRAZENI);
} else{
    pocetZobrazeni++;
    console.warn("Dvojte nacteni");
}
// TODO (Krok 3b): zakomentujte var výše a vyzkoušejte na horní úrovni:
// const idMereni = "TM-01";  (při druhém načtení spadne na SyntaxError)

// TODO (Krok 3c): nahraďte pojistkou na window:
// if (window.__TELEMETRIE_HOTOVA) { ... console.warn(...) }
// else { window.__TELEMETRIE_HOTOVA = true; const idMereni = "TM-01"; window.__TELEMETRIE_ZOBRAZENI = 1; ... }
