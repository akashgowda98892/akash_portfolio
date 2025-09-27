import React from "react";

const Footer = () => {
  return <section>
    {/* ========== FOOTER ========== */}
    <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#101828' }}>
      <div className="py-6 border-t border-gray-700">
        <div className="flex flex-wrap justify-between items-center gap-2 text-white">
          {/* Logo on left */}
          <div className="flex items-center">
            <img
              src="assets/akashlogo2.png"
              alt="Logo"
              className="h-10 w-30 mr-3"
            />
          </div>
          {/* Copyright text on right */}
          <div>
            <p className="text-xs">
              © 2025 akash.dev | Built with React,Next, Tailwind CSS, and Vite
            </p>
          </div>
        </div>
      </div>
    </footer>
    {/* ========== END FOOTER ========== */}

  </section>;
};

export default Footer;
