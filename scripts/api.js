async function sendToBackend(text) {
    console.log("Sending to backend:", text);

    return {
        skillsMatched: ["Python", "NLP"],
        missingSkills: ["BERT", "Docker"],
        score: 78
    };
}
