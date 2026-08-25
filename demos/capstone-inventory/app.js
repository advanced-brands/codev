const STORAGE_KEY = "jajjas-stall-inventory";

const form = document.querySelector("#add-form");
const nameInput = document.querySelector("#item-name");
const quantityInput = document.querySelector("#quantity");
const priceInput = document.querySelector("#unit-price");
const errorEl = document.querySelector("#form-error");
const summaryEl = document.querySelector("#summary");
const emptyEl = document.querySelector("#empty");
const listEl = document.querySelector("#item-list");

/** @type {{ id: string, name: string, quantity: number, unitPrice: number | null }[]} */
let items = loadItems();

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed;
  } catch (e) {
    return [];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function formatUgx(amount) {
  return "UGX " + Math.round(amount).toLocaleString("en-UG");
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function clearError() {
  errorEl.textContent = "";
  errorEl.hidden = true;
}

function render() {
  const kinds = items.length;
  let totalValue = 0;
  let priced = 0;

  for (const item of items) {
    if (item.unitPrice !== null) {
      totalValue += item.quantity * item.unitPrice;
      priced += 1;
    }
  }

  let summary = kinds + (kinds === 1 ? " kind of item" : " kinds of item");
  if (priced > 0) {
    summary += " · stock value (priced items): " + formatUgx(totalValue);
  }
  summaryEl.textContent = summary;

  emptyEl.hidden = kinds !== 0;
  listEl.replaceChildren();

  for (const item of items) {
    const li = document.createElement("li");

    const text = document.createElement("p");
    let line = item.name + " · qty " + item.quantity;
    if (item.unitPrice !== null) {
      line += " · " + formatUgx(item.unitPrice) + " each";
    }
    text.textContent = line;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove";
    removeBtn.textContent = "Remove";
    removeBtn.setAttribute("aria-label", "Remove " + item.name);
    removeBtn.addEventListener("click", function () {
      items = items.filter(function (entry) {
        return entry.id !== item.id;
      });
      saveItems();
      render();
    });

    li.append(text, removeBtn);
    listEl.append(li);
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearError();

  const name = nameInput.value.trim();
  const quantity = Number(quantityInput.value);
  const priceRaw = priceInput.value.trim();

  if (name === "") {
    showError("Enter an item name.");
    return;
  }

  if (!Number.isFinite(quantity) || quantity < 1) {
    showError("Quantity must be a whole number of at least 1.");
    return;
  }

  let unitPrice = null;
  if (priceRaw !== "") {
    const price = Number(priceRaw);
    if (!Number.isFinite(price) || price < 0) {
      showError("Unit price must be a number 0 or more, or left blank.");
      return;
    }
    unitPrice = price;
  }

  items.push({
    id: String(Date.now()) + "-" + String(items.length),
    name: name,
    quantity: quantity,
    unitPrice: unitPrice,
  });

  saveItems();
  form.reset();
  nameInput.focus();
  render();
});

render();
