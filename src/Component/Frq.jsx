import React, { useState } from "react";

const faqData = [
    {
        question: "How can I purchase tickets for events?",
        answer: "You can purchase tickets directly from our website. Simply visit the event page, select your desired seats or package, and proceed to checkout. We accept various payment methods including credit cards and PayPal.",
        image: "https://via.placeholder.com/500x300?text=Event+Tickets+Image",
    },
    {
        question: "What should I bring to the event?",
        answer: "Please bring a valid ticket or e-ticket for entry. If the event is outdoor, we recommend bringing sun protection or an umbrella, and if it’s an indoor event, you may want to bring a light jacket. Check the event details for any specific requirements.",
        image: "https://via.placeholder.com/500x300?text=Event+Preparation+Image",
    },
    {
        question: "Are there any age restrictions for attending events?",
        answer: "Age restrictions depend on the type of event. Family-friendly events are generally open to all ages, while some sports events may have age limits due to safety concerns. Please refer to the event page for specific age requirements.",
        image: "https://via.placeholder.com/500x300?text=Age+Restrictions+Image",
    },
    {
        question: "How do I get to the event location?",
        answer: "Event venues are easily accessible by public transportation, taxi, and parking is available nearby. For specific directions and transportation options, please check the venue page or contact customer support.",
        image: "https://via.placeholder.com/500x300?text=Event+Location+Directions+Image",
    },
    {
        question: "Can I get a refund for my event tickets?",
        answer: "Refund policies vary depending on the event. If the event is canceled or rescheduled, tickets are usually refunded or exchanged. For other cases, please refer to the ticket policy on the event page.",
        image: "https://via.placeholder.com/500x300?text=Refund+Policy+Image",
    },
    {
        question: "Is food and drink available at the event?",
        answer: "Yes, most events offer food and drink stands inside the venue. Some premium tickets include meal packages. Please check the event details for food options and any restrictions on bringing outside food or beverages.",
        image: "https://via.placeholder.com/500x300?text=Food+and+Drink+Image",
    },
    {
        question: "How can I contact the event organizers?",
        answer: "For event-related inquiries, you can contact our customer support team through email at support@eventsite.com, or use the contact form available on the event page. For urgent matters, feel free to call our helpline.",
        image: "https://via.placeholder.com/500x300?text=Event+Organizers+Contact+Image",
    }
];


const Frq = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(index === openIndex ? null : index);
    };

    return (
        <div className="max-w-5xl mx-auto  px-4">
          
            <div className="flex justify-between gap-20 items-center">
                <div className="flex-1">
                    <img src="https://i.ibb.co/WpBRFLmY/FAQtest2-927x1024-png.webp" alt="" />
                </div>
                <div className="flex-1">
                      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Frequently Asked Questions</h2>
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className="mb-4 border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-[0px_2px_20px_rgba(255,0,0,0.2),0px_0px_30px_rgba(0,0,255,0.3)]"
                        >
                            <button
                                onClick={() => toggle(index)}
                                className="w-full text-left px-5 py-4 bg-white hover:bg-gray-50 flex justify-between items-center"
                            >
                                <span className="text-lg font-medium text-gray-900">
                                    {item.question}
                                </span>
                                <span className="text-2xl text-orange-500">
                                    {openIndex === index ? "-" : "+"}
                                </span>
                            </button>
                            {openIndex === index && (
                                <div className="px-5 pb-4 text-gray-700 bg-gray-50">
                                    {item.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Frq;
