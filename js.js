class Book{
#title; 
#author;
#category;
#isAvailable;

constructor (title, author, category,isAvailable=true ){
  this.#title=title
  this.#author=author
  this.#category=category
  this.#isAvailable=isAvailable
}
getTitle(){
  return this.#title
}
getAuthor(){
  return this.#author
}
getCategory(){
  return this.#category
}
getIsAvailable(){
  return this.#isAvailable
}

status(){
  this.#isAvailable=!this.#isAvailable
}

displayInfo(){
  // return `
  // <div>
  // <h2>${this.getTitle}<h2>
  // <p>${this.getAuthor}<p>
  // <p>${this.getCategory}}<p>
  // <button>${this.getIsAvailable? 'available' : 'not available'}<button>
  // <div>
  
  // `
     return `${this.getTitle()} - ${this.getAuthor()} (${this.getCategory()}) - ${this.getIsAvailable() ? "متاح" : "غير متاح"}`;
}
}
class ReferencBook extends Book {
  #locationCode;
  constructor(title,author,category,isAvailable=true,locationCode){
    super(title,author,category,isAvailable)
    this.#locationCode=locationCode
  }
  getLocationCode(){
    return this.#locationCode;
  }
  displayInfo(){
    return `${super.displayInfo()}-locationCode: ${this.#locationCode}}`
  }
}

class Library {
  #books=[]



  addBook(book){
    this.#books.push(book)
    this.showBooks()
  }
  removeBooK(title){
    this.#books= this.#books.filter(book=> book.getTitle() !==title)
    this.showBooks()
  }
  searchBook(BookName){
    this.#books=this.#books.filter(book=>book.getTitle().includes(BookName) || book.getAuthor().includes(BookName))
    this.showBooks()
  }
  categoryFilter(category){
    this.#books= this.#books.filter(book=> book.getCategory().includes(category))
    this.showBooks()
  }

  availability(title) {
    const book = this.#books.find(b => b.getTitle() === title);
    if (book) book.availability();
    this.showBooks();
  }
       showBooks(books = this.#books) {
    const container = document.getElementById('container');
    container.innerHTML = '';
    books.forEach(book=>{
      
      container.innerHTML +=`

      <div class="card">
        <h3>${book.getTitle()}</h3>
        <p>authorName:${book.getAuthor()}</p>
        <p><span class="aa-cat">Category:</span>${book.getCategory()}</p>
        <p>${book.getIsAvailable() ? "available": "not available"}</p>
        <button class="aa-btn" onclick="library.availability('${book.getTitle()}')">change status</button>
        <button class="d-btn" onclick="library.removeBook('${book.getTitle()}')">delete</button>
      </div>
      `




    })
    
  
  } 
}
const library = new Library();
library.addBook(new Book("algbra","adam","math"));
library.addBook(new Book("alkhoarzmy","adam","science"));
library.addBook(new Book("azazil","yousef zedan","noval"));
library.addBook(new ReferencBook("Clean Code","Robert C. Martin","Programming","SE-PRG-001"));

document.getElementById('searchInput').addEventListener('input', (e) => {
  const query = e.target.value;
  const results = library.searchBook(query);
  library.showBooks(results);
});

document.getElementById('categoryFilter').addEventListener('change', (e) => {
  const category = e.target.value;
  const results = library.categoryFilter(category);
  library.showBooks(results);
});
document.getElementById('addBookBtn').addEventListener('click', () => {
  const title = document.getElementById('newTitle').value;
  const author = document.getElementById('newAuthor').value;
  const category = document.getElementById('newCategory').value;

  if (title && author && category) {
    const newBook = new Book(title, author, category);
    library.addBook(newBook);
  }
});




