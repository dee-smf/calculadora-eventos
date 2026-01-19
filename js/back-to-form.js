export function backToForm(tableId, formId) {
let viewElement = document.getElementById(tableId);
viewElement.remove();

let formElement = document.getElementById(formId);
formElement.removeAttribute("style");
};