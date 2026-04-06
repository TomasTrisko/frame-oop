const EthFrame = require('./eth-frame');
const PDU = require('./pdu');

try {
    const test = new PDU("data");
} catch (e) {
    console.log("Zachycena testovací výjimka z PDU: " + e.message + "\n");
}
// 1. Vytvoření platného rámce
const mujRamec = new EthFrame(
    "00:1A:2B:3C:4D:5E",
    "AA:BB:CC:DD:EE:FF",
    0x0800,
    "Ahoj, světe!"
);

console.log("Po vytvoření:");
console.log(mujRamec.toString());

// 2. Změna dat přes setter (FCS se samo opraví)
mujRamec.payload = "Nová data";
console.log("\nPo změně dat (přes setter):");
console.log(mujRamec.toString());

// 3. Úmyslné poškození (isValid by mělo být false)
mujRamec.corruptData();
console.log("\nPo útoku/chybě:");
console.log(mujRamec.toString());