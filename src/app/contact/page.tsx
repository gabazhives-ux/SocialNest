import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactFormClient from "@/components/ContactFormClient";
import { Phone, Mail, MessageSquare } from "lucide-react";

export default async function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Get In Touch
            </h1>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Have questions about SMM order speeds, bulk digital accounts, or custom API setups? Drop us a line and our team will get back to you within 2 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
            {/* Contact details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-brand-navy-light border border-white/5 p-8 rounded-2xl">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white">Direct Support Channels</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Skip the form and contact our main support representatives directly. We are highly active on WhatsApp.
                </p>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-semibold">Call or WhatsApp</p>
                      <a href="tel:+2349135329499" className="text-sm text-slate-200 hover:text-brand-emerald transition-colors font-medium">
                        +234 913 532 9499
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-semibold">Email Support</p>
                      <a href="mailto:Oduolakehinde645@gmail.com" className="text-sm text-slate-200 hover:text-brand-emerald transition-colors font-medium break-all">
                        Oduolakehinde645@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald shrink-0">
                      <MessageSquare size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-semibold">Working Hours</p>
                      <p className="text-sm text-slate-200">Daily: 8:00 AM - 10:00 PM (GMT+1)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 text-xs text-slate-500 leading-relaxed">
                Important: SocialNest support will never ask for your account password or payment PIN. Only fund your wallet via our official dashboard.
              </div>
            </div>

            {/* Client contact form */}
            <div className="lg:col-span-7 bg-brand-navy-light border border-white/5 p-8 rounded-2xl flex flex-col justify-center">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
