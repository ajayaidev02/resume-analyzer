function updateUI(data) {
    const output = document.getElementById("resultsOutput");

    output.textContent = `
Skills Found: ${data.extractedSkills.join(", ")}
Score: ${data.score}/100

Suggestions:
- ${data.suggestions.join("\n- ")}
    `;
}

function showLoading() {
    document.getElementById("resultsOutput").textContent = "Analyzing resume...";
}
