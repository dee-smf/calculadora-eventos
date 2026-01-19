import { VRM, TAXES } from './TAX_RULES.js'

export function calculateTax({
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
const areaTax = TAXES["place"][place];
const publicPrice = area * areaTax;
taxComponents["publicPrice"] = publicPrice;

// TXFLO, TXFFACE, TXFD, TFHS, Street vendors
taxComponents["TXFLO"] = TAXES["TXFLO"];
taxComponents["TXFFACE"] = instRegistred * TAXES["TXFFACE"];
taxComponents["TXFD"] = instRegistred * TAXES["TXFD"] * toys;
taxComponents["TXHS"] = instRegistred * TAXES["TXHS"] * foods;
taxComponents["extraVendors"] = extraVendors * TAXES["extraVendors"];

// Total
let total = Object.values(taxComponents)
                    .reduce((cum, value) => cum + value);
taxComponents["total"] = total;

return taxComponents; // TODO: roundness

};