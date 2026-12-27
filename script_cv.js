// Tahun otomatis di footer
const yearEl = document.getElementById("yearNow");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Filter pengalaman kerja berdasarkan kategori
const filterPills = document.querySelectorAll("#filterPills .pill");
const expItems = document.querySelectorAll(".exp-item");

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const selected = pill.dataset.filter;

    filterPills.forEach((btn) => btn.classList.remove("active"));
    pill.classList.add("active");

    expItems.forEach((item) => {
      const match = selected === "all" || item.dataset.category === selected;
      item.classList.toggle("hidden", !match);
    });
  });
});