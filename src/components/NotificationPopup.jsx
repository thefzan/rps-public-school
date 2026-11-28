
import { useState, useEffect } from "react";
import { X } from "lucide-react";

const NotificationPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center p-4">

      <div className="relative w-full max-w-[480px] aspect-square bg-white rounded-2xl overflow-hidden shadow-2xl">

        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 z-10 bg-red-700 text-white rounded-full p-2 hover:bg-red-900 transition shadow-lg"
          aria-label="Close notification"
        >
          <X size={24} />
        </button>

        {/* Notification Image */}
        <img
          src="/images/notification.jpeg"
          alt="R.P.S Public School Notification"
          className="w-full h-full object-contain"
        />

      </div>
    </div>
  );
};

export default NotificationPopup;
