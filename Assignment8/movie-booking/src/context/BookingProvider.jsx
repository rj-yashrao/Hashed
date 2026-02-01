import React, { useState } from "react";
import { BookingContext } from "./BookingContext";

export const BookingProvider = ({ children }) => {
  const [bookingData, setBookingData] = useState(null);

  return (
    <BookingContext.Provider value={{ bookingData, setBookingData }}>
      {children}
    </BookingContext.Provider>
  );
};