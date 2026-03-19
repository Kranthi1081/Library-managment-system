import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publishedYear: number;
  availableCopies: number;
  totalCopies: number;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipDate: string;
  status: 'active' | 'inactive';
}

export interface Checkout {
  id: string;
  bookId: string;
  memberId: string;
  checkoutDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'active' | 'returned' | 'overdue';
}

interface LibraryContextType {
  books: Book[];
  members: Member[];
  checkouts: Checkout[];
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, book: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  checkoutBook: (bookId: string, memberId: string) => void;
  returnBook: (checkoutId: string) => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0743273565',
    category: 'Fiction',
    publishedYear: 1925,
    availableCopies: 3,
    totalCopies: 5,
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0061120084',
    category: 'Fiction',
    publishedYear: 1960,
    availableCopies: 2,
    totalCopies: 4,
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    isbn: '978-0451524935',
    category: 'Science Fiction',
    publishedYear: 1949,
    availableCopies: 4,
    totalCopies: 6,
  },
  {
    id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    isbn: '978-0141439518',
    category: 'Romance',
    publishedYear: 1813,
    availableCopies: 1,
    totalCopies: 3,
  },
  {
    id: '5',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    isbn: '978-0316769174',
    category: 'Fiction',
    publishedYear: 1951,
    availableCopies: 2,
    totalCopies: 4,
  },
];

const INITIAL_MEMBERS: Member[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    phone: '555-0101',
    membershipDate: '2024-01-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    phone: '555-0102',
    membershipDate: '2024-02-20',
    status: 'active',
  },
  {
    id: '3',
    name: 'Carol Williams',
    email: 'carol@example.com',
    phone: '555-0103',
    membershipDate: '2024-03-10',
    status: 'active',
  },
];

const INITIAL_CHECKOUTS: Checkout[] = [
  {
    id: '1',
    bookId: '1',
    memberId: '1',
    checkoutDate: '2026-03-10',
    dueDate: '2026-03-24',
    status: 'active',
  },
  {
    id: '2',
    bookId: '2',
    memberId: '2',
    checkoutDate: '2026-03-05',
    dueDate: '2026-03-19',
    status: 'overdue',
  },
];

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('library_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('library_members');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  const [checkouts, setCheckouts] = useState<Checkout[]>(() => {
    const saved = localStorage.getItem('library_checkouts');
    return saved ? JSON.parse(saved) : INITIAL_CHECKOUTS;
  });

  useEffect(() => {
    localStorage.setItem('library_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('library_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('library_checkouts', JSON.stringify(checkouts));
  }, [checkouts]);

  const addBook = (book: Omit<Book, 'id'>) => {
    const newBook = { ...book, id: Date.now().toString() };
    setBooks([...books, newBook]);
  };

  const updateBook = (id: string, updatedBook: Partial<Book>) => {
    setBooks(books.map(book => book.id === id ? { ...book, ...updatedBook } : book));
  };

  const deleteBook = (id: string) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const addMember = (member: Omit<Member, 'id'>) => {
    const newMember = { ...member, id: Date.now().toString() };
    setMembers([...members, newMember]);
  };

  const updateMember = (id: string, updatedMember: Partial<Member>) => {
    setMembers(members.map(member => member.id === id ? { ...member, ...updatedMember } : member));
  };

  const deleteMember = (id: string) => {
    setMembers(members.filter(member => member.id !== id));
  };

  const checkoutBook = (bookId: string, memberId: string) => {
    const book = books.find(b => b.id === bookId);
    if (!book || book.availableCopies <= 0) return;

    const checkoutDate = new Date().toISOString().split('T')[0];
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    
    const newCheckout: Checkout = {
      id: Date.now().toString(),
      bookId,
      memberId,
      checkoutDate,
      dueDate: dueDate.toISOString().split('T')[0],
      status: 'active',
    };

    setCheckouts([...checkouts, newCheckout]);
    updateBook(bookId, { availableCopies: book.availableCopies - 1 });
  };

  const returnBook = (checkoutId: string) => {
    const checkout = checkouts.find(c => c.id === checkoutId);
    if (!checkout) return;

    const book = books.find(b => b.id === checkout.bookId);
    if (!book) return;

    setCheckouts(checkouts.map(c => 
      c.id === checkoutId 
        ? { ...c, returnDate: new Date().toISOString().split('T')[0], status: 'returned' as const }
        : c
    ));

    updateBook(checkout.bookId, { availableCopies: book.availableCopies + 1 });
  };

  return (
    <LibraryContext.Provider
      value={{
        books,
        members,
        checkouts,
        addBook,
        updateBook,
        deleteBook,
        addMember,
        updateMember,
        deleteMember,
        checkoutBook,
        returnBook,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within LibraryProvider');
  }
  return context;
}
