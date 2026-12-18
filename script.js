const listaEsercizi = [
            {
                "id": "1",
                "consegna": "Ricostruire la tabella degli stati della federazione USA utilizzando i tag delle tabelle html",
                "file": "Esercizio_1/index.html"
            },
            {
                "id": "2",
                "consegna": "Modificare tabella esercizio 1 per eliminare i TAG table td tr th sostituendoli con il tag Div",
                "file": "Esercizio_2/index.html"
            },
            {
                "id": "3",
                "consegna": "Modificare Tabella esercizi precedenti con DISPLAY GRID e CSS esterno",
                "file": "Esercizio_3/index.html"
            },
            {
                "id": "4",
                "consegna": "Modificare Tabella esercizi precedenti con DISPLAY FLEXBOX e CSS esterno",
                "file": "Esercizio_4/index.html"
            },
            {
                "id": "JS 1 LAB",
                "consegna": "Modificare lo sfondo di un elemento div attraverso il click su un altro elemento",
                "file": "JS_1_T/index.html"
            },
            {
                "id": "JS 1",
                "consegna": "Contatore con robine belle",
                "file": "JS_1/index.html"
            },
            {
                "id": "JS 2_1",
                "consegna": "Semaforo Interattivo",
                "file": "JS_2/es1.html"
            },
            {
                "id": "JS 2_2",
                "consegna": "Contatore con Soglia e Reset",
                "file": "JS_2/es2.html"
            },
            {
                "id": "JS 2_3",
                "consegna": "Generatore di Scheda Profilo",
                "file": "JS_2/es3.html"
            },
            {
                "id": "JS 2_4",
                "consegna": "Configuratore Pizza (Checkbox + Select)",
                "file": "JS_2/es4.html"
            },
            {
                "id": "JS 2_5",
                "consegna": "Calcolo Spedizione (Radio Button + Input Number)",
                "file": "JS_2/es5.html"
            },
            {
                "id": "JS 2_6",
                "consegna": "Controllo Password Semplice (Input Text + Checkbox)",
                "file": "JS_2/es6.html"
            },
        ]
        const listaLen = listaEsercizi.length;

        const tabella = document.getElementById("tabella");

        for (let i = 0; i < listaLen; i++) {
            const nuovaRiga = document.createElement("tr");

            const id = document.createElement("td");
            id.textContent = listaEsercizi[i]["id"];

            const consegna = document.createElement("td");
            consegna.textContent = listaEsercizi[i]["consegna"];

            const link = document.createElement("td");
            const pulsanteLink = document.createElement("input");
            pulsanteLink.type = "button";
            pulsanteLink.value = `Vedi Esercizio`;
            pulsanteLink.setAttribute("onclick", `location.href='${listaEsercizi[i]["file"]}';`);
            link.append(pulsanteLink);

            nuovaRiga.append(id);
            nuovaRiga.append(consegna);
            nuovaRiga.append(link);

            tabella.append(nuovaRiga);
        }