"use client";

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "./BrandIcons";
import { profile } from "../data/projects";

type Status = { type: "idle" | "success" | "error"; message: string };

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: "error", message: "Merci de remplir les champs obligatoires (nom, e-mail et message)." });
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setStatus({ type: "error", message: "Merci d'indiquer une adresse e-mail valide." });
      return;
    }

    const fullSubject = subject.trim() || `Nouveau message depuis le portfolio - ${name.trim()}`;
    const body = `Bonjour Chaima,\n\n${message.trim()}\n\n---\nNom : ${name.trim()}\nE-mail : ${email.trim()}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus({
      type: "success",
      message: "Votre logiciel de messagerie va s'ouvrir avec le message prérempli. Il vous suffit de l'envoyer.",
    });
  };

  return (
    <section id="contact" className="section-anchor relative bg-[#F1EDF7] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D0C2EC] to-transparent" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Contact</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#262235] sm:text-5xl">
            Travaillons <span className="text-[#3E639F]">ensemble</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#6F6A82]">
            Une opportunité, un projet ou une question ? Je serais ravie d&apos;échanger avec vous.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(66,103,168,0.05)]">
              <h3 className="text-xl font-semibold text-[#262235]">Mes coordonnées</h3>
              <p className="mt-2 leading-7 text-[#6F6A82]">
                N&apos;hésitez pas à me contacter pour discuter d&apos;un projet, d&apos;une collaboration ou d&apos;une opportunité.
              </p>

              <div className="mt-6 space-y-4">
                <a href={`mailto:${profile.email}`} className="group flex items-center gap-4 rounded-2xl border border-[#E8E1F0] bg-[#F6F4FA] p-4 transition-all hover:border-[#D0C2EC] hover:bg-[#F7F3FF]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#8B6BD6] shadow-sm">
                    <Mail size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#6F6A82]">E-mail</span>
                    <span className="block truncate text-sm font-medium text-[#262235] group-hover:text-[#3E639F]">{profile.email}</span>
                  </span>
                </a>

                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-[#E8E1F0] bg-[#F6F4FA] p-4 transition-all hover:border-[#D0C2EC] hover:bg-[#F7F3FF]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#3E639F] shadow-sm">
                    <LinkedInIcon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#6F6A82]">LinkedIn</span>
                    <span className="block truncate text-sm font-medium text-[#262235] group-hover:text-[#3E639F]">chaima-ghouili-98b54527a</span>
                  </span>
                </a>

                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-[#E8E1F0] bg-[#F6F4FA] p-4 transition-all hover:border-[#D0C2EC] hover:bg-[#F7F3FF]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#3E639F] shadow-sm">
                    <GitHubIcon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#6F6A82]">GitHub</span>
                    <span className="block truncate text-sm font-medium text-[#262235] group-hover:text-[#3E639F]">github.com/chaimaGhouili</span>
                  </span>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-[#E8E1F0] bg-[#F6F4FA] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#8B6BD6] shadow-sm">
                    <MapPin size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#6F6A82]">Localisation</span>
                    <span className="block text-sm font-medium text-[#262235]">Ben Arous, Boumhal, Tunisie</span>
                  </span>
                </div>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D2C5E8] bg-white px-6 py-3.5 text-sm font-semibold text-[#3E639F] transition-all hover:border-[#8B6BD6] hover:bg-[#F6F2FC]"
              >
                <Mail size={18} />
                M&apos;envoyer un e-mail
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={onSubmit} className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(66,103,168,0.05)] sm:p-8" noValidate>
              <h3 className="text-xl font-semibold text-[#262235]">Envoyer un message</h3>
              <p className="mt-2 text-sm leading-7 text-[#6F6A82]">
                Le formulaire ouvre votre application e-mail avec le message prérempli, pour un envoi simple et direct.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#262235]">Nom complet <span className="text-[#8B6BD6]">*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="w-full rounded-xl border border-[#DDD3EE] bg-[#FCFAFF] px-4 py-3 text-[#262235] placeholder:text-[#A8A3B8] outline-none transition-all focus:border-[#8B6BD6] focus:bg-white focus:ring-4 focus:ring-[#8B6BD6]/10"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#262235]">Adresse e-mail <span className="text-[#8B6BD6]">*</span></label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="w-full rounded-xl border border-[#DDD3EE] bg-[#FCFAFF] px-4 py-3 text-[#262235] placeholder:text-[#A8A3B8] outline-none transition-all focus:border-[#8B6BD6] focus:bg-white focus:ring-4 focus:ring-[#8B6BD6]/10"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-[#262235]">Sujet</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="L'objet de votre message"
                  className="w-full rounded-xl border border-[#DDD3EE] bg-[#FCFAFF] px-4 py-3 text-[#262235] placeholder:text-[#A8A3B8] outline-none transition-all focus:border-[#8B6BD6] focus:bg-white focus:ring-4 focus:ring-[#8B6BD6]/10"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#262235]">Message <span className="text-[#8B6BD6]">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Bonjour Chaima, je souhaite vous contacter au sujet de..."
                  className="w-full resize-y rounded-xl border border-[#DDD3EE] bg-[#FCFAFF] px-4 py-3 text-[#262235] placeholder:text-[#A8A3B8] outline-none transition-all focus:border-[#8B6BD6] focus:bg-white focus:ring-4 focus:ring-[#8B6BD6]/10"
                />
              </div>

              {status.type !== "idle" && (
                <div
                  className={`mt-5 flex items-start gap-3 rounded-xl px-4 py-3 text-sm leading-6 ${
                    status.type === "success"
                      ? "border border-[#CFE8D8] bg-[#F3FBF6] text-[#2F6B4F]"
                      : "border border-[#F0D6D6] bg-[#FFF8F8] text-[#A14A4A]"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {status.type === "success" ? <CheckCircle2 size={18} className="mt-0.5 shrink-0" /> : <AlertCircle size={18} className="mt-0.5 shrink-0" />}
                  <p>{status.message}</p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8B6BD6] px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_24px_rgba(150,115,230,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#7558C9] hover:shadow-[0_14px_30px_rgba(150,115,230,0.34)]"
                >
                  <Send size={18} />
                  Envoyer le message
                </button>
                <p className="text-sm text-[#6F6A82]">* Champs obligatoires</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
