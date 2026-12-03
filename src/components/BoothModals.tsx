"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { BookOpen, GraduationCap, Link2, QrCode, Users, X } from "lucide-react";
import {
  GROUP_MEMBERS,
  Lang,
  REFERENCES_LIST,
  UI_COPY,
} from "@/data/quizData";
import SongketBorder from "./SongketBorder";

interface QRModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

export function BoothQRModal({ open, onClose, lang }: QRModalProps) {
  const [url, setUrl] = useState("https://kompas-gen-z.vercel.app");

  useEffect(() => {
    if (typeof window !== "undefined" && open) {
      setUrl(window.location.href);
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030A16]/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#E5B654]/35 bg-[#091B35]/95 shadow-2xl shadow-black/60"
          >
            <SongketBorder />
            <div className="p-6 text-center">
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-6 rounded-full border border-white/15 bg-white/5 p-2 text-[#F7F3E9]/70 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E5B654]/40 bg-[#E5B654]/15 text-[#F5D383]">
                <QrCode className="h-5 w-5" />
              </div>

              <h3 className="font-display text-xl font-semibold text-[#F7F3E9]">
                {UI_COPY.qrTitle[lang]}
              </h3>
              <p className="mt-1.5 text-sm text-[#C8D7E8]">
                {UI_COPY.qrDesc[lang]}
              </p>

              <div className="mx-auto my-5 inline-flex rounded-2xl border-4 border-[#E5B654]/70 bg-[#FFFDF7] p-4 shadow-xl">
                <QRCodeSVG
                  value={url || "https://kompas-gen-z.vercel.app"}
                  size={200}
                  bgColor="#FFFDF7"
                  fgColor="#071830"
                  level="M"
                />
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-left">
                <Link2 className="h-4 w-4 shrink-0 text-[#38D3B8]" />
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  aria-label="Quiz URL"
                  className="w-full bg-transparent font-mono text-xs text-[#E7EFF8] outline-none"
                />
              </div>
              <p className="mt-2 text-[11px] text-[#95B0CD]">
                {lang === "bm"
                  ? "Tip booth: Pautan automatik mengikut URL Vercel semasa (boleh sunting jika perlu)."
                  : "Booth tip: Automatically matches your live Vercel URL (editable if needed)."}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CreditsModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

export function CreditsModal({ open, onClose, lang }: CreditsModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030A16]/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[86vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#E5B654]/35 bg-[#091B35]/96 shadow-2xl shadow-black/70"
          >
            <SongketBorder />
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#E8B954]" />
                <h3 className="font-display text-lg font-semibold text-[#F7F3E9]">
                  {UI_COPY.creditsTitle[lang]}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="rounded-full border border-white/15 bg-white/5 p-2 text-[#F7F3E9]/70 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto px-6 py-5 text-sm">
              {/* Expert attribution */}
              <div className="rounded-2xl border border-[#E5B654]/30 bg-[#E5B654]/10 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2C96B]">
                  FPQS · Universiti Sains Islam Malaysia (USIM)
                </p>
                <p className="mt-1 font-semibold text-[#FFFDF7]">
                  {UI_COPY.creditsExperts[lang]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D7E2EE]">
                  {lang === "bm"
                    ? "Tajuk: Pengaruh Pempengaruh Media Sosial dalam Membentuk Wacana Liberalisme: Konflik antara Nilai Moden dan Nilai Tradisional dalam Kalangan Generasi Z di Malaysia."
                    : "Topic: The Influence of Social Media Influencers in Shaping Liberalism Discourse: Conflict Between Modern and Traditional Values Among Generation Z in Malaysia."}
                </p>
              </div>

              {/* Ahli Kumpulan 6 */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38D3B8]">
                  <Users className="h-4 w-4" />
                  <span>
                    {lang === "bm" ? "Ahli Kumpulan 6 (9 Ahli)" : "Group 6 Members (9)"}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {GROUP_MEMBERS.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
                    >
                      <span className="text-xs font-medium text-[#F7F3E9]">
                        {m.name}
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[11px] text-[#E8B954]">
                        {m.id}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* References */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E8B954]">
                  <BookOpen className="h-4 w-4" />
                  <span>
                    {lang === "bm" ? "Rujukan Utama Kuiz" : "Core Quiz References"}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {REFERENCES_LIST.map((ref, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                    >
                      <p className="text-xs font-semibold text-[#F7F3E9]">
                        {ref.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#B2C6DC]">
                        {ref.note[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
