const myLibrary = [];

function Book(title, author, pageNumbers,isRead){
    this.title = title,
    this.bookId = crypto.randomUUID(),
    this.author = author,
    this.pageNumbers = pageNumbers,
    this.isRead = isRead
}

let book_title
let book_author
let pageNumbers
let isRead

const libraryDisplay = document.querySelector('.book-display');

function addBookToLibrary(book_title,book_author,pageNumbers,isRead){
    const newBook = new Book(book_title,book_author,pageNumbers,isRead);
    myLibrary.push(newBook);
}

addBookToLibrary("Run Chris Run!", 'John Jones', 300, 'No');
addBookToLibrary("Why So Serious?", 'The Joker', 20, 'NHAHA');
addBookToLibrary("The Pelican Brief", 'John Grisham', 428, 'Yes');

function showBooks(myLibrary){
    for (const book of myLibrary) {
        const bookCard = document.createElement('div');
        bookCard.setAttribute('class','card');

        const titleDisplay = document.createElement('p');
        titleDisplay.textContent = `Title: ${book.title}`;
        bookCard.append(titleDisplay);
        
        const idDisplay = document.createElement('p');
        idDisplay.textContent = `ID: ${book.bookId}`;
        bookCard.append(idDisplay);
        
        const authorDisplay = document.createElement('p');
        authorDisplay.textContent = `Author: ${book.author}`;
        bookCard.append(authorDisplay);
        
        const pages = document.createElement('p');
        pages.textContent = `Pages: ${book.pageNumbers}`;
        bookCard.append(pages);

        const isReadDisplay = document.createElement('p');
        isReadDisplay.textContent = `Have I read?: ${book.isRead}`;
        bookCard.append(isReadDisplay);

        libraryDisplay.appendChild(bookCard);
    }
}

const bookBtn = document.createElement('button');
bookBtn.setAttribute('class','book-button');
bookBtn.textContent = "NEW BOOK";
libraryDisplay.appendChild(bookBtn);