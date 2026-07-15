"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

interface FAQClientProps {
  faqs: FAQItem[];
  categories: { id: string; name: string }[];
}

export default function FAQClient({ faqs, categories }: FAQClientProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredFaqs = faqs.filter(
    (faq) => selectedCategory === "all" || faq.category === selectedCategory
  );

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              setOpenIndex(null);
            }}
            className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              selectedCategory === cat.id
                ? "bg-brand-emerald text-brand-navy-dark shadow-md shadow-brand-emerald-glow"
                : "bg-brand-navy border border-white/10 text-slate-300 hover:text-white"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* FAQ Accordions */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="rounded-xl border border-white/5 bg-brand-navy-light overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-semibold text-white pr-4 text-sm sm:text-base">
                  {faq.question}
                </span>
                <span className="shrink-0 text-brand-emerald">
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              
              {isOpen && (
                <div className="px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
