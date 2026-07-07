import React from "react";
import ContactForm from "./ContactForm";
import { Mail, Phone, MapPin, ShieldCheck, Compass } from "lucide-react";

export default function ContactPage() {
  const contactDetails = [
    { title: "Parent Company Address", desc: "Level 14, Zenith Tower, Motijheel C/A, Dhaka, Bangladesh", icon: <MapPin className="w-5 h-5 text-purple-400" /> },
    { title: "Corporate Inquiries", desc: "relations@purrfectuniverse.com", icon: <Mail className="w-5 h-5 text-cyan-400" /> },
    { title: "Ecosystem Support Desk", desc: "+880 2 9567890", icon: <Phone className="w-5 h-5 text-indigo-400" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
          Ecosystem Interface
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Get in Touch
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Have business inquiries, partnership proposals, or career questions? Send a direct dispatch to our ecosystem desks.
        </p>
      </div>

      {/* Grid of details and form */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start max-w-5xl mx-auto">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-display font-bold text-2xl text-white">Contact Information</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
            Our central desk is available during standard business hours (Sunday to Thursday, 9 AM to 6 PM GMT+6) to route your questions to the respective sister companies.
          </p>

          <div className="space-y-4">
            {contactDetails.map((detail) => (
              <div key={detail.title} className="glass-panel p-4 rounded-xl flex items-start space-x-3.5 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  {detail.icon}
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white font-sans">{detail.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">{detail.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-5 text-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />
            </div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">Corporate Governance Checked</h4>
            <p className="text-[9px] text-slate-500 font-sans mt-1">
              All communications are logged for safety and compliance audit purposes under group standards.
            </p>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
