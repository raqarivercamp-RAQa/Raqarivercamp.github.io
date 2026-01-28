import React, { useEffect, useState, createContext, useContext } from 'react';
export type BookingPackage = {
  name: string;
  price: number;
  quantity: number;
};
export type Booking = {
  id: string;
  checkInDate: string;
  fullName: string;
  phoneNumber: string;
  socialMedia: string;
  address: string;
  packages: BookingPackage[];
  total: number;
  submittedAt: string;
  // Admin confirmation fields
  paymentStatus?: string;
  tentArea?: string;
  amountPaid?: number; // Jumlah pembayaran yang sudah diterima
};
type BookingContextType = {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'submittedAt'>) => Booking;
  updateBooking: (id: string, updates: Partial<Booking>) => void;
  deleteBooking: (id: string) => void;
  getBooking: (id: string) => Booking | undefined;
};
const BookingContext = createContext<BookingContextType | undefined>(undefined);
const STORAGE_KEY = 'raqa_river_camp_bookings';
function generateId(): string {
  return `RAQA-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}
export function BookingProvider({ children }: {children: ReactNode;}) {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings]);
  const addBooking = (
  bookingData: Omit<Booking, 'id' | 'submittedAt'>)
  : Booking => {
    const newBooking: Booking = {
      ...bookingData,
      id: generateId(),
      submittedAt: new Date().toISOString()
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };
  const updateBooking = (id: string, updates: Partial<Booking>) => {
    setBookings((prev) =>
    prev.map((booking) =>
    booking.id === id ?
    {
      ...booking,
      ...updates
    } :
    booking
    )
    );
  };
  const deleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((booking) => booking.id !== id));
  };
  const getBooking = (id: string) => {
    return bookings.find((booking) => booking.id === id);
  };
  return (
    <BookingContext.Provider
      value={{
        bookings,
        addBooking,
        updateBooking,
        deleteBooking,
        getBooking
      }}>

      {children}
    </BookingContext.Provider>);

}
export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}