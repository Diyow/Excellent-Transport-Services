import Image from "next/image";

export default function FastBoat() {
  const phoneNumber = "62895421657803";
  const message = "Halo, saya ingin informasi tiket fastboat.";

  return (
    <section id="fast-boat" className="py-16 sm:py-20 bg-gradient-to-b from-white to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cover Image */}
        <div className="relative h-52 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg mb-10 sm:mb-16">
          <Image
            src="https://images.unsplash.com/photo-1588775729523-87896b63bcb1?"
            alt="Fast Boat Cover"
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Fast Boat
              </h2>
              <p className="text-base sm:text-lg text-white/90 max-w-2xl">
                Get your fast boat tickets to Lembongan, Penida, Gili Trawangan, Gili Air, Lombok, etc.
              </p>
              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 mt-4 rounded-full shadow hover:bg-green-700 transition-colors duration-200"
              >
                More information whatsapp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
