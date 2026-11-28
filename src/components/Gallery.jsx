
import { useState } from "react";
import { X, Images, ChevronLeft, ChevronRight } from "lucide-react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "/images/gallery/school-1.jpg",
    "/images/gallery/school-2.jpg",
    "/images/gallery/school-3.jpg",
    "/images/gallery/school-4.jpg",
    "/images/gallery/school-5.jpg",
    "/images/gallery/school-6.jpg",
  ];

  const showPrevious = () => {
    setSelectedImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setSelectedImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-red-700 font-bold uppercase tracking-widest text-sm">
            Moments at R.P.S
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            School <span className="text-red-700">Gallery</span>
          </h2>

          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-600 mt-5">
            A glimpse of our school, activities and learning environment.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">

          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="relative overflow-hidden rounded-xl aspect-[4/3] group cursor-pointer"
              aria-label={`View school photo ${index + 1}`}
            >
              <img
                src={image}
                alt={`R.P.S Public School photo ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-300 flex items-center justify-center">
                <Images
                  className="text-white opacity-0 group-hover:opacity-100 transition"
                  size={35}
                />
              </div>
            </button>
          ))}

        </div>

      </div>

      {/* Image Preview Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 text-white bg-red-700 p-2 rounded-full"
            aria-label="Close image preview"
          >
            <X size={25} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 sm:left-8 text-white bg-white/20 p-3 rounded-full"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <img
            src={images[selectedImage]}
            alt="School gallery preview"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[80vh] object-contain rounded-lg"
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 sm:right-8 text-white bg-white/20 p-3 rounded-full"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}

    </section>
  );
};

export default Gallery;
