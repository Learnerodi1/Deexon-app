import { ShieldCheck, TrendingUp, Target, Headphones } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Services() {
  const features = [
    { icon: ShieldCheck, title: "Safe & Secure", desc: "We keep your data and your business protected from the start." },
    { icon: TrendingUp, title: "Built for Growth", desc: "Our solutions are designed to work perfectly as you get bigger." },
    { icon: Target, title: "Clear Results", desc: "We focus on what helps you grow, not just fancy tech talk." },
    { icon: Headphones, title: "Always Here", desc: "We stand by our work with friendly, 24/7 support whenever you need us." },
  ];

  const websiteItems = [
    "Custom Business Websites",
    "Online Stores (E-commerce)",
    "Mobile-Friendly Layouts",
    "Search Engine Ready (SEO)",
  ];

  const workspaceItems = [
    "Office Network Setup",
    "Fast & Secure Connections",
    "Business Tech Consulting",
    "Ongoing Tech Support",
  ];

  return (
    <main className="bg-[#08080A] text-white">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 blur-[120px] rounded-full"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-1 rounded-full bg-brand-gold animate-ping"></div>
            <span className="text-[15px] font-bold uppercase tracking-[0.5em] text-brand-gold">
              Solutions for Your Success
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl uppercase font-bold leading-[0.9] tracking-tighter mb-10 max-w-4xl">
            Digital Tools to <br />
            <span className="text-brand-gold italic">Grow Your Brand.</span>
          </h1>
          <p className="text-white max-w-xl text-xl leading-relaxed mb-12">
            From professional websites to hands-on training, we provide everything you need to succeed in today’s digital world.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              href="/consultation"
              className="px-10 py-5 bg-brand-gold text-black text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-all duration-500 text-center"
            >
              Get Your Free Consultation
            </Link>
            <a
              href="#services"
              className="px-10 py-5 border border-white/10 text-white text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 text-center"
            >
              Explore What We Do
            </a>
          </div>
        </div>
      </section>

      {/* Section 01: Websites */}
      <section id="services" className="py-32 border-b border-white/5 bg-[#0A0A0F]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 p-1 bg-white/5">
              <Image
                src="/assets/services/web-dev.jpg"
                alt="Professional Website Design"
                width={1200}
                height={675}
                className="rounded-[calc(1.5rem-4px)] w-full object-cover aspect-video"
              />
            </div>
            <div className="space-y-8">
              <span className="text-brand-gold font-mono text-[10px] tracking-widest uppercase italic">01 // Websites</span>
              <h2 className="text-5xl font-bold tracking-tight text-white leading-tight">Professional <br /> Web Design.</h2>
              <p className="text-white text-lg leading-relaxed font">
                Your website is your 24/7 salesperson. We create beautiful, fast, and easy-to-use sites that turn visitors into loyal customers.
              </p>
              <ul className="grid gap-4 pt-4">
                {websiteItems.map((item) => (
                  <li key={item} className="flex items-center gap-4 text-sm font text-white">
                    <div className="h-1 w-1 rounded-full bg-brand-gold"></div> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Workspace */}
      <section className="py-32 border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <span className="text-brand-gold font-mono text-[10px] tracking-widest uppercase italic">02 // Workspace</span>
              <h2 className="text-5xl font-bold tracking-tight text-white leading-tight">Reliable <br /> Tech Hubs.</h2>
              <p className="text-white text-lg leading-relaxed font">
                Need a place to work or better tools for your office? We set up the perfect environment for businesses and professionals to thrive.
              </p>
              <ul className="grid gap-4 pt-4">
                {workspaceItems.map((item) => (
                  <li key={item} className="flex items-center gap-4 text-sm font text-white">
                    <div className="h-1 w-1 rounded-full bg-brand-gold"></div> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2 group relative overflow-hidden rounded-3xl border border-white/10 p-1 bg-white/5">
              <Image
                src="/assets/services/ict-hub.jpg"
                alt="Modern Tech Workspace"
                width={1200}
                height={675}
                className="rounded-[calc(1.5rem-4px)] w-full object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Academy */}
      <section className="py-32 border-b border-white/5 bg-[#0A0A0F]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 p-1 bg-white/5">
              <Image
                src="/assets/services/academy.jpg"
                alt="Tech Skills Training"
                width={1200}
                height={675}
                className="rounded-[calc(1.5rem-4px)] w-full object-cover aspect-video"
              />
            </div>
            <div className="space-y-8 bg-brand-gold p-12 rounded-3xl text-black shadow-[0_0_50px_-12px_rgba(212,175,55,0.2)]">
              <span className="text-black/50 font-mono text-[10px] tracking-widest uppercase italic font-bold">03 // Learning</span>
              <h2 className="text-5xl font-bold tracking-tight leading-none">The Tech <br /> Academy.</h2>
              <p className="text-black text-lg leading-relaxed font-medium">
                Start your career in tech with confidence. Our training is practical, easy to follow, and focused on helping you find real jobs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Deexon Section */}
      <section className="py-40 bg-brand-black">
        <div className="container mx-auto px-6">
          <div className="mb-24">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">Why Deexon Solutions?</h2>
            <div className="h-px w-24 bg-brand-gold"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {features.map((item, i) => (
              <div key={i} className="bg-brand-black p-10 group hover:bg-white/[0.02] transition-colors">
                <span className="text-brand-gold font-mono text-[10px] mb-8 block opacity-40 group-hover:opacity-100 transition-opacity">
                  0{i + 1}
                </span>
                <item.icon className="text-brand-gold -mt-2 mb-6 mx-auto block" />
                <h3 className="font-bold text-xl mb-4 text-white">{item.title}</h3>
                <p className="text-white text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-48 text-center bg-brand-black relative border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-none text-white mb-16">
            READY TO <br /> <span className="text-brand-gold italic">START?</span>
          </h2>
          <p className="text-white text-xl font-semi mb-16 max-w-lg mx-auto leading-relaxed">
            Let’s talk about how we can help you reach your goals with the right technology.
          </p>
          <Link
            href="/consultation"
            className="inline-block px-12 py-6 bg-brand-gold text-black text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-white transition-all duration-500"
          >
            Get Your Free Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}