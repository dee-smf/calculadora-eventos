export function createResultView(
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
    <input class="m-2 col btn btn-warning" id="back" value="Voltar" />
    <input class="m-2 col btn btn-success" id="print" value="Imprimir" />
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