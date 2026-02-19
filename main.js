let inputSearch = document.querySelector("#search");

inputSearch.addEventListener("input", filterList);

function filterList() {
  const filter = inputSearch.value.toLowerCase();

  const li = document.querySelectorAll(".list-tem");

  li.forEach((item) => {
    let text = item.textContent;
    if (text.toLocaleLowerCase().includes(filter.toLocaleLowerCase())) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
}
