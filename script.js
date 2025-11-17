const n = 146;
const index = (n % 10) + 1;
const elements = document.querySelectorAll("body *");



if (elements.length >= index) {
  const el1 = elements[index];
  const el2 = elements[index + 1];
  const FIRST_ID = "target-first";
  const SECOND_CLASS = "target-second";

  if (el1) el1.id = FIRST_ID;
  if (el2) el2.classList.add(SECOND_CLASS);
  //масив кольорів
  const colors = [
    "#FFD166",
    "#06D6A0",
    "#90CAF9",
    "#F4A261",
    "#E9C46A",
    "#BDE0FE",
    "#CDB4DB",
  ];
  // генерація випадкового кольору з масиву
  const getRandomColor = () =>
    colors[Math.floor(Math.random() * colors.length)];
  // getElementById
  if (document.getElementById(FIRST_ID)) {
    document.getElementById(FIRST_ID).addEventListener("click", () => {
      const elementById = document.getElementById(FIRST_ID);
      if (!elementById) return;
      elementById.style.backgroundColor = getRandomColor();
    });
  }
  // querySelector
  if (el2) {
    el2.addEventListener("click", () => {
      const elementByQuery = document.querySelector(`.${SECOND_CLASS}`);
      if (!elementByQuery) return;
      elementByQuery.style.backgroundColor = getRandomColor();
    });
  }
}

// завдання 2

const container = document.getElementById("photo-container");

container.addEventListener("click", (e) => {
  const target = e.target;
  const photoBlock = target.closest(".photo-block");
  if (!photoBlock) return;

  const img = photoBlock.querySelector("img");
  // збільшити
  if (target.classList.contains("increase")) {
    img.width += 50;
  }
  // зменшити
  if (target.classList.contains("decrease")) {
    if (img.width > 100) img.width -= 50;
  }
  // видалити
  if (target.classList.contains("delete")) {
    photoBlock.remove();
  }
  //додати
  if (target.classList.contains("add")) {
    const newBlock = document.createElement("div");
    newBlock.className = "photo-block";
    newBlock.innerHTML = `
      <a href="https://kyivcity.gov.ua/" target="_blank">
        <img src="https://picsum.photos/400?random=${Math.floor(
          Math.random() * 1000
        )}" alt="Нове фото" width="400" />
      </a>
      <div class="buttons">
        <button class="add">Додати</button>
        <button class="increase">Збільшити</button>
        <button class="decrease">Зменшити</button>
        <button class="delete">Видалити</button>
      </div>
    `;
    container.appendChild(newBlock);
  }
});
