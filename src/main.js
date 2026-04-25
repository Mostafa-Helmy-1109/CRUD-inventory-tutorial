import { createInputField } from "./utils/createInputField.js";

const priceFields = [
	{
		placeholder: "Price",
		type: "number",
		id: "price-input",
		disabled: false,
	},
	{ placeholder: "Tax", type: "number", id: "tax-input", disabled: false },
	{ placeholder: "Ads", type: "number", id: "ads-input", disabled: false },
	{
		placeholder: "Discount",
		type: "number",
		id: "discount-input",
		disabled: false,
	},
	{
		placeholder: "Total: 0",
		type: "text",
		id: "total-label",
		disabled: true,
	},
];

const root = document.getElementById("root");
root.classList.add("root-container");

let header = document.createElement("h1");
header.textContent = "Inventory Management";
header.classList.add("header");
root.appendChild(header);

let product = createInputField("Product Title", "text", "product-input");
root.appendChild(product);

const priceContainer = document.createElement("div");
priceContainer.classList.add("price-container");
root.appendChild(priceContainer);

priceFields.forEach((element) => {
	priceContainer.appendChild(
		createInputField(
			element.placeholder,
			element.type,
			element.id,
			element.disabled,
		),
	);
});

let quantityField = createInputField("Quantity", "number", "quantity-input");
root.appendChild(quantityField);

let categoryField = createInputField("Category", "text", "category-input");
root.appendChild(categoryField);

let createBtn = document.createElement("button");
createBtn.textContent = "Create";
createBtn.classList.add("action-button");
root.appendChild(createBtn);

let searchField = createInputField("Search", "text", "search-input");
root.appendChild(searchField);

let searchByTitle = document.createElement("button");
searchByTitle.textContent = "Search By Title";
searchByTitle.classList.add("action-button");
root.appendChild(searchByTitle);

let searchByCategory = document.createElement("button");
searchByCategory.textContent = "Search By Category";
searchByCategory.classList.add("action-button");
root.appendChild(searchByCategory);

let searchContainer = document.createElement("div");
searchContainer.classList.add("search-container");
searchContainer.appendChild(searchByTitle);
searchContainer.appendChild(searchByCategory);
root.appendChild(searchContainer);

let deleteAll = document.createElement("button");
deleteAll.textContent = "Delete All";
deleteAll.classList.add("action-button");
root.appendChild(deleteAll);

let recordsTable = document.createElement("table");
root.appendChild(recordsTable);

let tableHeader = document.createElement("thead");
let tableHeaderValues = [
	"ID",
	"Title",
	"Price",
	"Taxes",
	"Ads",
	"Discount",
	"Total",
	"Category",
	"Update",
	"Delete",
];

tableHeaderValues.forEach((item) => {
	const value = document.createElement("th");
	value.textContent = item;
	tableHeader.appendChild(value);
});

recordsTable.appendChild(tableHeader);

let tableBody = document.createElement("tbody");
let tableRow = document.createElement("tr");

for (let i = 0; i < 8; i++) {
	const cell = document.createElement("td");
	cell.textContent = "Value " + i;
	tableRow.appendChild(cell);
}

let updateBtn = document.createElement("button");
updateBtn.textContent = "Update";
updateBtn.classList.add("action-button");
const updateCell = document.createElement("td");
updateCell.appendChild(updateBtn);
tableRow.appendChild(updateCell);

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.classList.add("action-button");
const deleteCell = document.createElement("td");
deleteCell.appendChild(deleteBtn);
tableRow.appendChild(deleteCell);

tableBody.appendChild(tableRow);
recordsTable.appendChild(tableBody);

const productTitle = document.getElementById("product-input");
const price = document.getElementById("price-input");
const tax = document.getElementById("tax-input");
const discount = document.getElementById("discount-input");
const ads = document.getElementById("ads-input");
const total = document.getElementById("total-label");
const quantity = document.getElementById("quantity-input");
const category = document.getElementById("category-input");

const calculateTotal = () => {
	total.placeholder = `Total: ${Math.ceil(Number(price.value) * (1 + Number(tax.value) + Number(ads.value) - Number(discount.value)))}`;
};

price.onkeyup = calculateTotal;

tax.onkeyup = calculateTotal;

discount.onkeyup = calculateTotal;

ads.onkeyup = calculateTotal;
