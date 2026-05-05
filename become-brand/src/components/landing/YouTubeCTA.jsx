export default function YouTubeCTA() {
  return (
    <div className="bg-white px-6 md:px-12 py-6 border-t border-border">
      <div className="max-w-[1200px] mx-auto">
        <a
          href="https://www.youtube.com/playlist?list=PL5nNTFYc1lNOaJau9h8K0udG874V4RB7p"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#ff0000]/10 hover:bg-[#ff0000]/20 border border-[#ff0000]/20 hover:border-[#ff0000]/40 text-foreground font-bold px-5 py-3 rounded-lg transition-all no-underline group text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#ff0000"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          <span>תוצאות של לקוחות ←</span>
        </a>
      </div>
    </div>
  );
}