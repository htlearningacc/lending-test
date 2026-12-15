import { TEXTS } from "./texts.js";
import { openDb } from "./storage.js";

const app = document.getElementById("app");

function render(text) {
  app.replaceChildren();
  const h = document.createElement("h1");
  h.textContent = TEXTS.appTitle;
  const p = document.createElement("p");
  p.textContent = text;
  app.append(h, p);
}

async function start() {
  render(TEXTS.emptyApp);
  try {
    await openDb();
  } catch (err) {
    console.error(err);
    render(TEXTS.storageError);
  }
  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("sw.js");
    } catch (err) {
      console.error("Service worker registration failed", err);
    }
  }
}

start();
