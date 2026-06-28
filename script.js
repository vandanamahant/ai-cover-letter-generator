const form = document.getElementById("coverLetterForm");

const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const companyInput = document.getElementById("company");
const skillsInput = document.getElementById("skills");

const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const loading = document.getElementById("loading");
const result = document.getElementById("result");

const counter = document.getElementById("count");

const resume = document.getElementById("resume");

skillsInput.addEventListener("input", () => {

    counter.textContent = skillsInput.value.length;

});

clearBtn.addEventListener("click", () => {

    result.textContent = "Your AI generated cover letter will appear here...";

    counter.textContent = "0";

    loading.style.display = "none";

});

generateBtn.addEventListener("click", generateCoverLetter);

async function generateCoverLetter() {

    const name = nameInput.value.trim();

    const role = roleInput.value.trim();

    const company = companyInput.value.trim();

    const skills = skillsInput.value.trim();

    if (!name || !role || !company || !skills) {

        alert("Please fill all required fields.");

        return;

    }

    generateBtn.disabled = true;

    loading.style.display = "block";

    result.textContent = "";

    try {

        const response = await fetch("http://localhost:3000/generate", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                name,

                role,

                company,

                skills

            })

        });

        const data = await response.json();
                if (!response.ok || !data.success) {

            throw new Error(data.message || "Failed to generate cover letter.");

        }

        result.textContent = data.letter;

    } catch (error) {

        console.error(error);

        result.textContent =
`Unable to generate the cover letter.

Please check:
• Server is running.
• Internet connection is available.
• Gemini API key is valid.

Error: ${error.message}`;

    } finally {

        loading.style.display = "none";

        generateBtn.disabled = false;

    }

}

copyBtn.addEventListener("click", async () => {

    const text = result.textContent.trim();

    if (
        text === "" ||
        text === "Your AI generated cover letter will appear here..."
    ) {

        alert("No cover letter available to copy.");

        return;

    }

    try {

        await navigator.clipboard.writeText(text);

        copyBtn.innerHTML =
        '<i class="fa-solid fa-check"></i> Copied';

        setTimeout(() => {

            copyBtn.innerHTML =
            '<i class="fa-regular fa-copy"></i> Copy';

        },2000);

    } catch (error) {

        alert("Copy failed.");

    }

});