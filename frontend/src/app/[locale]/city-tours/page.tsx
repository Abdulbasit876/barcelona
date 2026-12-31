'use client';

import React from 'react';
import { Compass, Clock, MapPin, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { Link } from '../../../navigation';
import QuickBookingWidget from '../../../components/QuickBookingWidget';
import InfoSections from '../../../components/InfoSections';

export default function CityToursPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <div className="pt-28 pb-16 bg-navy-950 min-h-screen space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
            Private Sightseeing & Day Trips
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white">
            Barcelona Private City Tours
          </h1>
          <p className="text-sm sm:text-base text-ice-300">
            Discover the architectural masterworks of Antoni Gaudí and Mediterranean vistas at your own pace with a dedicated English-speaking chauffeur at €65 per hour. Your chauffeur stays with you for the whole tour.
          </p>
        </div>

        {/* Tour Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div className="navy-card rounded-2xl p-6 space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
              Half-Day Tour (4 Hours)
            </h2>
            <div className="text-2xl font-serif font-bold text-white">€260.00 EUR</div>
            <p className="text-xs sm:text-sm text-ice-300">
              Covers Sagrada Família, Passeig de Gràcia (Casa Batlló, La Pedrera), and Park Güell with door-to-door VIP pickup.
            </p>
            <Link
              href="/book?type=CITY_TOUR&hours=4"
              className="gold-button w-full py-2.5 rounded-xl text-xs font-bold text-center block mt-3"
            >
              Book 4-Hour Tour
            </Link>
          </div>

          <div className="navy-card rounded-2xl p-6 space-y-3 border-gold-400/50">
            <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
              Full-Day Tour (8 Hours)
            </h2>
            <div className="text-2xl font-serif font-bold text-white">€520.00 EUR</div>
            <p className="text-xs sm:text-sm text-ice-300">
              Comprehensive exploration: Gaudí masterpieces, Montjuïc Castle, Gothic Quarter, Barceloneta promenade, and Tibidabo viewpoint.
            </p>
            <Link
              href="/book?type=CITY_TOUR&hours=8"
              className="gold-button w-full py-2.5 rounded-xl text-xs font-bold text-center block mt-3"
            >
              Book 8-Hour Tour
            </Link>
          </div>

          <div className="navy-card rounded-2xl p-6 space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-bold text-gold-400">
              Montserrat & Wine Country
            </h2>
            <div className="text-2xl font-serif font-bold text-white">Custom Quote</div>
            <p className="text-xs sm:text-sm text-ice-300">
              Excursions outside the metropolitan perimeter (Montserrat Abbey, Penedès wine cellars, Girona, or Costa Brava).
            </p>
            <Link
              href="/custom-quote"
              className="px-4 py-2.5 rounded-xl bg-navy-900 border border-gold-500/40 text-gold-300 hover:text-white text-xs font-bold text-center block mt-3"
            >
              Request Custom Quote
            </Link>
          </div>
        </div>

        <QuickBookingWidget locale={locale} />

        {/* English only until the page text is translated */}
        {locale === 'en' && (
          <InfoSections
            cardsTitle='Ideas for Your Private Barcelona Tour'
            cards={[
              {
                title: 'Gaudí’s Barcelona',
                body: (
                  <>
                    See the Sagrada Família, then Casa Batlló and La Pedrera on Passeig de Gràcia, and finish at Park Güell. These sights are spread across the city, so a car saves you time between them.
                  </>
                ),
              },
              {
                title: 'Old Town, Montjuïc and the Sea',
                body: (
                  <>
                    Walk through the Gothic Quarter, then drive up to Montjuïc for views over the city and the port. End the day by the beach in Barceloneta.
                  </>
                ),
              },
              {
                title: 'Day Trips from Barcelona',
                body: (
                  <>
                    Visit the mountain monastery of Montserrat, the Penedès wine country, the old town of Girona or the Costa Brava. Send us your plan through the <Link href="/custom-quote" className="text-gold-400 hover:text-gold-300 underline">custom quote form</Link>.
                  </>
                ),
              },
            ]}
            questionsTitle='Plan Your Barcelona Tour'
            questions={[
              {
                title: 'Should I book a half day or a full day?',
                body: (
                  <>
                    Four hours suits a first look at the main Gaudí sights. Eight hours gives you time to go inside one or two of them and still see Montjuïc and the Gothic Quarter.
                  </>
                ),
              },
              {
                title: 'Do I need tickets in advance?',
                body: (
                  <>
                    Yes, for the most popular sights. The Sagrada Família, Park Güell and Casa Batlló use timed tickets that can sell out. Buy yours before you travel, then plan the route around the entry times.
                  </>
                ),
              },
              {
                title: 'Which places should I put on my list?',
                body: (
                  <>
                    Start with two or three places you most want to see, and leave time to enjoy each one. Our guide to <Link href="/famous-places" className="text-gold-400 hover:text-gold-300 underline">famous places in Barcelona</Link> shows how long to allow.
                  </>
                ),
              },
              {
                title: 'What is the best time of day to start?',
                body: (
                  <>
                    Mornings are usually cooler and quieter at the main sights, above all in summer. Late afternoon is a good time for the viewpoints on Montjuïc.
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
