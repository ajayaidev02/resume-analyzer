function parseResume(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
            const text = reader.result;
            const extracted = {
                rawText: text,
                skills: ["Python", "JavaScript", "HTML"]
            };
            resolve(extracted);
        };
        reader.readAsText(file);
    });
}
