'use client'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "What is the best time to visit Bali?",
      answer: "The best time to visit Bali is during the dry season (April to October). The weather is perfect for beach activities and exploring the island. However, Bali is a year-round destination, and even during the wet season, you can still enjoy many activities."
    },
    {
      question: "Do I need a visa to visit Bali?",
      answer: "Most countries can enter Indonesia visa-free for up to 30 days. However, it's best to check with your local Indonesian embassy or consulate for the most up-to-date visa requirements for your country."
    },
    {
      question: "What should I pack for my Bali trip?",
      answer: "Pack light, breathable clothing, swimwear, sunscreen, insect repellent, and comfortable walking shoes. Don't forget your camera, power adapter, and any necessary medications. If you plan to visit temples, bring modest clothing that covers your shoulders and knees."
    },
    {
      question: "Is Bali safe for tourists?",
      answer: "Bali is generally safe for tourists. However, like any popular tourist destination, it's important to take basic precautions such as keeping your belongings secure, being aware of your surroundings, and following local customs and regulations."
    },
    {
      question: "What currency is used in Bali?",
      answer: "The official currency in Bali is the Indonesian Rupiah (IDR). While some places accept credit cards, it's recommended to carry cash for smaller purchases and local markets. ATMs are widely available in tourist areas."
    },
    {
      question: "How do I get around in Bali?",
      answer: "You can get around Bali by taxi, ride-hailing apps, private driver, or renting a scooter. For longer distances, private drivers are recommended. Always negotiate prices before getting into a taxi and ensure you have proper insurance if renting a vehicle."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-blue-100 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Find answers to common questions about traveling to Bali.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" className="w-full flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-none bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 px-6 py-2"
              >
                <AccordionTrigger className="w-full text-left text-lg font-semibold text-slate-800 py-4 hover:no-underline [&_svg]:text-blue-500 [&_svg]:size-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed pt-0 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Still have questions?</h3>
          <p className="text-slate-600 mb-6">We&apos;re here to help! Contact us for more information.</p>
          <a
            href="#contact"
            className="inline-block bg-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}