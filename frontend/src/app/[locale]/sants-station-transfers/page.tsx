'use client';

import React from 'react';
import { Train, Clock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from '../../../navigation';
import QuickBookingWidget from '../../../components/QuickBookingWidget';
import InfoSections from '../../../components/InfoSections';

export default function SantsStationTransfersPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <div className="pt-28 pb-16 bg-navy-950 min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
            Estació de Barcelona-Sants
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white">
            Barcelona Sants Station Transfers
          </h1>
          <p className="text-sm sm:text-base text-ice-300">
            Hassle-free private transfers to and from Barcelona Sants for AVE, TGV, and Ouigo high-speed trains. Sedan €32 | Van €45 fixed rates with 15 minutes free waiting time.
          </p>
        </div>

        <QuickBookingWidget locale={locale} />

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-6 sm:pt-8">
          <div className="navy-card rounded-2xl p-6 space-y-3 border-gold-500/30">
            <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
              Sedan Transfers (1 - 4 Passengers)
            </h2>
            <div className="text-3xl font-serif font-bold text-white">
              €32.00 <span className="text-xs font-sans text-ice-300 font-normal">Base Fare</span>
            </div>
            <p className="text-xs sm:text-sm text-ice-300">
              Economy, Standard (+€5), Premium (+€10), and Electric (+€12) cars. Chauffeur meets you at the central main concourse exit.
            </p>
          </div>

          <div className="navy-card rounded-2xl p-6 space-y-3 border-gold-500/30">
            <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
              Van Transfers (5 - 8 Passengers)
            </h2>
            <div className="text-3xl font-serif font-bold text-white">
              €45.00 <span className="text-xs font-sans text-ice-300 font-normal">Fixed Fare</span>
            </div>
            <p className="text-xs sm:text-sm text-ice-300">
              Fixed fare for family groups and heavy train luggage. Direct, smooth connection to your hotel or airport terminal.
            </p>
          </div>
        </div>

        {/* English only until the page text is translated */}
        {locale === 'en' && (
          <InfoSections
            cardsTitle='Popular Routes from Sants Station'
            cards={[
              {
                title: 'Sants Station to Barcelona Airport',
                body: (
                  <>
                    Go from your train to Terminal 1 or Terminal 2 in one ride. Check which terminal your airline uses before you book, because the two are in separate buildings. See all <Link href="/airport-transfers" className="text-gold-400 hover:text-gold-300 underline">Barcelona airport transfers</Link>.
                  </>
                ),
              },
              {
                title: 'Sants Station to Cruise Port',
                body: (
                  <>
                    Arriving by train to join a cruise? Book a direct ride to your terminal, with no metro stairs or bus changes. See our <Link href="/cruise-port-transfers" className="text-gold-400 hover:text-gold-300 underline">Barcelona cruise port transfers</Link> for help finding your terminal.
                  </>
                ),
              },
              {
                title: 'Sants Station to Your Hotel',
                body: (
                  <>
                    Sants is in the west of the city, a short drive from Eixample and Plaça d’Espanya. Enter your hotel name when you book, and your driver takes you there directly.
                  </>
                ),
              },
            ]}
            questionsTitle='Plan Your Sants Station Transfer'
            questions={[
              {
                title: 'Which trains use Barcelona Sants?',
                body: (
                  <>
                    Sants is the city’s main railway station. High-speed trains from Madrid arrive here, run by AVE, Avlo, Ouigo and iryo. So do trains from Paris and other cities in France.
                  </>
                ),
              },
              {
                title: 'What pickup time should I choose?',
                body: (
                  <>
                    Use your train’s scheduled arrival time and allow a few minutes to walk from the platform with your bags. Add your train number so your driver knows which arrival to look for.
                  </>
                ),
              },
              {
                title: 'How early should I arrive for my train?',
                body: (
                  <>
                    Before you board a high-speed train, your luggage goes through an X-ray check and your ticket is checked. Allow time for this, plus some extra for traffic on the way to the station.
                  </>
                ),
              },
              {
                title: 'What do I need to book?',
                body: (
                  <>
                    Have your train number, travel date, drop-off address, and number of passengers and bags ready. You see your price before you confirm the booking.
                  </>
                ),
              },
            ]}
          />
        )}
      </div>
    </div>
  );
}
