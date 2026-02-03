const myLibrary = [];

function Book(title, author, id) {
    this.title = title;
    this.author = author;
    this.id = id;
}

function addBookToLibrary(title, author) {
    const id = crypto.randomUUID();
    const book = new Book(title, author, id);
    myLibrary.push(book);
}

addBookToLibrary("Berserk", "Kentaro Miura");
addBookToLibrary("Darwin's Game", "FLIPFLOPs");
addBookToLibrary("Overlord", "Kugane Maruyama");

for(const book of myLibrary) {
    console.log(book);
}

const openForm = document.getElementById("openForm");
const closeForm = document.getElementById("closeForm");
const form = document.querySelector("form");

openForm.addEventListener("click", () => {
    form.classList.add("open");
});

closeForm.addEventListener("click", () =>{
    form.classList.remove("open");
});
