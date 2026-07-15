import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQClient from "@/components/FAQClient";
import { HelpCircle, Sparkles } from "lucide-react";

// Static data — no DB query needed for FAQ
const categories = [
  { id: "all", name: "All FAQs" },
  { id: "general", name: "General" },
  { id: "wallet", name: "Wallet & Payments" },
  { id: "smm", name: "SMM Panel Orders" },
  { id: "accounts", name: "Accounts Store" },
];

const faqs = [
  {
    category: "general",
    question: "What is SocialNest?",
    answer: "SocialNest is a dual-purpose social growth hub. It acts as an automated SMM reseller panel (selling likes, followers, views) and a digital storefront for buying established, organic social media accounts.",
  },
  {
    category: "wallet",
    question: "How do I deposit money into my wallet?",
    answer: "Depositing is simple: click 'Fund Wallet' on your user dashboard. Make a manual bank transfer of your desired amount (minimum ₦1,000) to our designated OPay account. Once completed, submit the transaction ID and upload a screenshot receipt. Admins review and approve submissions, crediting your wallet instantly.",
  },
  {
    category: "smm",
    question: "How long does it take for SMM orders to start?",
    answer: "SMM orders are sent directly to the Sizzle API. Most services start within 10 to 60 seconds of order submission, though some high-volume or organic services may take up to 24 hours to fully complete.",
  },
  {
    category: "accounts",
    question: "How do I receive the social media accounts I purchase?",
    answer: "Digital account sales are 100% automated. When you purchase an account from our catalog, the system checks your wallet balance, deducts the price, marks the account as SOLD, and displays the account login credentials and recovery details immediately on your user dashboard.",
  },
  {
    category: "smm",
    question: "What is an SMM refill and how does it work?",
    answer: "Sometimes social media platforms run updates that cause followers or likes to drop. Services with a 'Refill' badge are protected. If drops occur, you can click the 'Refill' button in your order logs, and the API will automatically send additional engagement for free.",
  },
  {
    category: "wallet",
    question: "Can I withdraw money back to my bank account?",
    answer: "No, deposited funds are non-refundable and can only be used to purchase SMM panel services or digital accounts from our store. Please only deposit amounts you intend to spend.",
  },
  {
    category: "accounts",
    question: "Are the social media accounts safe from reclaiming?",
    answer: "Yes. All digital accounts sold on SocialNest are fully vetted and come with the original registered email credentials. We offer a full anti-reclaim guarantee so you can grow your brand with complete peace of mind.",
  },
  {
    category: "general",
    question: "How do I contact customer support?",
    answer: "You can open an enquiry from our Contact page or message us directly via WhatsApp at +234 913 532 9499. Email support is also available at Oduolakehinde645@gmail.com.",
  },
];

export default async function FAQPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy-dark py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 px-4 py-1.5 text-xs font-semibold text-brand-emerald">
              <Sparkles size={14} />
              <span>Got Questions?</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-slate-400 text-sm sm:text-base">
              Find instant answers to common questions about deposits, SMM orders, and our digital account marketplace.
            </p>
          </div>

          {/* Interactive FAQ Accordion (client component) */}
          <FAQClient faqs={faqs} categories={categories} />

          {/* Help Center Hook */}
          <div className="text-center bg-brand-navy-light border border-white/5 rounded-2xl p-8 space-y-4">
            <HelpCircle className="h-8 w-8 text-brand-emerald mx-auto" />
            <h3 className="text-lg font-bold text-white">Still have questions?</h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto">
              If your question isn't answered here, please message our support team on WhatsApp or send an email.
            </p>
            <div className="pt-2">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-emerald px-6 py-2.5 text-xs font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
