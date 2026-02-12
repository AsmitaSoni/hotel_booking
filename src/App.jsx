import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BookingBar from "./components/home/BookingBar";

export default function App() {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-luxury-beige">

        <Navbar onBookNow={() => setShowBooking(true)} />

        <div className="flex-grow">
          {showBooking ? (
            <BookingBar />
          ) : (
            <AppRoutes />
          )}
        </div>

        
      </div>
    </BrowserRouter>
  );
}
