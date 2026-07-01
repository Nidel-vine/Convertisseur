const tauxChange = {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.79,
    XOF: 650.0,
    JPY: 150.0,
    CAD: 1.37,
    CNY: 7.2
};

function formatMontant(valeur, devise) {
    const options = {
        style: 'currency',
        currency: devise,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    };

    try {
        return new Intl.NumberFormat('fr-FR', options).format(valeur);
    } catch (error) {
        return `${valeur.toFixed(2)} ${devise}`;
    }
}

function setResult(message, type = 'info') {
    const resultEl = document.getElementById('resultat');
    const messageEl = document.getElementById('message-resultat');
    resultEl.className = `result-card ${type}`;
    messageEl.innerHTML = message;
}

function validerMontant(montant) {
    return Number.isFinite(montant) && montant > 0;
}

function convertirDevises(event) {
    if (event) {
        event.preventDefault();
    }

    const montantInput = document.getElementById('montant');
    const depart = document.getElementById('devise-depart').value;
    const cible = document.getElementById('devise-cible').value;

    const montantText = montantInput.value.trim();
    if (!montantText) {
        setResult('Veuillez saisir un montant à convertir.', 'error');
        montantInput.focus();
        return;
    }

    const montant = parseFloat(montantText);
    if (!validerMontant(montant)) {
        setResult('Le montant doit être un nombre supérieur à 0.', 'error');
        montantInput.focus();
        return;
    }

    if (!tauxChange[depart] || !tauxChange[cible]) {
        setResult('Une devise sélectionnée est introuvable.', 'error');
        return;
    }

    if (depart === cible) {
        const montantAffiche = formatMontant(montant, depart);
        setResult(`<strong>${montantAffiche}</strong> est identique dans la devise sélectionnée.`, 'success');
        return;
    }

    const montantBaseUSD = montant / tauxChange[depart];
    const montantConverti = montantBaseUSD * tauxChange[cible];
    const montantDepartAffiche = formatMontant(montant, depart);
    const montantCibleAffiche = formatMontant(montantConverti, cible);

    setResult(`${montantDepartAffiche} équivaut à <strong>${montantCibleAffiche}</strong>.`, 'success');
}

function echangerDevises() {
    const depart = document.getElementById('devise-depart');
    const cible = document.getElementById('devise-cible');
    const temp = depart.value;
    depart.value = cible.value;
    cible.value = temp;
    convertirDevises();
}

window.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('conversion-form');
    const montantInput = document.getElementById('montant');
    const swapBtn = document.getElementById('swap-btn');
    const selects = document.querySelectorAll('select');

    form.addEventListener('submit', convertirDevises);
    swapBtn.addEventListener('click', echangerDevises);

    montantInput.addEventListener('input', () => {
        if (montantInput.value.trim()) {
            setResult('Entrez un montant et choisissez des devises pour voir votre conversion.', 'info');
        }
    });

    selects.forEach(select => {
        select.addEventListener('change', convertirDevises);
    });
});
