import { validateForm } from "./validate-form.js";

export function createForm(parentEmentId, formId, tableId, submitCallback) {

    const parentElement = document.getElementById(parentEmentId);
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
            <input class="btn btn-primary" type="submit" id="submit"/>
        </div>
        </form>
    `;

    parentElement.innerHTML = form;

    document.getElementById("submit").addEventListener("click", e => submitCallback(e, formId, parentEmentId, tableId));

};