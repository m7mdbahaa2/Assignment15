class User {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  protected phone: string;
  private userAge: number;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.age = age; // using setter
  }

  set age(value: number) {
    if (value >= 18 && value <= 60) {
      this.userAge = value;
    } else {
      throw new Error("Age must be between 18 and 60");
    }
  }

  get age(): number {
    return this.userAge;
  }

  displayInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }
}

class Admin extends User {
  manageNotes(): void {
    console.log("Admin notes");
  }
}

class Note {
  public id: number;
  public title: string;
  public content: string;
  public user: User;

  constructor(id: number, title: string, content: string, user: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.user = user;
  }

  preview(): string {
    return this.content.substring(0, 20);
  }
}

class NoteBook {
  private notes: Note[] = [];

  addNote(note: Note): void {
    this.notes.push(note);
  }

  removeNote(noteId: number): void {
    this.notes = this.notes.filter((note) => note.id !== noteId);
  }

  getNotes(): Note[] {
    return this.notes;
  }
}

class UserWithNotebooks extends User {
  public notebooks: NoteBook[] = [];

  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }
}

class Storage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): void {
    this.items = this.items.filter((i) => i !== item);
  }

  getAllItems(): T[] {
    return this.items;
  }
}
