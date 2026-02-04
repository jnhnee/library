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
const myBooks = document.querySelector(".myBooks");
const titleInput = document.getElementById("addTitle");
const authorInput = document.getElementById("addAuthor");
const submitForm = document.getElementById("submitForm");

openForm.addEventListener("click", () => {
    form.classList.add("open");
});

closeForm.addEventListener("click", () =>{
    form.classList.remove("open");
});

function createCard(book) {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = book.author;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        deleteBook(book.id);
    });

    card.append(title, author, deleteBtn);
    myBooks.appendChild(card);
}

for (const book of myLibrary) {
    createCard(book);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (!title || !author) return;

    const book = new Book(title, author, crypto.randomUUID());
    myLibrary.push(book);
    createCard(book);

    form.reset();
    form.classList.remove("open");
});

function deleteBook(id) {
    const index = myLibrary.findIndex(book => book.id === id);
    if (index !== -1) {
        myLibrary.splice(index, 1);
    }

    const card = document.querySelector(`[data-id="${id}"]`);
    if (card) {
        card.remove();
    }
}