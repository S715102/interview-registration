
const form = document.getElementById("registrationForm");

const scriptURL = "https://script.google.com/macros/s/AKfycbwE-9gLpDqBArQ4QVZkZSBtRfgOHSMS8ttGndJxBXezp1Hirwt_yykS_e2c0W3QfOXz/exec";

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;
    const resume = document.getElementById("resume").files[0];

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10 digit mobile number.");
        return;
    }

    if (!resume || resume.type !== "application/pdf") {
        alert("Please upload a PDF resume.");
        return;
    }

    if (resume.size > 5 * 1024 * 1024) {
        alert("Resume size must be less than 5 MB.");
        return;
    }

    const data = new URLSearchParams();

    data.append("name", name);
    data.append("email", document.getElementById("email").value);
    data.append("mobile", mobile);
    data.append("gender", document.getElementById("gender").value);
    data.append("dob", document.getElementById("dob").value);
    data.append("qualification", document.getElementById("qualification").value);
    data.append("skills", document.getElementById("skills").value);
    data.append("experience", document.getElementById("experience").value);

    const button = form.querySelector("button");

    button.disabled = true;
    button.textContent = "Submitting...";

    try {

        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: data
        });

        document.getElementById("message").style.color = "green";

        document.getElementById("message").textContent =
            "Thank you " + name + "! Registration submitted.";

        form.reset();

    } catch (error) {

        alert("Something went wrong. Please try again.");

    } finally {

        button.disabled = false;
        button.textContent = "Submit Registration";

    }

});
