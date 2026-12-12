const chooser = document.querySelector(".chooser")
if (chooser) {
    const display = document.querySelector("#preview img")
    const buttons = [...chooser.querySelectorAll("button")]
    chooser.hidden = false
    for (const button of buttons) {
        button.addEventListener("click", () => {
            for (const item of buttons) item.setAttribute("aria-pressed", String(item === button))
            display.src = button.dataset.picture
            display.alt = button.dataset.alt
        })
    }
}
function openQuestion() {
    const question = document.getElementById(location.hash.slice(1))
    if (question?.tagName === "DETAILS") question.open = true
}
openQuestion()
window.addEventListener("hashchange", openQuestion)
