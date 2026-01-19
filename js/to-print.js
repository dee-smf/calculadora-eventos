export function toPrint() {
const body = document.getElementById("body");
const nav = document.getElementById("navBar");

body.setAttribute("style", "background: none;");
nav.setAttribute("style", "display: none;");


print();

body.removeAttribute("style");
nav.removeAttribute("style");
}