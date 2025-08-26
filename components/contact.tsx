"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send, Github, Linkedin } from "lucide-react";

// 👉 edit these once
const GITHUB_URL = "https://github.com/Ushan-Fernando18";
const LINKEDIN_URL = "https://www.linkedin.com/in/ushan-fernando18/";
const EMAIL = "ushanfernando18@gmail.com";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thanks! Your message was captured in the console for now.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <section id="contact" className="py-20 px-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Send me a message or reach me through the links.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-8 backdrop-blur">
            <h3 className="mb-6 text-2xl font-semibold text-white">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-white"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    // ⬇ no placeholder
                    className="block w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-white"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    // ⬇ no placeholder
                    className="block w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Subject removed */}

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  // ⬇ no placeholder
                  className="block w-full resize-none rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3 font-medium text-white transition hover:scale-[1.02] hover:bg-blue-500/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>

          {/* Info + Connect */}
          <div className="space-y-8">
            {/* Info */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-8 backdrop-blur">
              <h3 className="mb-6 text-2xl font-semibold text-white">
                Get in Touch
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-blue-500/15 p-3">
                    <Mail className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-white">Email</h4>
                    <p className="text-zinc-400">{EMAIL}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-blue-500/15 p-3">
                    <Phone className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-white">Phone</h4>
                    <p className="text-zinc-400">+94 71 6012 756</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-blue-500/15 p-3">
                    <MapPin className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-white">Location</h4>
                    <p className="text-zinc-400">Colombo, Sri Lanka</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Connect (GitHub, LinkedIn, Email only) */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-8 backdrop-blur">
              <h3 className="mb-6 text-2xl font-semibold text-white">Connect</h3>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-1 items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 transition hover:bg-blue-500"
                >
                  <Github className="h-5 w-5 text-zinc-300 transition group-hover:text-white" />
                  <span className="font-medium text-zinc-300 transition group-hover:text-white">
                    GitHub
                  </span>
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-1 items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 transition hover:bg-blue-500"
                >
                  <Linkedin className="h-5 w-5 text-zinc-300 transition group-hover:text-white" />
                  <span className="font-medium text-zinc-300 transition group-hover:text-white">
                    LinkedIn
                  </span>
                </a>
              </div>

              <a
                href={`mailto:${EMAIL}`}
                className="group mt-4 flex items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 transition hover:bg-blue-500"
              >
                <Mail className="h-5 w-5 text-zinc-300 transition group-hover:text-white" />
                <span className="font-medium text-zinc-300 transition group-hover:text-white">
                  Email
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
