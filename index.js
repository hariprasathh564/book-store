class Author {
    constructor(name) {
        this.name = name;
    }
}




class Book {
    constructor(title, prize, Author) {
        this.title = title;
        this.prize = prize;
        this.Athor = Author;

    }
    getDetails() {
        console.log(this.title + " book is " + "LKR " + this.prize + " and written by " + Author.name + ".");
    }

}




class Library {
    constructor() {
        this.bookselves = [];

    }

    addBooks() {
        this.bookselves.push(Book);
    }

    removeBooks() {
        let boughtBook = this.bookselves.splice(selectBook, 1)[0]; //un used name in here
        return ` you bought ${boughtBook}`
    }

    showBooks() {
        if (this.bookselves.length === 0) {
            console.log("There is no any books in the store.")
        }
        else {

            this.bookselves.forEach((bookk) => {
                console.log(" Avaible books :-" + bookk);
            });
        }
    }

}



class Users {
    constructor(userName) {
        this.userName = userName;
        this.userHavingBook = [];
    }

    showBuyBooks() {
        // return` you have ${boughtBook}`

        this.userHavingBook.forEach((bookkk) => {
            console.log("user Avaible books :-" + bookkk);
        });

    }

}







const library = new Library
   Library.addBooks( new Book("The great Gatsby", new Author("F.scott fitzgerald"), 10),)
   Library.addBooks (new Book(" Power of money", new Author("George orwel"), 11),)
   Library.addBooks (new Book("Life lesson", new Author("Richert prank"), 12),)
   Library.addBooks (new Book("True friendship ever", new Author("William shackbear"), 13),)
   Library.addBooks (new Book("Mulla story", new Author("Richerd valman"), 14),)
   Library.addBooks (new Book("The great Galle of the year", new Author("Kannangara"), 15),)
    Library.addBooks(new Book("Human right", new Author("Robert velliam"), 16),)
    Library.addBooks(new Book("Bottle ship", new Author("Ponnamlanathan"), 17),)
    Library.addBooks(new Book("Indian father", new Author("Kirakam mendallin"), 18),)
    Library.addBooks(new Book("Great pistol", new Author("Ichac newton"), 19),)



Library.showBook();   
 const userName = prompt("enter your name");
    const User = new User(userName);   
     let choice = parseInt(prompt("enter the number of the book to buy(10-19:"));  
       if(choice >=1 && choice <=Library.length){
        const bookToBuy = Library.removeBook(choice-1);
        User.buy(bookToBuy);
    }
    else{
        console.log("Invailive choice ,please try again");
    }   
 User.showBook();
    Library.showBook();

