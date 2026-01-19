import { getFormData } from './get-form-data.js';
import { validateForm } from './validate-form.js';
import { calculateTax } from './calculate-tax.js';
import { createResultView } from './create-result-view.js';

import { backToForm } from './back-to-form.js';
import { toPrint } from './to-print.js';

export function main(e, formId, parentElementId, tableId) {

e.preventDefault()

// TODO: Validar no backend
var protocol = getFormData(formId);

const isValid = validateForm(protocol)

if (!isValid) {
window.alert("Há campos obrigatórios que não foram preenchidos.")
} else {
var result = calculateTax(protocol);
createResultView(
    result,
    protocol, 
    parentElementId, 
    tableId,
    formId
);

document.getElementById("back").addEventListener("click", e => {
    e.preventDefault;
    backToForm(tableId, formId);
});

document.getElementById("print").addEventListener("click", e => {
    e.preventDefault;
    toPrint();
});

}
}