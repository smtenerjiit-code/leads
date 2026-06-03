// 1) Deploy google-apps-script.gs as a Web App.
// 2) Paste your Web App URL below.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbysTih89nb0wRy0DkJR8VO9RWMyBsp1Xrk9wstXfNzIsZzNo_O9NjMowRWzx98agbjC/exec";

const form = document.getElementById("leadForm");
const btn = document.getElementById("submitBtn");
const msg = document.getElementById("formMessage");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  msg.textContent = "";
  msg.className = "message";

  if (GOOGLE_SCRIPT_URL.includes("PASTE_YOUR")) {
    msg.textContent = "Google Apps Script URL is missing.";
    msg.classList.add("error");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Submitting...";

  const data = Object.fromEntries(new FormData(form).entries());

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    form.reset();
    msg.textContent = "Thank you. Your information has been received successfully.";
    msg.classList.add("success");
  } catch (error) {
    msg.textContent = "Submission failed. Please try again.";
    msg.classList.add("error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Submit Information";
  }
});
