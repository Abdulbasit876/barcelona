'use client';

import React from 'react';
import { Anchor, Clock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from '../../../navigation';
import QuickBookingWidget from '../../../components/QuickBookingWidget';
import InfoSections from '../../../components/InfoSections';

export default function CruisePortTransfersPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <div className="pt-28 pb-16 bg-navy-950 min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
            Port de Barcelona · Moll Adossat
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white">
            Barcelona Cruise Port to Airport & City Transfers
          </h1>
          <p className="text-sm sm:text-base text-ice-300">
            Direct, comfortable transfers between Barcelona Cruise Terminals and the City Centre or Airport with fixed rates: Sedan €42 | Van €70 and 30 minutes complimentary waiting.
          </p>
        </div>

        <QuickBookingWidget locale={locale} />

        {/* Pricing Notice Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-6 sm:pt-8">
          <div className="navy-card rounded-2xl p-6 space-y-3 border-gold-500/30">
            <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
              Sedan Transfers (1 - 4 Passengers)
            </h2>
            <div className="text-3xl font-serif font-bold text-white">
              €42.00 <span className="text-xs font-sans text-ice-300 font-normal">Base Fare</span>
            </div>
            <p className="text-xs sm:text-sm text-ice-300">
              Economy, Standard (+€5), Premium (+€10), and Electric (+€12) cars. Door-to-pier luggage assistance and 30 minutes free waiting time included.
            </p>
          </div>

          <div className="navy-card rounded-2xl p-6 space-y-3 border-gold-500/30">
            <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
              High-Capacity Vans (5 - 8 Passengers)
            </h2>
            <div className="text-3xl font-serif font-bold text-white">
              €70.00 <span className="text-xs font-sans text-ice-300 font-normal">Guaranteed Fixed Fare</span>
            </div>
            <p className="text-xs sm:text-sm text-ice-300">
              Spacious VW Caravelle or Mercedes V-Class accommodating heavy cruise luggage, golf bags, and families without surcharge stacking.
            </p>
          </div>
        </div>

        {/* Terminals Info */}
        <div className="navy-card rounded-2xl p-5 sm:p-8 space-y-4">
          <h2 className="text-xl font-serif font-bold text-white">
            Cruise Piers & Ships Serviced
          </h2>
          <p className="text-xs sm:text-sm text-ice-300 leading-relaxed">
            We provide official authorization and direct port passes to access all secured pier zones at Moll Adossat: Terminal A, Terminal B, Terminal C, Terminal D (Palacruceros), Terminal E (Helix Cruise Center), and the World Trade Center (North and South Piers). Your driver meets you right at the passenger gangway exit.
          </p>
        </div>

        {/* English only until the page text is translated */}
        {locale === 'en' && (
          <InfoSections
            cardsTitle='Popular Cruise Port Routes'
            cards={[
              {
                title: 'Barcelona Cruise Port to Airport',
                body: (
                  <>
                    Go straight from your ship to Terminal 1 or Terminal 2. Check which terminal your airline uses, because they are in separate buildings. Choose a pickup time that leaves room for traffic and airport check-in.
                  </>
                ),
              },
              {
                title: 'Barcelona Airport to Cruise Port',
                body: (
                  <>
                    Travel from arrivals to your cruise terminal in one ride, without taking your luggage through the city centre. Add your flight number and your ship when you book. See all <Link href="/airport-transfers" className="text-gold-400 hover:text-gold-300 underline">Barcelona airport transfers</Link>.
                  </>
                ),
              },
              {
                title: 'Cruise Port to City Centre and Hotels',
                body: (
                  <>
                    The main cruise pier is about 3 km by road from the bottom of La Rambla, which is a long walk with suitcases. Book a door-to-door ride to your hotel, apartment or any address in the city center.
                  </>
                ),
              },
            ]}
            questionsTitle='Plan Your Barcelona Cruise Transfer'
            questions={[
              {
                title: 'Which cruise terminal does my ship use?',
                body: (
                  <>
                    Most large ships dock at the Moll Adossat pier, where the terminals are lettered A to E and H. The terminal can change from one visit to the next, so check the letter in your cruise documents shortly before you travel.
                  </>
                ),
              },
              {
                title: 'What pickup time should I choose after a cruise?',
                body: (
                  <>
                    Ask your cruise line for your disembarkation time. Book your pickup for after that time, not for when the ship docks, because you still need to leave the ship and collect your bags.
                  </>
                ),
              },
              {
                title: 'What do I need to book?',
                body: (
                  <>
                    Have your ship name, terminal, travel date, and number of passengers and bags ready. If you are going to the airport, check your flight time and terminal as well.
                  </>
                ),
              },
              {
                title: 'Can I see Barcelona before my flight?',
                body: (
                  <>
                    If you have several hours between your ship and your flight, a private tour is an easy way to use them. See the routes on our <Link href="/city-tours" className="text-gold-400 hover:text-gold-300 underline">Barcelona city tours</Link> page.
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
