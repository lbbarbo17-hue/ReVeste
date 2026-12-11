import React from 'react';
import revesteLogo from '../../assets/reveste-logo.png';

interface BrandLogoProps {
  subtitle?: string;
}

/**
 * Marca padronizada do ReVeste com o monograma RV/cabide e tipografia institucional.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  subtitle = 'Moda Circular Curada',
}) => {
  return (
    <div className="flex items-center gap-3">
      <img
        src={revesteLogo}
        alt="Logo ReVeste"
        className="h-10 sm:h-11 w-auto object-contain select-none transition-transform duration-200 group-hover:scale-105"
      />
      <div className="leading-none">
        <span className="font-serif text-xl sm:text-[1.35rem] font-bold tracking-tight text-[#FAF6F0] block leading-none group-hover:text-[#F8C3CD] transition-colors">
          ReVeste
        </span>
        {subtitle && (
          <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#F8C3CD] mt-1 font-semibold leading-none">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
