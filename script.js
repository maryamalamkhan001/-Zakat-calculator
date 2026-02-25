function animateValue(element, start, end, duration) {
    let range = end - start;
    let current = start;
    let increment = range / (duration / 16); // dynamic increment per frame (~60fps)
    let step = () => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            element.innerHTML = Math.round(end).toLocaleString();
        } else {
            element.innerHTML = Math.round(current).toLocaleString();
            requestAnimationFrame(step);
        }
    };
    requestAnimationFrame(step);
}

function calculateZakat() {
    const goldNisab = 87.48;
    const silverNisab = 612.36;

    let gold = parseFloat(document.getElementById("gold").value) || 0;
    let goldPrice = parseFloat(document.getElementById("goldPrice").value) || 0;
    let silver = parseFloat(document.getElementById("silver").value) || 0;
    let silverPrice = parseFloat(document.getElementById("silverPrice").value) || 0;
    let cash = parseFloat(document.getElementById("cash").value) || 0;

    let zakatGold = gold >= goldNisab ? gold * goldPrice * 0.025 : 0;
    let zakatSilver = silver >= silverNisab ? silver * silverPrice * 0.025 : 0;
    let zakatCash = cash > 0 ? cash * 0.025 : 0;

    let totalZakat = zakatGold + zakatSilver + zakatCash;

    // Prevent negative or NaN issues
    zakatGold = Math.max(0, zakatGold);
    zakatSilver = Math.max(0, zakatSilver);
    zakatCash = Math.max(0, zakatCash);
    totalZakat = Math.max(0, totalZakat);

    let resultDiv = document.getElementById("result");
    resultDiv.classList.add("show");
    resultDiv.innerHTML = `
        <p>💎 Zakat on Gold: PKR <span id="goldZakat">0</span></p>
        <p>🥈 Zakat on Silver: PKR <span id="silverZakat">0</span></p>
        <p>💵 Zakat on Cash: PKR <span id="cashZakat">0</span></p>
        <hr>
        <p><b>Total Zakat: PKR <span id="totalZakat">0</span></b></p>
    `;

    // Animate values smoothly
    animateValue(document.getElementById("goldZakat"), 0, Math.round(zakatGold), 800);
    animateValue(document.getElementById("silverZakat"), 0, Math.round(zakatSilver), 800);
    animateValue(document.getElementById("cashZakat"), 0, Math.round(zakatCash), 800);
    animateValue(document.getElementById("totalZakat"), 0, Math.round(totalZakat), 1000);
}