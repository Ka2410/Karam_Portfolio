(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var whatsappNumber = "201211659075";

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    var fields = form.elements;
    var output = form.querySelector(".output_message");
    var name = (fields.name.value || "").trim();
    var email = (fields.email.value || "").trim();
    var subject = (fields.subject.value || "").trim();
    var message = (fields.message.value || "").trim();

    if (!name || message.length < 5) {
      if (output) output.textContent = "Please enter your name and a message of at least 5 characters.";
      return;
    }

    var body = [
      "Hello Karam,",
      subject ? "Subject: " + subject : "",
      message,
      "",
      "- " + name + (email ? " (" + email + ")" : "")
    ].filter(function (line) {
      return line !== "";
    }).join("\n");

    var url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(body);
    var popup = window.open(url, "_blank");

    if (popup) {
      popup.opener = null;
      if (output) output.textContent = "WhatsApp opened in a new tab.";
      form.reset();
      return;
    }

    if (output) {
      output.textContent = "Your browser blocked the new tab. Use this link: ";
      var fallback = document.createElement("a");
      fallback.href = url;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      fallback.textContent = "Continue to WhatsApp";
      output.appendChild(fallback);
    }
  });
})();
