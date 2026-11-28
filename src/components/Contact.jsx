
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Navigation,
  School,
} from "lucide-react";

const Contact = () => {
  const phoneNumbers = [
    {
      number: "+91 6386848793",
      tel: "+916386487893",
    },
    {
      number: "+91 9721231093",
      tel: "+919721231093",
    },
  ];

  const whatsappNumber = "916386487893";

  const address =
    "Maskanwa Road, Kali Bagiya, Gaura Chowki, Gonda, Uttar Pradesh";

  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=R.P.S+Public+School+Gaura+Chowki+Gonda";

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-red-700 font-bold uppercase tracking-widest text-sm">
            Get In Touch
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            Contact <span className="text-red-700">Our School</span>
          </h2>

          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-600 mt-5">
            We would be happy to answer your questions and help you
            learn more about our school.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Contact Information */}
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-9">

            <h3 className="text-2xl font-bold text-gray-900 mb-7">
              Let's Connect
            </h3>

            {/* Address */}
            <div className="flex gap-4 mb-7">
              <div className="w-12 h-12 shrink-0 bg-yellow-400 text-red-900 rounded-xl flex items-center justify-center">
                <MapPin size={24} />
              </div>

              <div>
                <h4 className="font-bold text-gray-900">
                  School Address
                </h4>

                <p className="text-gray-600 text-sm leading-6 mt-1">
                  {address}
                </p>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="flex gap-4 mb-7">
              <div className="w-12 h-12 shrink-0 bg-yellow-400 text-red-900 rounded-xl flex items-center justify-center">
                <Phone size={24} />
              </div>

              <div>
                <h4 className="font-bold text-gray-900">
                  Contact Numbers
                </h4>

                <div className="flex flex-col gap-2 mt-2">
                  {phoneNumbers.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="text-red-800 font-semibold hover:text-red-600"
                    >
                      {phone.number}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Timing */}
            <div className="flex gap-4 mb-8">
              <div className="w-12 h-12 shrink-0 bg-yellow-400 text-red-900 rounded-xl flex items-center justify-center">
                <Clock size={24} />
              </div>

              <div>
                <h4 className="font-bold text-gray-900">
                  School Information
                </h4>

                <p className="text-gray-600 text-sm mt-1">
                  Nursery to Class 8th
                </p>

                <p className="text-gray-600 text-sm">
                  English Medium
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">

              <a
                href={`https://wa.me/${whatsappNumber}?text=Hello%2C%20I%20want%20to%20enquire%20about%20R.P.S%20Public%20School.`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full font-bold transition"
              >
                <MessageCircle size={19} />
                WhatsApp Us
              </a>

              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-red-800 hover:bg-red-900 text-white px-5 py-3 rounded-full font-bold transition"
              >
                <Navigation size={19} />
                Get Directions
              </a>

            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden min-h-[350px] bg-gray-100 border border-gray-200">
            <iframe
              title="R.P.S Public School Location"
              src="https://maps.google.com/maps?q=Gaura%20Chowki%2C%20Gonda%2C%20Uttar%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              className="min-h-[350px] w-full"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-red-800 rounded-2xl p-8 sm:p-10 text-center relative overflow-hidden">
          <School className="absolute -right-5 -bottom-5 text-white/10" size={160} />

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white relative">
            Give Your Child a Bright Future!
          </h3>

          <p className="text-red-100 mt-3 relative">
            Connect with us to learn more about R.P.S Public School.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}?text=Hello%2C%20I%20would%20like%20to%20know%20about%20admission.`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-6 bg-yellow-400 hover:bg-yellow-500 text-red-900 px-7 py-3 rounded-full font-bold transition relative"
          >
            <MessageCircle size={20} />
            Enquire Now
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;
