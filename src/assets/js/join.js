// Sign-up pop-up (PRD R-5.1 to R-5.13). Loaded only on the landing page.
import { shouldAutoOpen, stripJoinParam } from "./join-url.js";

const JOINED_KEY = "ft_joined";
const SEND_TIMEOUT = 15000; // ms

const MESSAGES = {
  failure: "That didn't send. Check your connection and try again.",
  sending: "Sending…",
};

function readJoined() {
  try {
    return localStorage.getItem(JOINED_KEY) === "1";
  } catch {
    return false; // storage blocked (e.g. Safari private mode)
  }
}

function writeJoined() {
  try {
    localStorage.setItem(JOINED_KEY, "1");
  } catch {
    /* storage blocked: nothing to remember, Join still works */
  }
}

const dialog = document.getElementById("join-dialog");

if (dialog) {
  const form = dialog.querySelector(".join-form");
  const formView = dialog.querySelector("[data-join-form-view]");
  const success = dialog.querySelector("[data-join-success]");
  const submit = form.querySelector(".form-submit");
  const submitLabel = submit.textContent;
  const formError = form.querySelector(".form-error");
  const honeypot = form.querySelector("#join-website");
  const fields = [...form.querySelectorAll("input[required]")];
  let trigger = null;

  const showForm = () => {
    success.hidden = true;
    formView.hidden = false;
  };

  const open = (from) => {
    if (dialog.open) return;
    trigger = from || document.activeElement;
    if (!success.hidden) {
      form.reset();
      showForm();
    }
    dialog.showModal();
    document.documentElement.classList.add("join-open");
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("join-open");
    if (trigger && trigger.isConnected && typeof trigger.focus === "function") {
      trigger.focus({ preventScroll: true });
    }
    trigger = null;
  });

  // A click on the backdrop lands on the <dialog> itself; clicks on the panel land on its children.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
  dialog.querySelector("[data-join-close]").addEventListener("click", close);
  dialog.querySelector("[data-join-done]").addEventListener("click", () => {
    trigger = null; // focus moves to the program section instead
    close();
    const what = document.getElementById("what");
    if (what) {
      what.scrollIntoView();
      if (!what.hasAttribute("tabindex")) what.setAttribute("tabindex", "-1");
      what.focus({ preventScroll: true });
    }
  });

  document.querySelectorAll("[data-join]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      open(link);
    });
  });

  // Inline validation messages (R-5.10).
  const errorFor = (input) => document.getElementById(input.getAttribute("aria-describedby"));
  const showFieldError = (input) => {
    const slot = errorFor(input);
    const valid = input.checkValidity();
    input.setAttribute("aria-invalid", valid ? "false" : "true");
    if (slot) slot.textContent = valid ? "" : input.validationMessage;
    return valid;
  };
  fields.forEach((input) => {
    input.addEventListener(input.type === "checkbox" ? "change" : "blur", () => {
      if (input.getAttribute("aria-invalid")) showFieldError(input);
    });
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") showFieldError(input);
    });
  });

  const showSuccess = () => {
    formView.hidden = true;
    success.hidden = false;
    success.querySelector(".jd-success-title").focus();
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    formError.textContent = "";

    const results = fields.map(showFieldError);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      return;
    }

    // Spam trap (R-5.13): look successful, send nothing.
    if (honeypot.value !== "") {
      showSuccess();
      return;
    }

    const data = new FormData();
    data.append(form.dataset.entryName, form.querySelector("#join-name").value.trim());
    data.append(form.dataset.entryEmail, form.querySelector("#join-email").value.trim());

    submit.disabled = true;
    submit.textContent = MESSAGES.sending;
    try {
      // The response is opaque under no-cors: a resolved fetch counts as success (R-5.9).
      // A stalled connection gives up after SEND_TIMEOUT and shows the failure message.
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT);
      try {
        await fetch(form.action, { method: "POST", body: data, mode: "no-cors", signal: controller.signal });
      } finally {
        clearTimeout(timer);
      }
      writeJoined();
      form.reset();
      fields.forEach((input) => input.removeAttribute("aria-invalid"));
      showSuccess();
    } catch {
      formError.textContent = MESSAGES.failure; // entries are kept (R-5.12)
    } finally {
      submit.disabled = false;
      submit.textContent = submitLabel;
    }
  });

  // Auto-open for the join link (R-5.1, R-5.2, R-5.5).
  if (shouldAutoOpen(location.search, readJoined())) {
    open(null);
  }
  if (new URLSearchParams(location.search).has("join")) {
    history.replaceState(history.state, "", stripJoinParam(location.href));
  }
}
