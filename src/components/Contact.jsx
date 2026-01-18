import { FaEnvelope, FaWhatsapp, FaArrowRight } from "react-icons/fa";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col
                 pt-32 pb-16 mt-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[500px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full"
        ></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col flex-1">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold">
          Let’s <span className="text-indigo-400">Work Together</span>
        </h2>

        {/* Subtext */}
        <p className="mt-6 text-white/70 text-lg max-w-2xl mx-auto">
          Have a project in mind or just want to say hello?
          I’m always open to discussing new ideas and opportunities.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">
          {/* Email */}
          <a
            href="mailto:akkshaykate@gmail.com"
            className="inline-flex items-center justify-center gap-3
                       px-8 py-4 rounded-full bg-indigo-500
                       hover:bg-indigo-600 transition font-medium text-lg"
          >
            <FaEnvelope />
            Email Me
            <FaArrowRight />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/919561068321"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3
                       px-8 py-4 rounded-full border border-white/20
                       hover:bg-white/5 transition font-medium text-lg"
          >
            <FaWhatsapp className="text-green-400" />
            WhatsApp
          </a>
        </div>

        {/* Footer Text */}
        <p className="mt-auto pt-16 text-sm text-white/40">
          © 2026 Akshay. All rights reserved.
        </p>
      </div>
    </section>
  );
}
