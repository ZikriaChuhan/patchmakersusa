"use client";

import { useState, useRef, useEffect } from "react";

export default function FaqAccordion() {
  const faqs = [
    {
      question: "Is Each Patch Custom Styled?",
      answer: "Yes, being a patch creator before making custom patches, we listen closely to your ideas and preferences to create patches that reflect your vision accurately. Each patch is not only a symbol of your identity/brand, but also an enhancement to whatever item you choose to adorn. From the initial concept to the final product, we ensure every detail is crafted to meet your specific requirements, making each patch truly unique.",
    },
    {
      question: "Can You Trust the Quality of Patch Makers USA?",
      answer: "To ensure quality, Patchmakers USA offers clear communication, proper guidance with expertise throughout the design process, and consistent quality control, delivering patches that meet or exceed industry standards. Additionally, you can check our customer reviews that frequently highlight our excellent customer service and satisfaction guarantee, making them a trustworthy choice for custom patches.",
    },
    {
      question: "How Fast Is Our Service?",
      answer: "Pride ourselves on our efficient service. From the moment you contact us to order custom quality patches, our team works diligently to create and deliver your patches promptly. We understand the importance of deadlines and are committed to meeting them, ensuring you receive your patches when you need them, without any hassle.",
    },
    {
      question: "What Makes Our Customer Service Stand Out?",
      answer: "Our customer service team is dedicated to making your experience as smooth as possible. They are always ready to answer your questions, help with designs, and make sure you’re completely satisfied with your patches. We value your happiness with our products and strive to provide personalized support whenever you need it.",
    },
    {
      question: "Why Choose Us for Quality Custom Patches?",
      answer: "When you work with us you have access to creative minds that can bring any idea to life. We offer flexible design solutions and are always ready to provide inspiration and advice to perfect your project. Our goal is to make your creative journey enjoyable and successful, resulting in patches that perfectly capture your vision.",
    },
    {
      question: "What is the typical turnaround time for Custom Patches?",
      answer: "Once you’ve submitted your order and approved your digital mock up, production of your patches typically takes between three to five business days. Expect longer production times for larger orders. When we complete production, we ship the patches via your chosen shipping method, with our guarantee that we use the fastest shipping available from the different couriers we utilize. Typically, customers receive their custom patches in 7 to 10 business days after the approval of their digital mock up.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 py-6 ">
      {faqs.map((faq, index) => (
        <AccordionItem
          key={index}
          faq={faq}
          isOpen={openIndex === index}
          onClick={() => toggle(index)}
        />
      ))}
    </div>
  );
}

function AccordionItem({ faq, isOpen, onClick }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <div className="border rounded-lg overflow-hidden transition-all">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-[#1f4f97] p-4 text-left font-medium focus:outline-none"
      >
        {faq.question}
        <span className="ml-2 text-xl">{isOpen ? "-" : "+"}</span>
      </button>

      <div
        ref={contentRef}
        style={{ maxHeight: `${height}px` }}
        className={`transition-all duration-300 ease-in-out overflow-hidden`}
      >
        <p className="p-4 pt-0 text-left text-gray-600">{faq.answer}</p>
      </div>
    </div>
  );
}
