import React from 'react';

interface PageHeroProps {
  titleTop: string;
  titleBottom: string;
  imageUrl: string;
  imageAlt: string;
  eyebrow?: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  titleTop,
  titleBottom,
  imageUrl,
  imageAlt,
  eyebrow,
  subtitle,
  rightSlot
}) => {
  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-10 hw-page-enter">
      <div className="relative w-full h-[290px] sm:h-[370px] lg:h-[430px] rounded-[28px] overflow-hidden bg-[#E8F4EE] dark:bg-[#0E2A1E] hw-img-zoom">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061F15]/50 via-[#061F15]/10 to-transparent" />

        {eyebrow && (
          <div className="absolute top-5 left-5 sm:top-6 sm:left-6 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#0A1F16]/90 backdrop-blur-sm text-[11px] font-semibold tracking-wider uppercase text-[#0E6E46] dark:text-[#6EE7B7]">
            {eyebrow}
          </div>
        )}

        <div className="absolute bottom-0 left-0 bg-white dark:bg-[#06140E] rounded-tr-[28px] pt-5 pr-8 sm:pr-12 pb-2 pl-2 transition-colors duration-300 max-w-[85%] sm:max-w-[55%]">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.05] text-[#091E15] dark:text-[#ECFDF5]">
            <span className="block">{titleTop}</span>
            <span className="block text-[#008C4A] dark:text-[#34D399]">{titleBottom}</span>
          </h1>
        </div>
      </div>

      {(subtitle || rightSlot) && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 text-xs sm:text-sm font-medium text-[#6B8579] dark:text-[#8FA89C] leading-relaxed">
            {eyebrow || 'HavenlyWork Platform'}
          </div>
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            {subtitle && (
              <p className="text-base sm:text-lg lg:text-[20px] text-[#091E15] dark:text-[#E8F4EE] leading-[1.5] font-normal max-w-2xl">
                {subtitle}
              </p>
            )}
            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        </div>
      )}
    </section>
  );
};
