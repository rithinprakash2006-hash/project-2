function analyzeReview() {
    const review = document.getElementById("reviewInput").value.trim();
    const resultBox = document.getElementById("resultBox");

    if (review.length < 5) {
        alert("Please enter a meaningful review.");
        return;
    }

    // Simple sentiment keywords
    const positiveWords = ["good", "great", "amazing", "awesome", "loved", "excellent", "masterpiece"];
    const negativeWords = ["bad", "boring", "terrible", "awful", "hate", "poor", "worst"];

    let score = 0;

    // Count keyword matches
    positiveWords.forEach(word => {
        if (review.toLowerCase().includes(word)) score += 1;
    });

    negativeWords.forEach(word => {
        if (review.toLowerCase().includes(word)) score -= 1;
    });

    // Determine sentiment
    let sentiment = "";
    let summary = "";

    if (score > 0) {
        sentiment = "Positive";
        summary = "The review indicates that the viewer enjoyed the movie.";
    } else if (score < 0) {
        sentiment = "Negative";
        summary = "The review suggests the viewer did not like the movie.";
    } else {
        sentiment = "Neutral";
        summary = "The review is balanced or unclear in sentiment.";
    }

    // Update result box
    document.getElementById("sentiment").textContent = sentiment;
    document.getElementById("sentiment").className = sentiment.toLowerCase();
    document.getElementById("score").textContent = score;
    document.getElementById("summary").textContent = summary;

    resultBox.classList.remove("hidden");
}