export default function TravelTips() {
  const tips = [
    {
      title: "Best Time to Visit",
      content: "The best time to visit Bali is during the dry season (April to October). The weather is perfect for beach activities and exploring the island.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      )
    },
    {
      title: "Local Customs",
      content: "Respect local customs by dressing modestly when visiting temples. Always ask permission before taking photos of locals.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: "Packing Guide",
      content: "Pack light, breathable clothing, swimwear, sunscreen, and insect repellent. Do't forget your camera and power adapter.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    }
  ];

  return (
    <section id="travel-tips" className="py-20 bg-gradient-to-b from-blue-100 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Travel Tips
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Essential information and insights to help you plan your perfect Bali trip.
          </p>
        </div>

        {/* Travel Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {tips.map((tip) => (
            <div
              key={tip.title}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-blue-400 mb-4">{tip.icon}</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{tip.title}</h3>
              <p className="text-slate-500">{tip.content}</p>
            </div>
          ))}
        </div>

        {/* Blog Posts */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          ...
        </div> */}

        {/* Newsletter Signup */}
        {/* <div className="mt-16 bg-teal-600 rounded-2xl p-8 text-center">
          ...
        </div> */}
      </div>
    </section>
  );
}