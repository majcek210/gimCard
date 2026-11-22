const form = document.getElementById("generate-form")
const code = document.querySelector(".code_showcase code")
const showcacseContainer = document.getElementById("preview-container")
const cardPreview = document.getElementById("card-preview")
const usernameInput = document.getElementById("username")
const copyCodeButton = document.getElementById("copy_btn_code")

const themeSelect = document.getElementsByName("theme")
const cardStyleSelect = document.getElementById("card_style")

//properties
const commits = document.getElementById("commits")
const totalstars = document.getElementById("total_stars")
const pull_requests = document.getElementById("pull_requests")

//showcase
const showcase_format = document.getElementById("showcase_format")


form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const cardStyle = cardStyleSelect?.value || "classic"
    const isThemeSelected = document.querySelector('input[name="theme"]:checked')

    if (!username) {
        alert("Please enter username!")
        return
    }
    if (!isThemeSelected) {
        alert("Please select a theme")
        return
    }

    const theme = isThemeSelected.value;

    const params = new URLSearchParams({
        username,
        theme,

        commits: String(commits.checked),
        stars: String(totalstars.checked),
        pull_requests: String(pull_requests.checked),
        card_style: cardStyle
    })


    const imageUrl = `${window.location.origin}/api/generate?${params}`

    let codeContent = "Failed to load."
    switch (showcase_format.value) {
        case "markdown":
            codeContent = `![image](${imageUrl})`
            break
        case "html":
            codeContent = `<img src="${imageUrl}" alt="Gimcard" />`
            break
        default:
            codeContent = imageUrl
            break
    }

    code.textContent = codeContent;

    cardPreview.src = imageUrl
    showcacseContainer.hidden = false
    copyCodeButton.hidden = false
    
})

copyCodeButton.addEventListener("click", () => {
    const text = code.textContent
    if (text) {
        navigator.clipboard.writeText(text)
            .then(() => console.log("Copied!"))
            .catch(err => console.error("Copy failed! Error: ", err))
    }
})