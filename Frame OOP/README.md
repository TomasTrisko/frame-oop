# Síťová simulace: PDU a EthFrame

Tento školní projekt demonstruje základní principy objektově orientovaného programování (OOP) v JavaScriptu na příkladu síťových datových jednotek L2 vrstvy. Hlavním cílem byla ukázka dědičnosti, zapouzdření dat a práce s abstraktní třídou.

## Struktura souborů
* **`pdu.js`**: Abstraktní třída `PDU` reprezentující obecný balík s daty (`payload`). Záměrně z ní nelze tvořit prázdné instance.
* **`eth-frame.js`**: Třída `EthFrame` (dědí z PDU), představující konkrétní Ethernet rámec (MAC adresy, typ). Ukazuje plné zapouzdření (settery/gettery) a hlídá si vlastní chybový kontrolní součet (FCS).
* **`main.js`**: Ukázkový skript k otestování. Vytvoří platný rámec, změní mu data a nasimuluje chybu přenosu dat po síti.
* **`frame.md`**: Textové zadání požadavků projektu.

## Jak to spustit
Ke spuštění nepotřebujete nic instalovat, stačí mít základy Node.js. Spusťte konzoli ve složce s projektem a zadejte:

```bash
node main.js
```
