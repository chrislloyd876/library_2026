const myLibrary = [];

function Book(title, author, pageNumbers,isRead){
    this.title = title,
    this.bookId = crypto.randomUUID(),
    this.author = author,
    this.pageNumbers = pageNumbers,
    this.isRead = isRead
}


Book.prototype.toggleRead = function(){
    if(this.isRead.toLowerCase() == "yes"){
        this.isRead = 'No';
    }
    else {
        this.isRead = 'Yes';
    }
}

let book_title
let book_author
let pageNumbers
let isRead

const newBook = new Book("The Pelican Brief", 'John Grisham', 428, 'Yes');

const libraryDisplay = document.querySelector('.book-display');

function createCard(newBook){
    const bookCard = document.createElement('div');
    bookCard.setAttribute('class','card');
        
    const titleDisplay = document.createElement('p');
    titleDisplay.textContent = `Title: ${newBook.title}`;
    bookCard.append(titleDisplay);
        
    const idDisplay = document.createElement('p');
    idDisplay.textContent = `${newBook.bookId}`;
    idDisplay.setAttribute('data-id', idDisplay.textContent);
    idDisplay.setAttribute('class', 'data-id');

    bookCard.append(idDisplay);
        
    const authorDisplay = document.createElement('p');
    authorDisplay.textContent = `Author: ${newBook.author}`;
    bookCard.append(authorDisplay);
        
    const pages = document.createElement('p');
    pages.textContent = `Pages: ${newBook.pageNumbers}`;
    bookCard.append(pages);

    const isReadDisplay = document.createElement('p');
    isReadDisplay.textContent = `${newBook.isRead}`;
    isReadDisplay.classList.add('read');
    bookCard.append(isReadDisplay);
    
    const deleteButton = createDeleteButton();
    const toggleButton = createToggleButton();

    bookCard.appendChild(toggleButton);
    bookCard.appendChild(deleteButton);
    libraryDisplay.appendChild(bookCard);
}

function createDeleteButton(){
    
    const deleteButton = document.createElement('button');
    deleteButton.setAttribute('class','delete');
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener('click', (event) => {
    const card = event.target.parentElement;
    const book_id = event.target.parentElement.querySelector('.data-id');
    const foundBook = myLibrary.findIndex(book => book['bookId'] === book_id.dataset.id);
        
    if(foundBook !== -1){
        myLibrary.splice(foundBook,1);
    }
    card.remove();
    });

    return deleteButton;
}

function createToggleButton(){
    const toggleBtn = document.createElement('button');
    toggleBtn.setAttribute('class','toggle');
    toggleBtn.setAttribute('type', 'toggle');
    toggleBtn.textContent = "Read";

    toggleBtn.addEventListener('click', (event) => {
        
        const read = event.target.parentElement.querySelector('.read');
        const book_id = event.target.parentElement.querySelector('.data-id');
        const foundBook = myLibrary.find(book => book['bookId'] === book_id.dataset.id);
        
        foundBook.toggleRead();
        read.textContent = foundBook.isRead;
    });
    
    return toggleBtn;
}

function addBookToLibrary(book_title,book_author,pageNumbers,isRead){
    const newBook = new Book(book_title,book_author,pageNumbers,isRead);
    
    myLibrary.push(newBook);

    createCard(newBook);
}

addBookToLibrary("Run Chris Run!", 'John Jones', 300, 'No');
addBookToLibrary("Why So Serious?", 'The Joker', 20, 'NHAHA');
addBookToLibrary("The Pelican Brief", 'John Grisham', 428, 'Yes');

function showBooks(myLibrary){
    libraryDisplay.textContent = " ";
    for (const book of myLibrary) {
        createCard(book);
    }
}

const deleteButtons = document.querySelectorAll('.delete');

deleteButtons.forEach(deleteButton => {
    deleteButton.addEventListener('click', (event) => {
    const card = event.target.parentElement;
    const book_id = event.target.parentElement.querySelector('.data-id');
    const foundBook = myLibrary.findIndex(book => book['bookId'] === book_id.dataset.id);
        
    if(foundBook !== -1){
        myLibrary.splice(foundBook,1);
    }
    card.remove();
    });

});

const form = document.querySelector('form');

form.addEventListener('submit',(event) =>{
    event.preventDefault();

    const data = new FormData(form);
    const new_title = data.get('title');
    const new_author = data.get('author');
    const new_pages = data.get('pages');
    const new_read = data.get('is-read');
    addBookToLibrary(new_title, new_author, new_pages, new_read); 
});


showBooks(myLibrary);