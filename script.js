const myLibrary = [];

function Book(title, author) {
    this.title = title;
    this.author = author;
}

function addBookToLibrary(title, author) {
    // take params, create a book then store it in the array
    const book = new Book(title, author);
    myLibrary.push(book);
}

addBookToLibrary("Berserk", "Kentaro Miura");
addBookToLibrary("Darwin's Game", "FLIPFLOPs");
addBookToLibrary("Overlord", "Kugane Maruyama");

for(const book of myLibrary) {
    console.log(book);
}