// ===== Class: Book =====
class Book {
  private isbn: string;
  private title: string;
  private price: number;

  constructor(isbn: string, title: string, price: number) {
    this.isbn = isbn;
    this.title = title;
    this.price = price;
  }

  public getIsbn(): string {
    return this.isbn;
  }

  public getTitle(): string {
    return this.title;
  }

  public getPrice(): number {
    return this.price;
  }
}

// ===== Class: Cart =====
class Cart {
  private cartId: string;
  private books: Book[];

  constructor(cartId: string) {
    this.cartId = cartId;
    this.books = [];
  }

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public getTotalPrice(): number {
    return this.books.reduce((sum, book) => sum + book.getPrice(), 0);
  }

  public getInfo(): void {
    console.log("=== ใบเสร็จรับเงิน ===");
    console.log(`รหัสตะกร้า: ${this.cartId}`);
    console.log("รายการ:");
    this.books.forEach((book) => {
      console.log(
        ` - ${book.getTitle()} (${book.getIsbn()}): ${book.getPrice()} บาท`
      );
    });
    console.log(`ราคารวม: ${this.getTotalPrice()} บาท`);
  }
}

// ===== ทดสอบการทำงาน (main) =====
const cart = new Cart("C001");

cart.addBook(new Book("978-0132350884", "Clean Code", 450));
cart.addBook(new Book("978-1234567890", "TypeScript Deep Dive", 320));

cart.getInfo();