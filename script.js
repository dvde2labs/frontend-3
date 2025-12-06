const storageKey = "lab3-table-data";
const form = document.getElementById("person-form");
const inputs = Array.from(form.querySelectorAll("input"));
const tableBody = document.getElementById("table-body");
const errorBox = document.getElementById("form-error");

const defaultRows = [
  { name: "Анна", email: "anna@example.com", phone: "+7 900 111-22-33" },
  { name: "Борис", email: "boris@example.com", phone: "+7 900 222-33-44" },
  { name: "Света", email: "sveta@example.com", phone: "+7 900 333-44-55" },
];

let rows = loadRows();

renderTable();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearValidation();

  const formData = Object.fromEntries(new FormData(form).entries());
  const trimmed = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
  };

  const errors = validate(trimmed);
  if (errors.length) {
    errorBox.textContent = errors.join(" ");
    return;
  }

  rows.push(trimmed);
  saveRows();
  renderTable();
  form.reset();
  errorBox.textContent = "Запись добавлена.";
});

tableBody.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-index]");
  if (!btn) return;
  const index = Number(btn.dataset.index);
  rows.splice(index, 1);
  saveRows();
  renderTable();
});

function validate({ name, email, phone }) {
  const errors = [];
  if (!name) {
    markInvalid("name");
    errors.push("Введите имя.");
  }
  if (!email || !/.+@.+\..+/.test(email)) {
    markInvalid("email");
    errors.push("Проверьте email.");
  }
  if (!phone) {
    markInvalid("phone");
    errors.push("Введите телефон.");
  }
  return errors;
}

function markInvalid(fieldName) {
  const field = form.elements[fieldName];
  field.classList.add("input--error");
}

function clearValidation() {
  inputs.forEach((input) => input.classList.remove("input--error"));
  errorBox.textContent = "";
}

function renderTable() {
  tableBody.innerHTML = "";
  rows.forEach((row, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.name}</td>
      <td>${row.email}</td>
      <td>${row.phone}</td>
      <td class="table__actions"><button data-index="${index}">Удалить</button></td>
    `;
    tableBody.appendChild(tr);
  });
}

function saveRows() {
  localStorage.setItem(storageKey, JSON.stringify(rows));
}

function loadRows() {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {
      localStorage.removeItem(storageKey);
    }
  }
  return [...defaultRows];
}

// Слайдер
const viewport = document.getElementById("slider-viewport");
const slides = Array.from(viewport.children);
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  viewport.style.transform = `translateX(-${currentSlide * 100}%)`;
}

document.getElementById("next").addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartTimer();
});

document.getElementById("prev").addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartTimer();
});

let timer = setInterval(() => showSlide(currentSlide + 1), 5000);

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(currentSlide + 1), 5000);
}

