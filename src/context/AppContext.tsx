import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Destination, Review, Booking, destinations } from '../data/destinations';

interface AppContextType {
  destinations: Destination[];
  reviews: Review[];
  bookings: Booking[];
  favorites: string[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  toggleFavorite: (destinationId: string) => void;
  getDestinationById: (id: string) => Destination | undefined;
  getReviewsByDestinationId: (destinationId: string) => Review[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [reviews, setReviews] = useState<Review[]>(() => {
    const stored = localStorage.getItem('travel-app-reviews');
    return stored ? JSON.parse(stored) : [];
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const stored = localStorage.getItem('travel-app-bookings');
    return stored ? JSON.parse(stored) : [];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const stored = localStorage.getItem('travel-app-favorites');
    return stored ? JSON.parse(stored) : [];
  });

  const addReview = (review: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };
    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);
    localStorage.setItem('travel-app-reviews', JSON.stringify(updatedReviews));
  };

  const addBooking = (booking: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...booking,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('travel-app-bookings', JSON.stringify(updatedBookings));
  };

  const toggleFavorite = (destinationId: string) => {
    const updatedFavorites = favorites.includes(destinationId)
      ? favorites.filter(id => id !== destinationId)
      : [...favorites, destinationId];
    setFavorites(updatedFavorites);
    localStorage.setItem('travel-app-favorites', JSON.stringify(updatedFavorites));
  };

  const getDestinationById = (id: string) => {
    return destinations.find(dest => dest.id === id);
  };

  const getReviewsByDestinationId = (destinationId: string) => {
    return reviews.filter(review => review.destinationId === destinationId);
  };

  return (
    <AppContext.Provider value={{
      destinations,
      reviews,
      bookings,
      favorites,
      addReview,
      addBooking,
      toggleFavorite,
      getDestinationById,
      getReviewsByDestinationId
    }}>
      {children}
    </AppContext.Provider>
  );
};