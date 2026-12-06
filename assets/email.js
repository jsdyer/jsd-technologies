/* Email obfuscation: first byte is the XOR key. This deters basic scrapers; it is not encryption. */
(function revealEmail(document) {
  "use strict";
  for (const placeholder of document.querySelectorAll("[data-jsd-email]")) {
    const encoded = placeholder.getAttribute("data-jsd-email") || "";
    if (!/^(?:[0-9a-f]{2}){2,}$/i.test(encoded)) continue;
    const key = parseInt(encoded.slice(0, 2), 16);
    let email = "";
    for (let i = 2; i < encoded.length; i += 2) {
      email += String.fromCharCode(parseInt(encoded.slice(i, i + 2), 16) ^ key);
    }
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) continue;
    const link = document.createElement("a");
    link.className = "button";
    link.textContent = email;
    link.setAttribute("href", "mailto:" + email);
    placeholder.replaceWith(link);
  }
})(document);
