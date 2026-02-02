import * as fruit from "https://cdn.jsdelivr.net/npm/@fruit-ui/core@1.3.4/src/index.js";
import App from "./components/App.js";

function main() {
    const body = document.querySelector("body");
    fruit.appendChild(body, App);
}

window.addEventListener("load", main);
