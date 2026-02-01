// your js code goes here
function toggleVisibility() {
    const paragraph = document.getElementById('useless-paragraph');

    // Check the current display state
    if (paragraph.style.display === "none") {
        // If hidden, make it visible
        paragraph.style.display = "block";
    } else {
        // If visible (or default), hide it
        paragraph.style.display = "none";
    }
}