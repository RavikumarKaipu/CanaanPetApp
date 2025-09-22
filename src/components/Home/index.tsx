import React, { useEffect, useRef, useState } from "react";

const images: string[] = [
  "/assets/pet.jpg",
  "/assets/Pet Grooming.png",
  "/assets/medical.png",
  "/assets/petwalk.png",
];

const imagesSet:string[]=[
              "/images/c1.jpg",
              "/images/c2.jpg",
              "/images/c3.jpg",
              "/images/c4.jpg",
              "/images/c5.jpg",
              "/images/c6.jpg",
              "/images/pet3.jpg",
              "/images/pet2.jpg",
            ]

const Home: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const imagesPet: number[] = Array.from({ length: 5 }, (_, i) => i + 1);

  // Gallery scroll refs & state
  const galleryRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  // Carousel controls
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => nextSlide(), 5000);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = () => {
    const el = galleryRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const t = setTimeout(handleScroll, 80);
    el.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [galleryRef.current]);

  return (
    <div className="w-full">
      {/* Carousel */}
      <div className="relative w-full h-[90vh] overflow-hidden">
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute top-1/2 left-5 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full z-10 hover:bg-opacity-70 transition"
        >
          ❮
        </button>

        <img
          src={images[currentIndex]}
          alt={`carousel ${currentIndex + 1}`}
          className="w-full h-full object-cover transition-all duration-500"
        />

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute top-1/2 right-5 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full z-10 hover:bg-opacity-70 transition"
        >
          ❯
        </button>

        <div className="absolute bottom-5 w-full flex justify-center gap-2">
          {images.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              role="button"
              aria-label={`Go to slide ${idx + 1}`}
              className={`w-4 h-4 rounded-full cursor-pointer ${
                idx === currentIndex ? "bg-blue-700" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

        

      {/* Testimonials */}
      <section className="bg-gradient-to-tr from-white to-gray-100 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-16" style={{ color: "var(--blue)" }}>
          What Our Happy
          <br /> Clients Say
        </h1>

        <div className="flex flex-wrap justify-center gap-8">
          <div style={{ backgroundColor: "var(--blue)" }} className=" text-white p-6 rounded-2xl w-72 min-h-[300px] shadow-md hover:-translate-y-2 transition">
            <img
              src="/images/pet1.jpg"
              alt="testimonial pet"
              className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
            />
            <p className="mb-3 text-sm">
              “I'm a testimonial. Click to edit me and add text that says something nice about you
              and your services.”
            </p>
            <h4 className="font-semibold">Dani, Pacific Heights</h4>
          </div>

          <div style={{ backgroundColor: "var(--blue)" }}  className="text-white p-6 rounded-2xl w-72 min-h-[300px] shadow-md hover:-translate-y-2 transition mt-24">
            <img
              src="/images/pet2.jpg"
              alt="testimonial pet"
              className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
            />
            <p className="mb-3 text-sm">
              “I'm a testimonial. Click to edit me and add text that says something nice about you
              and your services.”
            </p>
            <h4 className="font-semibold">Tommy, Stonestown</h4>
          </div>

          <div style={{ backgroundColor: "var(--blue)" }} className="text-white p-6 rounded-2xl w-72 min-h-[300px] shadow-md hover:-translate-y-2 transition mt-12">
            <img
              src="/images/pet3.jpg"
              alt="testimonial pet"
              className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
            />
            <p className="mb-3 text-sm">
              “I'm a testimonial. Click to edit me and add text that says something nice about you
              and your services.”
            </p>
            <h4 className="font-semibold">Jill & Emma, Hayes Valley</h4>
          </div>
        </div>
      </section>

      <section className="bg-blue-900 py-12 text-center relative">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">See All Our Glamorous Customers</h2>
        <button className="bg-white text-blue-900 font-bold px-6 py-3 rounded-full mb-6 hover:bg-gray-100 transition">
          Follow Us
        </button>

        <div className="relative overflow-hidden px-6">
          {showLeft && (
            <button
              onClick={() => galleryRef.current?.scrollBy({ left: -300, behavior: "smooth" })}
              className="absolute top-1/2 -translate-y-1/2 left-2 bg-white bg-opacity-80 text-blue-900 font-bold p-3 rounded-full shadow-md hover:bg-opacity-100 transition z-10"
            >
              &#8592;
            </button>
          )}

<div
  ref={galleryRef}
  className="flex gap-4 overflow-x-hidden scroll-smooth py-4 scrollbar-hide"
>
  {imagesSet.map((src, idx) => (
    <div
      key={idx}
      className="relative flex-shrink-0 w-80 h-80 rounded-lg overflow-hidden group"
    >
      <img
        src={src}
        alt={`customer ${idx + 1}`}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent text-white py-2 text-center font-bold opacity-0 group-hover:opacity-100 transition">
        {[
          "Lovely Groom ❤️",
          "Fresh & Happy 🐾",
          "Looking Glam ✨",
          "Perfect Style 😍",
          "Best Day Ever 🎉",
          "Pawfect Beauty 🐶",
          "Adorable Look 💕",
          "Stylish Pup 🐕",
        ][idx]}
      </div>
    </div>
  ))}
</div>


          {showRight && (
            <button
              onClick={() => galleryRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
              className="absolute top-1/2 -translate-y-1/2 right-2 bg-white bg-opacity-80 text-blue-900 font-bold p-3 rounded-full shadow-md hover:bg-opacity-100 transition z-10"
            >
              &#8594;
            </button>
          )}
        </div>
      </section>

        <section className=" text-center py-10 px-4 md:px-8 bg-gradient-to-tr from-white to-[#fdf7f5] rounded-xl animate-fadeInUp">
      <h2 style={{color:'var(--blue)'}} className="text-3xl md:text-4xl font-bold text-center mb-8 relative inline-block">
        🐾 Pet Gallery 🐾
        <span className="absolute left-1/2 -bottom-2 w-20 h-1 bg-[#96b2f3] rounded-full -translate-x-1/2"></span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {imagesPet.map((num) => (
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
    </div>
  );
};

export default Home;
