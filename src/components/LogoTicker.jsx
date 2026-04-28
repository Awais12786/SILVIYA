import React from 'react';

const logos = [
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 50'%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-weight='bold' font-size='28' fill='%23111'%3ENCG%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 250 50'%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-weight='bold' font-size='28' fill='%23111'%3EStudiomade%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 350 50'%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-weight='bold' font-size='28' fill='%23111'%3EManaged Language%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 250 50'%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-weight='bold' font-size='28' fill='%23111'%3EÅbo Akademi%3C/text%3E%3C/svg%3E"
];

export default function LogoTicker() {
  return (
    <section className="py-6 md:py-8 bg-[#FDF9F1] overflow-hidden relative w-full">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .mobile-marquee {
            display: flex;
            width: max-content;
            animation: marquee 25s linear infinite;
          }
          @media (min-width: 768px) {
            .mobile-marquee {
              animation: none !important;
              transform: none !important;
              display: none !important; 
            }
          }
          .smoke-edges {
            -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
            mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          }
        `}
      </style>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-0">
        <div className="flex overflow-hidden relative w-full smoke-edges py-2 md:justify-center">

          {/* === MOBILE VIEW === */}
          <div className="flex items-center md:hidden mobile-marquee">
            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {logos.map((logo, index) => (
                <img
                  key={'mobile-original-' + index}
                  src={logo}
                  alt={`Brand Logo Mobile ${index + 1}`}
                  style={{ filter: 'brightness(0) opacity(40%)' }}
                  // Changed to w-auto and fixed height
                  className="w-auto h-7 object-contain transition-all duration-300 flex-shrink-0"
                />
              ))}
            </div>

            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {logos.map((logo, index) => (
                <img
                  key={'mobile-dup-' + index}
                  src={logo}
                  alt={`Brand Logo Mobile Dup ${index + 1}`}
                  style={{ filter: 'brightness(0) opacity(40%)' }}
                  // Changed to w-auto and fixed height
                  className="w-auto h-7 object-contain transition-all duration-300 flex-shrink-0"
                />
              ))}
            </div>
          </div>

          {/* === DESKTOP VIEW === */}
          <div className="hidden md:flex flex-nowrap items-center md:justify-center md:gap-x-14 px-8 w-max">
            {logos.map((logo, index) => (
              <img
                key={'desktop-' + index}
                src={logo}
                alt={`Brand Logo Desktop ${index + 1}`}
                style={{ filter: 'brightness(0) opacity(40%)' }}
                // Changed to w-auto and fixed height
                className="w-auto h-9 object-contain transition-all duration-300 hover:[filter:none] hover:opacity-100"
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}