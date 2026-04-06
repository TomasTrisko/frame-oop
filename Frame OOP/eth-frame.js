const PDU = require('./pdu');

class EthFrame extends PDU {
    #dmac;
    #smac;
    #type;
    #fcs;

    constructor(dmac, smac, type, payload, fcs = null) {
        super(payload); // Volání konstruktoru rodiče

        if (!EthFrame.isValidMac(dmac) || !EthFrame.isValidMac(smac)) {
            throw new Error("Neplatný formát MAC adresy!");
        }

        this.#dmac = dmac;
        this.#smac = smac;
        this.#type = type;

        // Pokud není FCS zadáno, automaticky se vypočítá
        this.#fcs = fcs !== null ? fcs : this.calculateFcs();
    }

    static isValidMac(mac) {
        const regex = /^([0-9a-fA-F]{2}:){5}[0-9a-fA-F]{2}$/;
        return regex.test(mac); // Validace proti regulárnímu výrazu
    }

    calculateFcs() {
        // Algoritmus pro výpočet kontrolního součtu z metadat a dat
        const combined = this.#dmac + this.#smac + this.#type + this.payload;
        let hash = 0;
        for (let i = 0; i < combined.length; i++) {
            hash += combined.charCodeAt(i);
        }
        return hash;
    }

    #recalculateFcs() {
        this.#fcs = this.calculateFcs();
    }

    // Instanční gettery a settery
    get dmac() { return this.#dmac; }
    set dmac(val) {
        if (!EthFrame.isValidMac(val)) throw new Error("Neplatný formát MAC adresy!");
        this.#dmac = val;
        this.#recalculateFcs();
    }

    get smac() { return this.#smac; }
    set smac(val) {
        if (!EthFrame.isValidMac(val)) throw new Error("Neplatný formát MAC adresy!");
        this.#smac = val;
        this.#recalculateFcs();
    }

    get type() { return this.#type; }
    set type(val) {
        this.#type = val;
        this.#recalculateFcs();
    }

    get fcs() { return this.#fcs; }

    // Přepsání (override) setteru z PDU
    set payload(val) {
        super.payload = val;
        this.#recalculateFcs(); // Automatický re-hash
    }

    setPayload(val) {
        super.setPayload(val);
        this.#recalculateFcs(); // Automatický re-hash
    }

    isValid() {
        // Porovná uložené FCS s aktuálně vypočítaným
        return this.#fcs === this.calculateFcs();
    }

    corruptData() {
        // Úmyslné poškození dat pro testovací účely
        super.payload = "ERROR_DATA";
        this.#fcs = -1;
        console.log("--- Rámec byl úmyslně poškozen ---");
    }

    toString() {
        return `[EthFrame] SRC: ${this.#smac} DST: ${this.#dmac} DATA: ${this.payload}`;
    }
}

module.exports = EthFrame;