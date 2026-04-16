"use client";

import { useState } from "react";

export default function ConsultationPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");

      setSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (err: any) {
      alert("Something went wrong: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#08080A] pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-3xl">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tightest mb-6">
            Request Consultation
          </h1>
          <p className="text-white/70 text-lg font-light">
            A consultant will review your request and get back to you.
          </p>
        </div>

        {/* FORM */}
        {!success && (
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-10">
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="text-white text-sm block mb-2">Full Name</label>
                <input name="fullName" required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold" />
              </div>

              <div>
                <label className="text-white text-sm block mb-2">Email Address</label>
                <input name="email" type="email" required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold" />
              </div>

              <div>
                <label className="text-white text-sm block mb-2">Phone Number</label>
                <input name="phone" type="tel" required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold" />
              </div>

              <div>
                <label className="text-white text-sm block mb-2">Business Name</label>
                <input name="businessName" required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold" />
              </div>

              <div>
                <label className="text-white text-sm block mb-2">Location</label>
                <input name="location" required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold" />
              </div>

              <div>
                <label className="text-white text-sm block mb-2">Service Needed</label>
                <select name="service" required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold">
                  <option>Website Development</option>
                  <option>Website Upgrade</option>
                  <option>ICT Training</option>
                  <option>Office Networking</option>
                  <option>Tech Consultation</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-white text-sm block mb-2">Project Description</label>
                <textarea name="description" rows={4} required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold" />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-brand-gold text-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50"
              >
                {loading ? "Sending..." : "Submit Request"}
              </button>

            </form>
          </div>
        )}

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="text-center bg-white/[0.03] border border-white/10 rounded-2xl p-12">

            <h2 className="text-3xl font-bold text-white mb-6">
              Thank You.
            </h2>

            <p className="text-white/70 text-lg mb-8">
              A consultant will review your request within 24 hours.
            </p>

            <div className="border-t border-white/10 pt-8">
              <p className="text-white mb-6">
                Need urgent response?
              </p>

              <a
                href="https://wa.me/2349046519562"
                target="_blank"
                className="inline-block bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest transition-all"
              >
                Chat With Us on WhatsApp
              </a>
            </div>

          </div>
        )}

      </div>

      {/* Custom style */}
      <style jsx>{`
        .tracking-tightest {
          letter-spacing: -0.06em;
        }
      `}</style>
    </main>
  );
}