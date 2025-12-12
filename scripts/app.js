function uploadResume() {
    const fileInput = document.getElementById("resumeInput");

    if (!fileInput.files[0]) {
        alert("Please upload a resume first.");
        return;
    }

    showLoading();

    const file = fileInput.files[0];

    parseResume(file)
        .then(extracted => {
            const score = scoreResume(extracted);
            updateUI(score);
        })
        .catch(err => console.error(err));
}
