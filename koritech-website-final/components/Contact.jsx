"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle,
  Phone, Compass, Send } from "lucide-react";

const serviceOptions = [
  "School Website Development",
  "School Branding",
  "CBE & CBC Digital Support",
  "Digital Literacy Training",
  "Audio-Visual Integration",
  "Digital Assessment Tools",
  "Learning Management System",
  "Academic Resource Development",
  "Other",
];

const initialForm = {
  name: "",
  organization: "",
  phone: "",
  email: "",
  service: serviceOptions[0],
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const update = (field) => (event) =>
    setForm({ ...form, [field]: event.target.value });

  const handleSubmit = () => {
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please fill in at least your name and a short message.");
      return;
    }
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("That email address doesn't look right — please check it.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(
      `Enquiry: ${form.service} — ${form.organization || form.name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `School / Organization: ${form.organization}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email}`,
        `Service Needed: ${form.service}`,
        "",
        "Message:",
        form.message,
      ].join("\n")
    );
    window.location.href = `mailto:info@koritech.co.ke?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full rounded-md border border-navy-100 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-700/50 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/30";

  return (
    <section id="contact" className="bg-navy-950 bg-ruled-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Contact details */}
          <div className="margin-rule">
            <p className="eyebrow-on-dark mb-4">Contact Koritech</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Let&apos;s modernise your school
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy-100/90">
              Tell us what your school needs — a website, branding, CBE
              resources, training, or a full digital transformation plan. We
              respond quickly and speak teacher.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="mt-1 shrink-0 text-gold-400" />
                <div>
                  <p className="font-semibold text-white">Koritech Learning Systems</p>
                  <p className="text-sm text-navy-100/85">
                    Nairobi CBD, Kenya
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail size={20} className="mt-1 shrink-0 text-gold-400" />
                <a
                  href="mailto:info@koritech.co.ke"
                  className="text-navy-100 transition-colors hover:text-gold-400"
                >
                  info@koritech.co.ke
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Phone size={20} className="mt-1 shrink-0 text-gold-400" />
                <a
                  href="tel:+254786578372"
                  className="text-navy-100 transition-colors hover:text-gold-400"
                >
                  0786 578 372
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Compass size={20} className="mt-1 shrink-0 text-gold-400" />
                <div>
                  <p className="text-sm text-navy-100/85">Featured product</p>
                  <a
                    href="https://www.exampilot.co.ke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white transition-colors hover:text-gold-400"
                  >
                    www.exampilot.co.ke
                  </a>
                </div>
              </li>
            </ul>

            <a
              href="https://wa.me/254786578372"
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-10 bg-[#25D366] text-navy-950 hover:brightness-110"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl bg-white p-6 shadow-2xl shadow-navy-950/40 sm:p-8">
            <h3 className="font-display text-xl font-bold text-navy-900">
              Send us an enquiry
            </h3>
            <p className="mt-1 text-sm text-navy-700">
              This opens your email app with the message ready to send.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                  Name
                </label>
                <input id="name" type="text" value={form.name} onChange={update("name")} placeholder="Your full name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="organization" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                  School / Organization
                </label>
                <input id="organization" type="text" value={form.organization} onChange={update("organization")} placeholder="e.g. Mwangaza Hills Senior School" className={inputClass} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                  Phone
                </label>
                <input id="phone" type="tel" value={form.phone} onChange={update("phone")} placeholder="07XX XXX XXX" className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                  Email
                </label>
                <input id="email" type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" className={inputClass} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                  Service Needed
                </label>
                <select id="service" value={form.service} onChange={update("service")} className={inputClass}>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                  Message
                </label>
                <textarea id="message" rows={4} value={form.message} onChange={update("message")} placeholder="Tell us about your school and what you need…" className={inputClass} />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-brand-red">
                {error}
              </p>
            )}

            <button type="button" onClick={handleSubmit} className="btn-navy mt-6 w-full">
              Send Enquiry <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
