
import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Facilities", href: "#facilities" },
    { name: "Our Team", href: "#team" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const whatsappNumber = "916386487893";

  return (
    <>
      {/* Top Information Bar */}
      <div className="bg-red-800 text-white px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
          <p className="flex items-center gap-2">
            <MapPin size={15} />
            Maskanwa Road, Kali Bagiya, Gaura Chowki, Gonda
          </p>

          <a
            href="tel:+916386487893"
            className="flex items-center gap-2"
          >
            <Phone size={15} />
            +91 6386848793
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

          {/* Logo and School Name */}
          <a href="#home" className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="RPS School Logo"
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-full"
            />

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-red-800">
                R.P.S Public School
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-yellow-600">
                Quality Education, Bright Future
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-semibold text-gray-700 hover:text-red-700 transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-red-900 px-5 py-3 rounded-full font-bold transition"
            >
              <MessageCircle size={18} />
              Enquire Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-red-800 p-2"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-red-800 text-white px-5 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block font-semibold hover:text-yellow-300"
              >
                {link.name}
              </a>
            ))}

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-yellow-400 text-red-900 rounded-full py-3 font-bold"
            >
              <MessageCircle size={18} />
              Enquire on WhatsApp
            </a>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
