function scoreResume(extracted) {
    return {
        extractedSkills: extracted.skills,
        score: Math.floor(Math.random() * 20) + 80,  // demo random score
        suggestions: ["Add BERT", "Add Docker", "Improve summary section"]
    };
}
