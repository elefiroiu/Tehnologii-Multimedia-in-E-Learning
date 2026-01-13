// ============================
// LISTA PENTRU ANIMAȚIE
// ============================
let lista = [5, 3, 8, 1]; // lista de sortat vizual

// Funcția de sortare prin selecție
function sortareSelectie(lista) {
    for (let i = 0; i < lista.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < lista.length; j++) {
            if (lista[j] < lista[minIndex]) {
                minIndex = j;
            }
        }
        let temp = lista[i];
        lista[i] = lista[minIndex];
        lista[minIndex] = temp;
    }
    return lista;
}

// ============================
// FUNCȚIA DE AFIȘARE VIZUALĂ
// ============================
function afiseazaListaVizuala(lista) {
    const container = document.getElementById("lista-vizuala");
    if (!container) return; // verificăm dacă există div-ul

    container.innerHTML = ""; // golim containerul

    lista.forEach(numar => {
        const div = document.createElement("div");
        div.textContent = numar;
        div.style.display = "inline-block";
        div.style.width = "40px";
        div.style.height = "40px";
        div.style.lineHeight = "40px";
        div.style.margin = "5px";
        div.style.textAlign = "center";
        div.style.border = "1px solid #333";
        div.style.borderRadius = "5px";
        div.style.backgroundColor = "#3498db";
        div.style.color = "white";
        div.style.fontWeight = "bold";
        container.appendChild(div);
    });
}

// ============================
// ANIMAȚIE SORTARE PAS CU PAS
// ============================
function startSortare() {
    let i = 0;
    let listaCopy = [...lista]; // copiem lista originală
    let interval = setInterval(() => {
        if (i >= listaCopy.length - 1) {
            clearInterval(interval);
            return;
        }

        let minIndex = i;
        for (let j = i + 1; j < listaCopy.length; j++) {
            if (listaCopy[j] < listaCopy[minIndex]) {
                minIndex = j;
            }
        }

        // Schimbăm elementele
        let temp = listaCopy[i];
        listaCopy[i] = listaCopy[minIndex];
        listaCopy[minIndex] = temp;

        // Actualizăm vizual lista
        afiseazaListaVizuala(listaCopy);

        i++;
    }, 1000);
}

// ============================
// EXERCIȚII INTERACTIVE
// ============================
function sorteazaLista() {
    let input = document.getElementById("lista-utilizator").value;

    if (input.trim() === "") {
        alert("Te rog să introduci cel puțin un număr!");
        return;
    }

    // Transformăm inputul în lista de numere
    let listaUser = input
        .split(",")
        .map(x => x.trim())
        .filter(x => x !== "")
        .map(x => parseInt(x));

    // Verificăm dacă toate sunt numere valide
    if (listaUser.some(isNaN)) {
        alert("Te rog să introduci doar numere valide separate prin virgulă!");
        return;
    }

    let listaSortata = sortareSelectie([...listaUser]);
    document.getElementById("lista-sortata-user").textContent = listaSortata.join(", ");
}

// ============================
// CHART
// ============================
function afiseazaChart() {
    const ctx = document.getElementById('chartSortare');
    if (!ctx) return;

    const chart = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Pas 1', 'Pas 2', 'Pas 3', 'Pas 4'],
            datasets: [{
                label: 'Număr de comparații',
                data: [3, 2, 1, 0],
                backgroundColor: 'rgba(52, 152, 219, 0.7)'
            }]
        }
    });
}

// ============================
// INIȚIALIZĂRI LA ÎNCĂRCARE
// ============================
window.onload = () => {
    afiseazaListaVizuala(lista);
    afiseazaChart();
};
