import React from "react";

const clients = [
{
  name: "Awidat & Co",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/2aee830bf_WhatsAppImage2026-04-07at1615457.jpg"
},
{
  name: "Bar-Home",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/83ba94fc4_WhatsAppImage2026-04-07at1615456.jpg"
},
{
  name: "Benda Kitchens",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/0d126599f_WhatsAppImage2026-04-07at1615455.jpg"
},
{
  name: "נצו מכני",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/d1a4b6282_WhatsAppImage2026-04-07at1615454.jpg"
},
{
  name: "Nitzan Aharon",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/c68fd17b7_WhatsAppImage2026-04-07at1615453.jpg"
},
{
  name: "Brand Academy",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/d15b7140f_WhatsAppImage2026-04-07at1615452.jpeg"
},
{
  name: "תכלס כיסאים",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/0808186fd_WhatsAppImage2026-04-07at1615451.jpg"
},
{
  name: "פורצאי דרך",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/42917d5af_WhatsAppImage2026-04-07at161545.jpeg"
},
{
  name: "קרא זה",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/039e8872f_WhatsAppImage2026-04-07at1615442.jpeg"
},
{
  name: "D&M",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/1aa1893b9_WhatsAppImage2026-04-07at1615441.jpeg"
},
{
  name: "יהלום שיניים",
  logo: "https://media.base44.com/images/public/69d2d4009d1b41dcc209600e/e630d579e_WhatsAppImage2026-04-07at161544.jpg"
}];


export default function ClientsMarquee() {
  return (
    <section className="bg-gradient-to-b py-4 md:py-24 from-white via-white to-secondary/30 border-b border-border overflow-hidden">
      <div className="max-w-full px-4">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground">עוד לקוחות

          </p>
        </div>
        
        <div className="relative overflow-hidden">
          {/* Gradient masks - desktop only */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none" />
          <div className="hidden md:block absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-secondary/30 via-white to-white z-10 pointer-events-none" />
          
          <div className="flex overflow-x-auto gap-8 md:gap-12 md:gap-16 md:whitespace-nowrap md:animate-ticker">
            {clients.map((client, i) =>
            <div
              key={i}
              className="flex items-center justify-center flex-shrink-0 h-24 md:h-28 px-2">
              
                <img
                src={client.logo}
                alt={client.name}
                className="max-h-20 md:max-h-24 max-w-xs object-contain opacity-100 hover:opacity-80 transition-opacity duration-300" />
              
              </div>
            )}
            {clients.map((client, i) =>
            <div
              key={`copy-${i}`}
              className="flex items-center justify-center flex-shrink-0 h-24 md:h-28 px-2">
              
                <img
                src={client.logo}
                alt={client.name}
                className="max-h-20 md:max-h-24 max-w-xs object-contain opacity-100 hover:opacity-80 transition-opacity duration-300" />
              
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker 15s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>);

}