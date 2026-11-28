
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUp,
  GraduationCap,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white">

      <div className="max-w-7xl mx-auto px-4 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* School Details */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="R.P.S Logo"
                className="w-14 h-14 rounded-full object-contain bg-white"
              />

              <div>
                <h3 className="text-xl font-extrabold">
                  R.P.S Public School
                </h3>
                <p className="text-yellow-400 text-xs">
                  Quality Education, Bright Future
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-7 mt-5">
              Empowering young minds through quality education,
              knowledge, discipline and strong values.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-yellow-400 mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-300 text-sm">
              {[
                ["Home", "#home"],
                ["About Us", "#about"],
                ["Facilities", "#facilities"],
                ["Our Leadership", "#team"],
                ["Gallery", "#gallery"],
                ["Contact Us", "#contact"],
              ].map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  className="hover:text-yellow-400 transition"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-bold text-yellow-400 mb-5">
              Contact Information
            </h3>

            <div className="flex gap-3 mb-5">
              <MapPin className="text-yellow-400 shrink-0" size={20} />
              <p className="text-gray-300 text-sm leading-6">
                Maskanwa Road, Kali Bagiya, Gaura Chowki,
                Gonda, Uttar Pradesh
              </p>
            </div>

            <a
              href="tel:+916386487893"
              className="flex items-center gap-3 mb-4 text-gray-300 hover:text-yellow-400 text-sm"
            >
              <Phone className="text-yellow-400" size={19} />
              +91 6386848793
            </a>

            <a
              href="tel:+919721231093"
              className="flex items-center gap-3 mb-5 text-gray-300 hover:text-yellow-400 text-sm"
            >
              <Phone className="text-yellow-400" size={19} />
              +91 9721231093
            </a>

            <a
              href="https://wa.me/916386487893"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-3 rounded-full text-sm font-bold transition"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-xs text-center">
            © {new Date().getFullYear()} R.P.S Public School.
            All Rights Reserved.
          </p>
          <p className="text-gray-400 text-xs text-center">
  Developed by{" "}
  <a
    href="https://thefzan06.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-yellow-400 font-semibold hover:text-white transition"
  >
    Syed Faizan
  </a>
</p>

          <a
            href="#home"
            className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 text-sm font-semibold"
          >
            Back to Top
            <ArrowUp size={17} />
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
