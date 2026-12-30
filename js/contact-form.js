/*
  Sends the contact form to Netlify without leaving the page.
  "Sent" is only shown when the server says the message arrived.
  Without JavaScript the form still works and goes to thank-you.html.
*/
(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const button = form.querySelector("button[type='submit']");

  // Messages shown under the form, in both languages.
  const MESSAGES = {
    sending: {
      en: "Sending…",
      es: "Enviando…"
    },
    sent: {
      en: "Thank you. Your message was sent.",
      es: "Gracias. Tu mensaje fue enviado."
    },
    failed: {
      en: "The message could not be sent. Please email estebanrivasbasso@gmail.com.",
      es: "No se pudo enviar el mensaje. Escribe a estebanrivasbasso@gmail.com."
    }
  };
  let currentMessage = "";

  function showMessage(name) {
    currentMessage = name;
    status.textContent = name ? MESSAGES[name][window.getLanguage()] : "";
  }

  // Keep the message in the right language if the visitor switches.
  document.addEventListener("languagechanged", function () { showMessage(currentMessage); });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    button.disabled = true;
    showMessage("sending");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error("Server answered " + response.status);
      form.reset();
      showMessage("sent");
    } catch (error) {
      // What the visitor typed stays in the form so they can copy it.
      showMessage("failed");
    } finally {
      button.disabled = false;
    }
  });
})();
