'use client';

import React from 'react';
import { MapPin, Clock, ShieldCheck, Car } from 'lucide-react';
import { Link } from '../../../navigation';
import QuickBookingWidget from '../../../components/QuickBookingWidget';
import InfoSections from '../../../components/InfoSections';

export default function CityTransfersPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <div className="pt-28 pb-16 bg-navy-950 min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
            Metropolitan Private Chauffeur
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white">
            Barcelona City Transfers
          </h1>
          <p className="text-sm sm:text-base text-ice-300">
            Comfortable door-to-door rides across Barcelona, Eixample, Gràcia, Diagonal Mar, and surrounding municipalities with licensed professional chauffeurs.
          </p>
        </div>

        <QuickBookingWidget locale={locale} />

        {/* English only until the page text is translated */}
        {locale === 'en' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-6 sm:pt-8">
            <div className="navy-card rounded-2xl p-6 space-y-3 border-gold-500/30">
              <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
                Short City Rides (Up to 2.5 km)
              </h2>
              <div className="text-3xl font-serif font-bold text-white">
                €25.00 <span className="text-xs font-sans text-ice-300 font-normal">Fixed Fare</span>
              </div>
              <p className="text-xs sm:text-sm text-ice-300">
                Price for an Economy car, with 15 minutes free waiting time. Other vehicle classes cost extra. See <Link href="/fleet" className="text-gold-400 hover:text-gold-300 underline">our fleet</Link>.
              </p>
            </div>

            <div className="navy-card rounded-2xl p-6 space-y-3 border-gold-500/30">
              <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
                Longer City Rides (Over 2.5 km)
              </h2>
              <div className="text-3xl font-serif font-bold text-white">
                €32.50 <span className="text-xs font-sans text-ice-300 font-normal">Example for 5 km</span>
              </div>
              <p className="text-xs sm:text-sm text-ice-300">
                After the first 2.5 km, the fare rises with distance. For example, a 10 km ride costs €47.50 in an Economy car.
              </p>
            </div>
          </div>
        )}

        {/* English only until the page text is translated */}
        {locale === 'en' && (
          <InfoSections
            cardsTitle='Where You Can Go'
            cards={[
              {
                title: 'Hotels and Apartments',
                body: (
                  <>
                    Move between hotels or reach a holiday apartment with all your luggage in one car. Enter both addresses when you book, and your driver takes you from door to door.
                  </>
                ),
              },
              {
                title: 'Dinners, Events and Meetings',
                body: (
                  <>
                    Arrive at a restaurant, concert, trade fair or meeting without looking for parking. For a group or an event with several stops, ask for a <Link href="/custom-quote" className="text-gold-400 hover:text-gold-300 underline">custom transfer quote</Link>.
                  </>
                ),
              },
              {
                title: 'Station, Airport and Cruise Port',
                body: (
                  <>
                    Connect any address in the city with your next trip. See our pages for <Link href="/airport-transfers" className="text-gold-400 hover:text-gold-300 underline">Barcelona Airport</Link>, the <Link href="/cruise-port-transfers" className="text-gold-400 hover:text-gold-300 underline">cruise port</Link> and <Link href="/sants-station-transfers" className="text-gold-400 hover:text-gold-300 underline">Sants station</Link>.
                  </>
                ),
              },
            ]}
            questionsTitle='Plan Your Barcelona City Transfer'
            questions={[
              {
                title: 'When is a private transfer better than the metro?',
                body: (
                  <>
                    The metro is quick for short trips with a small bag. A private car is easier with suitcases, in formal clothes, late in the evening, or when several people travel together.
                  </>
                ),
              },
              {
                title: 'Can a car reach the old town?',
                body: (
                  <>
                    Cars can get close to most addresses, but some streets in the Gothic Quarter, El Born and Barceloneta are narrow or closed to traffic. Allow a few minutes to walk to or from the nearest open street.
                  </>
                ),
              },
              {
                title: 'How early should I book?',
                body: (
                  <>
                    Book as soon as you know your plans. Demand for cars is higher in summer and during large trade fairs, when many visitors travel at the same time.
                  </>
                ),
              },
              {
                title: 'Can I travel to a town outside Barcelona?',
                body: (
                  <>
                    For a longer trip, such as Montserrat, Girona or the Costa Brava, send your route and dates through our <Link href="/custom-quote" className="text-gold-400 hover:text-gold-300 underline">custom quote form</Link>.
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
