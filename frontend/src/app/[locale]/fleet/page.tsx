'use client';

import React from 'react';
import Image from 'next/image';
import VehicleImageCarousel from '../../../components/VehicleImageCarousel';
import { useTranslations } from 'next-intl';
import { Users, Briefcase, Check, ShieldCheck, Calendar, ArrowRight } from 'lucide-react';
import { Link } from '../../../navigation';
import { SEED_VEHICLES } from '@barcelona/shared';

export default function FleetPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = useTranslations('fleet');
  const locKey = (locale as 'en' | 'es' | 'fr' | 'it') || 'en';

  return (
    <div className="pt-28 pb-16 bg-navy-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
            Certified Luxury Transportation
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white">
            {t('title')}
          </h1>
          <p className="text-sm sm:text-base text-ice-300">
            {t('subtitle')}
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {SEED_VEHICLES.map((vehicle) => {
            const desc = vehicle.description[locKey] || vehicle.description.en;

            return (
              <div
                key={vehicle.id}
                className="navy-card rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300"
              >
                <div>
                  <div className="relative overflow-hidden bg-navy-900">
                    <VehicleImageCarousel category={vehicle.category} alt={vehicle.name} heightClass="h-60" />
                    <div className="absolute top-3 left-3 bg-navy-950/80 backdrop-blur-md border border-gold-500/30 text-[10px] uppercase tracking-wider font-bold text-gold-400 px-3 py-1 rounded-full z-10 pointer-events-none">
                      {vehicle.category.replace('_', ' ')}
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-gold-300 transition-colors">
                      {vehicle.name}
                    </h2>
                    <p className="text-xs text-gold-400 font-semibold mb-3">
                      {vehicle.exampleModels.replace(/Â/g, '')}
                    </p>
                    {vehicle.category === 'LARGE_GROUP' && (
                      <div className="mb-4 p-3 rounded-xl bg-navy-950/90 border border-gold-500/30 text-xs">
                        <div className="text-[11px] font-bold text-gold-400 uppercase tracking-wider mb-2">
                          Multiple Vehicle Booking Examples:
                        </div>
                        <div className="space-y-1 text-ice-200">
                          <div className="flex justify-between items-center py-1 border-b border-navy-800">
                            <span className="font-semibold text-white">For 21 Passengers:</span>
                            <span className="font-bold text-gold-300">3 × Mercedes V-Class</span>
                          </div>
                          <div className="flex justify-between items-center py-1 border-b border-navy-800">
                            <span className="font-semibold text-white">For 16 Passengers:</span>
                            <span className="font-bold text-gold-300">2 × Ford Tourneo</span>
                          </div>
                          <div className="flex justify-between items-center py-1">
                            <span className="font-semibold text-white">For 12 Passengers:</span>
                            <span className="font-bold text-gold-300">2 × Vans or 1 × Minibus</span>
                          </div>
                        </div>
                      </div>
                    )}
                    <p className="text-xs sm:text-sm text-ice-300 leading-relaxed mb-6">
                      {desc}
                    </p>

                    {/* Capacity Info */}
                    <div className="grid grid-cols-2 gap-3 p-3 bg-navy-950 rounded-xl border border-navy-800 text-xs text-ice-200 mb-6">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-gold-400" />
                        <span>
                          {vehicle.category === 'LARGE_GROUP'
                            ? '9–50+ Passengers'
                            : `Up to ${vehicle.maxPassengers} Passengers`}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Briefcase className="w-4 h-4 text-gold-400" />
                        <span>
                          {vehicle.category === 'LARGE_GROUP'
                            ? 'Luggage by arrangement'
                            : `Up to ${vehicle.maxLuggage} Suitcases`}
                        </span>
                      </div>
                      <div className="col-span-2 flex justify-between items-center border-t border-navy-800 pt-3">
                        <span>Extra charge</span>
                        <span className="font-bold text-gold-300">
                          {vehicle.category === 'LARGE_GROUP'
                            ? 'Price on request'
                            : `€${vehicle.categorySurcharge % 1 ? vehicle.categorySurcharge.toFixed(2) : vehicle.categorySurcharge}`}
                        </span>
                      </div>
                    </div>

                    {/* Amenities List */}
                    <div className="space-y-2 border-t border-navy-800 pt-4 text-xs text-ice-300">
                      {vehicle.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={vehicle.category === 'LARGE_GROUP' ? '/custom-quote' : `/book?vehicle=${vehicle.category}`}
                    className="gold-button w-full py-3.5 rounded-xl text-xs font-bold text-center flex items-center justify-center space-x-2 shadow-gold"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t('select')}</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-ice-300 text-center max-w-3xl mx-auto leading-relaxed">
          Extra charges are added to the base transfer price. Van fares from the cruise port and Sants station are fixed totals with no vehicle extra. Passenger and luggage space depend on the exact vehicle.
        </p>
      </div>
    </div>
  );
}
