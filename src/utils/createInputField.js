export function createInputField(placeholder, type, id, disabled=false, required=true) {
	const inputField = document.createElement("input");
	inputField.placeholder = placeholder;
	inputField.id = id;
	inputField.type = type;
	inputField.required = required;
	inputField.disabled = disabled
	inputField.min = 0;
    inputField.classList.add('input-field')
	return inputField;
}
