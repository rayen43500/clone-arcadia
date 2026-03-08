"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function NewsletterModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show modal after 2 seconds
    const timer = setTimeout(() => {
      const hasSeenModal = localStorage.getItem("arcadia-newsletter-seen");
      if (!hasSeenModal) {
        setIsOpen(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("arcadia-newsletter-seen", "true");
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-content bg-white max-w-2xl w-full flex flex-col md:flex-row relative">
        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Left side - Image with logo */}
        <div className="w-full md:w-1/2 bg-arcadia-gray flex items-center justify-center p-8">
          <Image
            src="https://ext.same-assets.com/2535875101/904244501.png"
            alt="Arcadia"
            width={200}
            height={60}
            className="brightness-0 invert"
          />
        </div>

        {/* Right side - Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col items-center justify-center text-center">
          <h2 className="font-heading text-2xl font-medium text-arcadia-dark mb-4">
            Join Our Family
          </h2>
          <p className="text-sm text-arcadia-gray mb-6 leading-relaxed">
            Sign up for our newsletter and receive updates you&apos;re looking for: interior inspiration, the latest trends and discounts
          </p>
          <form className="w-full" onSubmit={(e) => { e.preventDefault(); handleClose(); }}>
            <div className="flex items-center border-b border-arcadia-dark">
              <input
                type="email"
                placeholder="Your email..."
                className="flex-1 py-3 bg-transparent outline-none text-sm placeholder:text-arcadia-gray"
              />
              <button
                type="submit"
                className="p-2 hover:opacity-70 transition-opacity"
                aria-label="Subscribe"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
