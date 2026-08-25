function formatUgx(amount) {
  return "UGX " + Math.round(amount).toLocaleString("en-UG");
}

function readAmount(input) {
  const raw = input.value.trim();
  if (raw === "") {
    return { ok: false, reason: "empty" };
  }
  const n = Number(raw);
  if (!Number.isFinite(n)) {
    return { ok: false, reason: "nan" };
  }
  if (n < 0) {
    return { ok: false, reason: "negative" };
  }
  return { ok: true, value: n };
}

const form = document.querySelector("#fees-form");
const errorEl = document.querySelector("#error");
const resultEl = document.querySelector("#result");
const termInput = document.querySelector("#term-fees");
const paidInput = document.querySelector("#amount-paid");
const bursaryInput = document.querySelector("#bursary");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  errorEl.hidden = true;
  resultEl.hidden = true;
  errorEl.textContent = "";
  resultEl.textContent = "";

  const term = readAmount(termInput);
  const paid = readAmount(paidInput);
  const bursary = readAmount(bursaryInput);

  if (!term.ok || !paid.ok || !bursary.ok) {
    errorEl.textContent =
      "Enter numbers only. Term fees and amount paid cannot be empty. Use 0 if there is no bursary.";
    errorEl.hidden = false;
    return;
  }

  const remaining = Math.max(0, term.value - paid.value - bursary.value);
  resultEl.textContent = "Still due: " + formatUgx(remaining);
  resultEl.hidden = false;
});
