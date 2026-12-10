import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingActions from "./FloatingActions";
import QuoteModal from "./QuoteModal";
import AppointmentModal from "./AppointmentModal";

export default function Layout() {
  const { pathname } = useLocation();
  const [quoteModal, setQuoteModal] = useState({
    open: false,
    defaultService: "",
  });
  const [appointmentModal, setAppointmentModal] = useState({
    open: false,
    defaultTopic: "Website / Software Consultation",
  });

  // Automatic scroll-to-top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  const openQuote = (defaultService = "") => {
    setQuoteModal({ open: true, defaultService });
  };

  const openAppointment = (defaultTopic = "Website / Software Consultation") => {
    setAppointmentModal({ open: true, defaultTopic });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar onOpenQuote={openQuote} />

      <main className="flex-1">
        <Outlet context={{ openQuote, openAppointment }} />
      </main>

      <Footer />

      <FloatingActions
        onOpenQuote={openQuote}
        onOpenAppointment={openAppointment}
      />

      <QuoteModal
        isOpen={quoteModal.open}
        defaultService={quoteModal.defaultService}
        onClose={() => setQuoteModal((prev) => ({ ...prev, open: false }))}
      />

      <AppointmentModal
        isOpen={appointmentModal.open}
        defaultTopic={appointmentModal.defaultTopic}
        onClose={() =>
          setAppointmentModal((prev) => ({ ...prev, open: false }))
        }
      />
    </div>
  );
}