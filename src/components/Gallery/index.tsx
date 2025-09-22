import React from "react";

const Gallery: React.FC = () => {
  const images: number[] = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <section className="py-10 px-4 md:px-8 bg-gradient-to-tr from-white to-[#fdf7f5] rounded-xl animate-fadeInUp">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-8 relative inline-block">
        🐾 Pet Gallery 🐾
        <span className="absolute left-1/2 -bottom-2 w-20 h-1 bg-[#96b2f3] rounded-full -translate-x-1/2"></span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((num) => (
          <div
            key={num}
            className="relative overflow-hidden rounded-xl shadow-sm transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <img
              src={`/images/pet${num}.jpg`}
              alt={`Pet ${num}`}
              className="w-full h-64 sm:h-52 md:h-64 object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 flex justify-center items-end pb-4 transition-opacity duration-400 hover:opacity-100 rounded-xl">
              <p className="text-white font-semibold text-lg text-shadow-md">
                🐶 Cute Pet {num}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
