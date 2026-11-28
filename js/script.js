// Send the email to Formspree without leaving the landing page.
const form = document.querySelector("#coffee-form");
const submitButton = form.querySelector("button");
const statusMessage = document.querySelector("#form-status");

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  statusMessage.className = "form-status";

  // Check that the form endpoint has been added.
  if (!FORM_ENDPOINT) {
    statusMessage.textContent = "The offer form is not connected yet. Please try again later.";
    statusMessage.classList.add("error");
    return;
  }

  // Ignore submissions that fill in the hidden spam field.
  if (form.elements._gotcha.value) {
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  form.setAttribute("aria-busy", "true");
  statusMessage.textContent = "Sending your request…";

  // Stop waiting after 15 seconds if the service cannot be reached.
  const controller = new AbortController();
  const timeout = setTimeout(function () {
    controller.abort();
  }, 15000);

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: new FormData(form),
      headers: { "Accept": "application/json" },
      signal: controller.signal
    });
    const result = await response.json();

    if (!response.ok || result.ok !== true) {
      throw new Error("Submission failed");
    }

    statusMessage.textContent = "Thanks! Your offer request was sent. Look out for a reply with the booking details.";
    statusMessage.classList.add("success");
    form.reset();
  } catch (error) {
    statusMessage.textContent = "Your request could not be confirmed. Please check your connection and try again. If it timed out, it may still have arrived.";
    statusMessage.classList.add("error");
  } finally {
    clearTimeout(timeout);
    submitButton.disabled = false;
    submitButton.innerHTML = 'Get my free coffee <span aria-hidden="true">↗</span>';
    form.removeAttribute("aria-busy");
  }
});
