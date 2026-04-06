/**
 * Abstraktní třída PDU (Protocol Data Unit)
 */
class PDU {
    #payload; // Soukromý atribut

    constructor(payload) {
        // Pojistka proti vytvoření instance přímo z PDU
        if (this.constructor === PDU) {
            throw new Error("Nelze vytvořit instanci abstraktní třídy PDU.");
        }
        this.#payload = payload; // Bezpečné uložení dat
    }

    // Getter pro přístup k datům
    get payload() {
        return this.#payload;
    }

    getPayload() {
        return this.#payload;
    }

    // Setter pro zápis nových dat
    set payload(val) {
        this.#payload = val;
    }

    setPayload(val) {
        this.#payload = val;
    }

    // Abstraktní metoda - kontrakt pro potomky
    isValid() {
        throw new Error("Metoda 'isValid()' musí být implementována!");
    }
}

module.exports = PDU;