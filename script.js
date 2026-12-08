const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  navLinks.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const projectDialog = document.querySelector("#project-dialog");
const projectDialogClose = projectDialog.querySelector(".dialog-close");
const projectDialogContact = projectDialog.querySelector(".dialog-cta");
const projectTriggers = document.querySelectorAll("[data-project]");
let lastProjectTrigger = null;

const projectDetails = {
  cafe: {
    title: "Café Moka",
    category: "Concept fictif · Café de quartier",
    summary: "Un site vitrine chaleureux pour donner envie de pousser la porte d’un café de quartier.",
    need: "Présenter l’adresse, les horaires et la carte, tout en donnant un aperçu de l’ambiance du lieu.",
    mood: "Des tons café et crème, des matières douces et une typographie éditoriale pour une atmosphère conviviale.",
    ux: "Les informations pratiques et la carte restent faciles à trouver, avec une navigation courte pensée aussi pour le mobile.",
  },
  botanica: {
    title: "Botanica",
    category: "Concept fictif · Boutique bien-être",
    summary: "Une boutique en ligne douce et lisible pour une marque de soins imaginée autour du naturel.",
    need: "Aider les visiteurs à comprendre les produits et à choisir simplement un rituel adapté.",
    mood: "Une palette végétale, des tons terre cuite et une composition aérée qui évoque le calme sans surcharger.",
    ux: "Des catégories claires, des fiches produit faciles à parcourir et des appels à l’action visibles sur petit écran.",
  },
  "forme-libre": {
    title: "Forme Libre",
    category: "Concept fictif · Studio créatif",
    summary: "Un portfolio expressif qui laisse les projets prendre la première place.",
    need: "Montrer la diversité d’un studio créatif et aider les prospects à comprendre son univers en quelques instants.",
    mood: "Une direction artistique audacieuse, des formes graphiques et des contrastes assumés pour une identité mémorable.",
    ux: "Une entrée rapide vers les projets, des visuels généreux et une navigation concise pour garder le parcours fluide.",
  },
  horizon: {
    title: "Atelier Horizon",
    category: "Concept fictif · Architecture & intérieurs",
    summary: "Un portfolio épuré pour un atelier d’architecture qui veut présenter sa démarche et ses réalisations.",
    need: "Mettre en valeur les projets, expliquer l’approche de l’atelier et faciliter une première prise de contact.",
    mood: "Des teintes minérales, une grille éditoriale et des espaces généreux inspirés des matières architecturales.",
    ux: "Les réalisations sont prioritaires, les informations de projet sont hiérarchisées et le contact reste accessible.",
  },
};

projectTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const project = projectDetails[trigger.dataset.project];
    if (!project) throw new Error(`Projet inconnu : ${trigger.dataset.project}`);

    lastProjectTrigger = trigger;
    projectDialog.querySelector("#dialog-title").textContent = project.title;
    projectDialog.querySelector("#dialog-category").textContent = project.category;
    projectDialog.querySelector("#dialog-summary").textContent = project.summary;
    projectDialog.querySelector("#dialog-need").textContent = project.need;
    projectDialog.querySelector("#dialog-mood").textContent = project.mood;
    projectDialog.querySelector("#dialog-ux").textContent = project.ux;
    projectDialog.showModal();
  });
});

projectDialogClose.addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener("close", () => {
  if (lastProjectTrigger) lastProjectTrigger.focus();
});
projectDialogContact.addEventListener("click", () => projectDialog.close());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectDialog.open) projectDialog.close();
});

const quickChatToggle = document.querySelector("#quick-chat-toggle");
const quickChatPanel = document.querySelector("#quick-chat-panel");
const quickChatClose = document.querySelector("#quick-chat-close");
const quickChatForm = document.querySelector("#quick-chat-form");
const quickChatInput = document.querySelector("#quick-chat-input");
const quickChatMessages = document.querySelector("#quick-chat-messages");
const quickChatSuggestions = document.querySelectorAll("[data-chat-question]");

function setQuickChatOpen(isOpen) {
  quickChatPanel.hidden = !isOpen;
  quickChatToggle.setAttribute("aria-expanded", String(isOpen));
  quickChatToggle.setAttribute("aria-label", isOpen ? "Fermer le chat express" : "Ouvrir le chat express");
  if (isOpen) quickChatInput.focus();
  else quickChatToggle.focus();
}

function addQuickChatMessage(text, sender) {
  const message = document.createElement("p");
  message.className = `chat-message chat-message-${sender}`;
  message.textContent = text;
  quickChatMessages.append(message);
  quickChatMessages.scrollTop = quickChatMessages.scrollHeight;
}

function getQuickChatAnswer(question) {
  const normalizedQuestion = question.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  if (["tarif", "prix", "cout", "budget"].some((word) => normalizedQuestion.includes(word))) {
    return "Les packs commencent à 190 € pour un site One-Page, 390 € pour un site vitrine et 90 € pour une maquette Figma. Les montants exacts dépendent du contenu et du périmètre. Un tarif de lancement de 150–200 € est aussi possible pour les trois premiers projets.";
  }
  if (["delai", "temps", "longtemps", "semaine"].some((word) => normalizedQuestion.includes(word))) {
    return "Un site vitrine classique prend généralement 2 à 5 semaines, selon le nombre de pages, la préparation des contenus et les retours de validation.";
  }
  if (["logo", "texte", "contenu", "photo"].some((word) => normalizedQuestion.includes(word))) {
    return "Pas besoin d’avoir tout prêt pour commencer. On peut clarifier ensemble les contenus à préparer. La rédaction longue ou la création complète d’une identité peuvent faire l’objet d’un devis séparé.";
  }
  if (["modifier", "modification", "apres", "autonomie"].some((word) => normalizedQuestion.includes(word))) {
    return "Oui, on peut prévoir une solution adaptée pour que tu modifies certains textes ou visuels après la livraison, avec une courte prise en main.";
  }
  if (["reservation", "stock", "boutique", "paiement"].some((word) => normalizedQuestion.includes(word))) {
    return "Les offres actuelles privilégient les sites simples et légers. Une réservation avancée, une boutique complexe ou une gestion de stock demande une étude spécifique avant de confirmer ce qui est réalisable.";
  }
  if (["devis", "contact", "parler", "e-mail", "email"].some((word) => normalizedQuestion.includes(word))) {
    return "Tu peux remplir le formulaire de contact : il préparera un e-mail avec les informations saisies, que tu pourras vérifier et envoyer depuis ton application de messagerie.";
  }

  return "Je n’ai pas de réponse automatique à cette question. Écris-moi directement par e-mail et je te répondrai personnellement.";
}

function answerQuickChat(question) {
  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) return;

  addQuickChatMessage(trimmedQuestion, "visitor");
  addQuickChatMessage(getQuickChatAnswer(trimmedQuestion), "bot");
}

quickChatToggle.addEventListener("click", () => {
  setQuickChatOpen(quickChatPanel.hidden);
});
quickChatClose.addEventListener("click", () => setQuickChatOpen(false));
quickChatSuggestions.forEach((suggestion) => {
  suggestion.addEventListener("click", () => {
    answerQuickChat(suggestion.dataset.chatQuestion);
    quickChatInput.focus();
  });
});
quickChatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  answerQuickChat(quickChatInput.value);
  quickChatInput.value = "";
  quickChatInput.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !quickChatPanel.hidden) setQuickChatOpen(false);
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("input", () => {
  formStatus.hidden = true;
  formStatus.replaceChildren();
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const subject = `Demande de projet — ${name}`;
  const body = [
    `Nom : ${name}`,
    `E-mail : ${formData.get("email")}`,
    `Type de projet : ${formData.get("projectType")}`,
    `Budget estimé : ${formData.get("budget") || "À définir ensemble"}`,
    "",
    "Message :",
    formData.get("message"),
  ].join("\n");
  const confirmation = document.createElement("span");
  confirmation.textContent = "Votre demande est prête. Ouvrez votre application e-mail pour l’envoyer : ";
  const emailLink = document.createElement("a");
  emailLink.href = `mailto:houotlola@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  emailLink.textContent = "envoyer ma demande";
  emailLink.className = "form-email-link";
  formStatus.replaceChildren(confirmation, emailLink);
  formStatus.hidden = false;
  formStatus.focus();
});
