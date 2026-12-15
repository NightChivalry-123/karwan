import React from 'react';
import { Calendar, Clock, Coins, Heart, MapPin, Sparkles } from 'lucide-react';
import { Language } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { SilverCoinIcon, ToranDivider } from './IndianOrnament';

export const EventInfoSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang].eventInfo;

  return (
    <section id="event-info" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="gold-metallic-border relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3A0714] via-[#22040B] to-[#130206] p-6 sm:p-9">
        <div className="text-center">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#F9E076]">
            {t.title}
          </div>
          <h2 className="gold-text-gradient mt-1 font-display text-2xl font-black sm:text-4xl">
            {t.orgTitle}
          </h2>
          <p className="mt-1 text-xs font-medium text-[#EBD7B2] sm:text-sm">
            {t.affiliated}
          </p>
          <div className="my-4 mx-auto max-w-sm">
            <ToranDivider />
          </div>
          <div className="font-display text-2xl font-extrabold text-[#FFE694] sm:text-3xl">
            {t.eventName}
          </div>
          <p className="mt-1 text-sm font-semibold text-[#F6DFB7]">{t.cause}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Calendar, label: t.dateLabel, value: t.dateVal },
            { icon: MapPin, label: t.venueLabel, value: t.venueVal },
            { icon: Clock, label: t.timeLabel, value: t.timeVal },
            { icon: Coins, label: t.contributionLabel, value: t.contributionVal },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#D4AF37]/30 bg-black/30 p-4 text-center"
            >
              <item.icon className="mx-auto mb-1.5 h-5 w-5 text-[#F9E076]" />
              <div className="text-xs font-semibold uppercase tracking-wider text-[#D9BE8E]">
                {item.label}
              </div>
              <div className="mt-1 text-sm font-bold text-white sm:text-base">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Special Attraction Box + Karwaan 2.0 Heritage Portrait */}
        <div className="mt-6 grid grid-cols-1 items-center gap-4 rounded-2xl border border-[#E6EEF8]/40 bg-gradient-to-r from-[#2D121D] via-[#3A1423] to-[#2D121D] p-5 md:grid-cols-12">
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left md:col-span-9">
            <SilverCoinIcon size={44} className="shrink-0" />
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFE89C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.specialAttractionTitle}</span>
              </div>
              <div className="mt-1 text-base font-extrabold text-white sm:text-lg">
                {t.specialAttractionBody}
              </div>
              <p className="mt-1 text-xs text-[#C6D2E2]">
                {t.specialAttractionDisclaimer}
              </p>
            </div>
          </div>

          <div className="flex justify-center md:col-span-3 md:justify-end">
            <div className="relative h-32 w-28 overflow-hidden rounded-t-[2.5rem] rounded-b-xl border-2 border-[#D4AF37]/75 shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
              <img
                src="/images/karwaan-mascot.jpg"
                alt="Karwaan 2.0 Rajasthani mascot with camel and silver coin bag"
                className="h-full w-full scale-[1.06] object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20040B]/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FooterSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="mt-8 border-t border-[#D4AF37]/30 bg-[#100105] px-4 py-10 text-center">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8BE8B]">
          {t.organizedBy}
        </p>
        <p className="mt-1 font-display text-lg font-extrabold text-[#FFEAB6] sm:text-2xl">
          {t.orgName}
        </p>

        <div className="my-5 mx-auto max-w-xs">
          <ToranDivider />
        </div>

        <p className="flex items-center justify-center gap-1.5 text-sm font-medium text-[#EAD6B3]">
          <span>{t.madeWith}</span>
          <Heart className="h-4 w-4 fill-rose-500 text-rose-500 inline" />
        </p>
        <div className="gold-text-gradient mt-1 font-display text-2xl font-black tracking-[0.22em] drop-shadow-[0_2px_18px_rgba(249,224,118,0.35)] sm:text-4xl">
          {t.teamName}
        </div>

        <p className="mt-4 text-xs text-[#9C8258]">{t.rightsNote}</p>
      </div>
    </footer>
  );
};
