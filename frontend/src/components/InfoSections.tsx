import React from 'react';

export type InfoItem = { title: string; body: React.ReactNode };

/**
 * Two text blocks in the site's existing card styles: a three-card row and a
 * question panel. Used by the service pages.
 */
export default function InfoSections({
  cardsTitle,
  cards,
  questionsTitle,
  questions,
}: {
  cardsTitle: string;
  cards: InfoItem[];
  questionsTitle: string;
  questions: InfoItem[];
}) {
  return (
    <>
      <div className="space-y-5 pt-6 sm:pt-8">
        <h2 className="text-2xl font-serif font-bold text-white">{cardsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          {cards.map((card) => (
            <div key={card.title} className="navy-card rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-serif font-bold text-white">{card.title}</h3>
              <p className="text-xs sm:text-sm text-ice-300 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="navy-card rounded-2xl p-5 sm:p-8 space-y-6">
        <h2 className="text-2xl font-serif font-bold text-white">{questionsTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm text-ice-200">
          {questions.map((item) => (
            <div
              key={item.title}
              className="space-y-2 p-4 rounded-xl bg-navy-950/80 border border-navy-800"
            >
              <h3 className="font-bold text-gold-400 text-base">{item.title}</h3>
              <p className="text-ice-300">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
