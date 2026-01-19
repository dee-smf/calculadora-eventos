function createForm(parentEmentId, formId, mainFunctionName) {

const parentElement = document.getElementById(parentElementId);
const form = `
    <form id="${formId}" class="grid gap-0 row-gap-3">
    <fieldset class="row mb-3 border border-light-subtle rounded-2 p-4">
        <div class="input-row">
        <label class="form-label"  for="protocolId">Nro. Protocolo*: </label>
        <input class="form-control" id="protocolId" name="protocolId" type="number" required>
        </div>
        <div class="input-row">
        <label class="form-label"  for="taxPayerId">Inscrição Municipal: </label>
        <input class="form-control" name="taxPayerId" id="taxPayerId" type="number">
        </div>
        <div class="input-row">
        <label class="form-label"   for="area">Área*</label>
        <input class="form-control" type="number" name="area" id="area" value=0 required>
        </div>
        <label class="col">Local do evento*</label>
        <div class="col">
        <input type="radio" name="place" id="praia" value="praia" required>
        <label for="praia">Praia</label>
        </div>
        <div class="col">
        <input type="radio" name="place" id="cidade" value="cidade" required>
        <label for="praia">Cidade</label>
        </div>
    </fieldset>
    <fieldset class="row border border-light-subtle rounded-2 p-2">
        <div class="col">
        <input type="checkbox" name="toys" id="toys">
        <label for="toys">Brinquedos</label>
        </div>
        <div class="col">
        <input type="checkbox" name="foods" id="foods">
        <label for="foods">Alimentação</label>
        </div>
        
        <div class="col input-row">
        <label class="form-label" for="extraVendors">Ambulantes auxilares: </label>
        <input class="form-control" type="number" name="extraVendors" id="extraVendors" value=0>
        </div>
    </fieldset>
    <div class="d-grid p-0">
        <input class="btn btn-primary" type="submit" id="submit" onclick="${mainFunctionName}()">
    </div>
    </form>
`;

parentElement.innerHTML = form;

document.getElementById("submit").addEventListener("click", e => e.preventDefault());

};

function getFormData() {

const formElements = document.getElementById(formId).elements;
let formData = {};

for (let element of formElements) {
    
    const elementType = element.getAttribute("type");
    
    if ((elementType === null) || (elementType === "submit")
        || ((elementType === "radio") && !element.checked)) {
    continue;
    };

    const elementName = element.name;
    const elementValue = (elementType === "checkbox") ? element.checked : element.value;

    formData[elementName] = elementValue;

};
console.log(formData)
return formData;

}

function validateForm ({protocolId, place, area}) {
if ((protocolId === '') || (place === null) || (area === 0)) {
    return false
} else {
    return true
}
}

function calculateTax({
taxPayerId,
place,
area,
toys,
foods,
extraVendors
}) {

const instRegistred = taxPayerId === "";
let taxComponents = {};

function roundValues(value) {
    Math.round(value * 100) / 100
}

// Public Price
const areaTax = taxes["place"][place];
const publicPrice = area * areaTax;
taxComponents["publicPrice"] = publicPrice;

// TXFLO, TXFFACE, TXFD, TFHS, Street vendors
taxComponents["TXFLO"] = taxes["TXFLO"];
taxComponents["TXFFACE"] = instRegistred * taxes["TXFFACE"];
taxComponents["TXFD"] = instRegistred * taxes["TXFD"] * toys;
taxComponents["TXHS"] = instRegistred * taxes["TXHS"] * foods;
taxComponents["extraVendors"] = extraVendors * taxes["extraVendors"];

// Total
let total = Object.values(taxComponents)
                    .reduce((cum, value) => cum + value);
taxComponents["total"] = total;

return taxComponents; // TODO: roundness

};

function createResultView(
result,
protocol,
parentId,
resultViewId,
formId
) {

function viewValues(value) {
    let parsedValue = parseFloat(value);
    if (parsedValue) {
    return new Intl.NumberFormat("pt-BR", {
        style : "currency",
        currency : "BRL"
    }).format(parsedValue)
    } else {
    return ""
    }
}

function createComponentRow(componentName, componentValue) {
    const viewNames = {
    publicPrice : "Preço público",
    TXFLO : "T. F. L. para ocupação e permanência em áreas públicas",
    TXFFACE : "T. F. Feirante, Ambulante e Comércio Eventual",
    TXFD : "Diversões Públicas",
    TXHS : "T. F. de Higiene e Saúde",
    extraVendors : "Ambulantes auxiliares"
    };

    let isTotal = componentName === "total";
    let isZero = viewValues(componentValue) === "";
    if (isTotal || isZero) {
    return "";
    } else {
    return `<tr><td>${viewNames[componentName]}</td><td>${viewValues(componentValue)}</td></tr>`
    };
}

let tableRows = ''
Object.keys(result).forEach(
    elementName => tableRows += createComponentRow(elementName, result[elementName])
);

let table = `
<table class="table">
    <caption class="caption-top h3">Memória de cálculo <span class="h4">Protocolo n. ${protocol["protocolId"]}</span></caption>
    <thead class="table-secondary">
    <tr><th>Discriminação</th><th>Valores</th></tr>
    </thead>
    <tbody class="table-group-divider">
    ${tableRows}
    </tbody>
    <tfoot class="table-group-divider">
    <tr><td>Total</td><td>${viewValues(result["total"])}</td></tr>
    </tfoot>
</table>
`

let nav = `
<nav id="navBar" class="row">
    <input class="m-2 col btn btn-warning" id="back" value="Voltar" onclick="backToForm()" />
    <input class="m-2 col btn btn-success" id="print" value="Imprimir" onclick="toPrint()" />
    <input class="m-2 col btn btn-primary" id="print" value="Novo cálculo" onclick="window.location.reload()" />
</nav>
`
let oldView = document.getElementById(resultViewId);
oldView !== null ? oldView.remove() : null;

let viewElement = document.createElement("section");
viewElement.setAttribute("id", resultViewId)
viewElement.innerHTML = table + nav

let parentElement = document.getElementById(parentId);
parentElement.appendChild(viewElement);

let inputElement = document.getElementById(formId);
inputElement.setAttribute("style", "display : none;");

};

function backToForm() {
let viewElement = document.getElementById(tableId);
viewElement.remove();

let formElement = document.getElementById(formId);
formElement.removeAttribute("style");
};

function toPrint() {
const body = document.getElementById("body");
const nav = document.getElementById("navBar");

body.setAttribute("style", "background: none;");
nav.setAttribute("style", "display: none;");


print();

body.removeAttribute("style");
nav.removeAttribute("style");
}


function main() {

// TODO: Validar no backend
var protocol = getFormData();

const isValid = validateForm(protocol)

if (!isValid) {
window.alert("Há campos obrigatórios que não foram preenchidos.")
} else {
var result = calculateTax(protocol);
createResultView(
    result,
    protocol, 
    parentId=parentElementId, 
    resultViewId=tableId,
    formId=formId
);
}
}

// MAIN
// ====

var VRM = 85.17;
var taxes = {
    place : {
        'praia' : .12 * VRM,
        'cidade' : .24 * VRM
    },
    TXFLO : 1 * VRM,
    TXFFACE : .5 * VRM,
    TXFD : 2 * VRM,
    TXHS : .07 * VRM,
    extraVendors : .5 * VRM
};

var parentElementId = "main";
var formId = "inputForm";
var tableId = "output";

createForm(
    parentElementId=parentElementId,
    formId=formId,
    mainFunctionName="main"
);