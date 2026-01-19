export function getFormData(formId) {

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