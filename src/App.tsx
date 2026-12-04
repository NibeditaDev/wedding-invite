import { useState, useRef, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// 28 Falling Sparkles (Shown only after opening the invitation)
const SPARKLES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37 + 7) % 94}%`,
  top: `${(i * 29 + 5) % 85}%`,
  size: i % 3 === 0 ? "w-2 h-2" : i % 2 === 0 ? "w-1.5 h-1.5" : "w-1 h-1",
  duration: `${4.5 + (i % 4) * 1.3}s`,
  delay: `${(i * 0.45) % 5}s`,
}));

export default function App() {
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // =========================================================================
  // ✏️ EDIT YOUR WEDDING DETAILS RIGHT HERE
  // =========================================================================
  const DETAILS = {
    groomFirst: "Aarav",
    groomLast: "Sharma",
    brideFirst: "Ananya",
    brideLast: "Verma",
    initials: "A & A",
    blessingLine: "बड़ों के आशीर्वाद से",
    tagline: "TWO HEARTS • ONE JOURNEY",
    leftSideMotto: ["TOGETHER", "IN FAITH", "FOREVER", "IN LOVE"],
    rightSideQuote:
      "“Two souls with but a single thought, two hearts that beat as one.”",
    weddingDateISO: "2026-12-20T11:30:00",
    displayDate: "Sunday, 20 December 2026",
    displayTime: "11:30 AM – 12:30 PM",
    venueName: "The Palace Convention Center",
    mapsDestination: " https://share.google/Z0FxwqzbvAeoouaui",
    songPath: "/WhatsApp Audio .mp4",
    heroBgPath: "/hero-bg.jpg",
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(DETAILS.weddingDateISO).getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / 1000 / 60) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [DETAILS.weddingDateISO]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-dvh overflow-x-hidden font-sans text-[#fff5f7] selection:bg-rose-200 selection:text-[#4a1026]">
      <audio ref={audioRef} src={DETAILS.songPath} loop />

      {/* =========================================================
          PART 1: COVER / OPENING PAGE (Responsive across Phone, Tablet & PC)
         ========================================================= */}
      {!isOpened ? (
        <main className="relative overflow-hidden min-h-dvh flex items-center justify-center p-3 sm:p-6 bg-[radial-gradient(circle_at_50%_82%,#f4a7b9_0%,#a83256_42%,#54132b_82%,#2e0817_100%)]">
          {/* Framed Cover Card: Scales smoothly from 360px phones up to desktop */}
          <div className="relative z-10 w-full max-w-sm sm:max-w-md lg:max-w-lg border-2 border-[#f7d6df]/80 bg-[#36091a]/25 shadow-[0_0_50px_rgba(46,8,23,0.45)] px-5 sm:px-8 py-10 sm:py-14 text-center flex flex-col items-center justify-between min-h-[84dvh] sm:min-h-[82dvh] backdrop-blur-[2px]">
            <p className="text-[10px] sm:text-[11px] tracking-[0.28em] sm:tracking-[0.3em] uppercase font-semibold text-[#ffe4ec] drop-shadow-sm">
              With Love &amp; Blessings
            </p>

            {/* Couple Names: 5xl on small phones, 7xl on tablets, 8xl on PC */}
            <div className="my-6 sm:my-8">
              <h1 className="font-script text-5xl xs:text-6xl sm:text-7xl lg:text-8xl leading-tight text-white drop-shadow-[0_3px_10px_rgba(54,9,26,0.75)]">
                {DETAILS.groomFirst}
                <br />
                {DETAILS.groomLast}
              </h1>
              <span className="font-script text-3xl sm:text-4xl my-1 sm:my-2 block text-[#ffe4ec] drop-shadow-[0_2px_6px_rgba(54,9,26,0.75)]">
                &amp;
              </span>
              <h1 className="font-script text-5xl xs:text-6xl sm:text-7xl lg:text-8xl leading-tight text-white drop-shadow-[0_3px_10px_rgba(54,9,26,0.75)]">
                {DETAILS.brideFirst}
                <br />
                {DETAILS.brideLast}
              </h1>
            </div>

            {/* Date + Touch-Friendly Open Button */}
            <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
              <p className="text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase font-semibold text-white drop-shadow-[0_2px_4px_rgba(54,9,26,0.8)]">
                {DETAILS.displayDate}
              </p>

              <button
                onClick={handleOpenInvitation}
                className="w-full max-w-[240px] sm:w-auto bg-white text-[#6b1433] border border-[#f7d6df] font-semibold text-xs tracking-wider px-7 sm:px-8 py-3.5 rounded-full shadow-lg hover:bg-[#fff0f3] hover:scale-105 active:scale-95 transition cursor-pointer"
              >
                &#10022; Open Invitation &#10022;
              </button>

              <span className="text-[11px] font-medium text-[#ffe4ec] drop-shadow-[0_1px_4px_rgba(54,9,26,0.8)]">
                Opens with music &#9835;
              </span>
            </div>
          </div>
        </main>
      ) : (
        /* =========================================================
           PART 2: MAIN INVITATION PAGE
           ========================================================= */
        <div className="relative">
          {/* SEAMLESS TRANSPARENT NAVBAR (Adapts for Mobile & Desktop) */}
          <header className="absolute top-0 inset-x-0 z-50 bg-transparent">
            <nav className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-4 sm:py-6 flex flex-wrap items-center justify-between gap-2">
              <a
                href="#home"
                className="font-script text-2xl sm:text-3xl lg:text-4xl text-[#ffd6e0] drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
              >
                {DETAILS.initials}
              </a>

              {/* Navigation Links: Visible on all screens (compact on phone, spacious on PC) */}
              <ul className="order-3 md:order-2 w-full md:w-auto flex items-center justify-center gap-5 sm:gap-8 lg:gap-10 pt-2 md:pt-0 text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.24em] uppercase font-medium text-[#ffe4ec] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                <li>
                  <a href="#home" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-white transition">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#venue" className="hover:text-white transition">
                    Venue
                  </a>
                </li>
              </ul>

              <button
                onClick={toggleMusic}
                className="order-2 md:order-3 flex items-center gap-1.5 bg-[#2e0817]/50 hover:bg-[#2e0817]/75 backdrop-blur-xs border border-[#f7d6df]/60 px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-medium tracking-wide text-white shadow-md transition cursor-pointer"
              >
                <span>{isPlaying ? "❚❚ Pause" : "▶ Play Music"}</span>
              </button>
            </nav>
          </header>

          {/* HERO BANNER */}
          <section
            id="home"
            className="relative overflow-hidden min-h-dvh flex flex-col items-center justify-center text-center px-4 pt-28 sm:pt-32 pb-14 sm:pb-16 bg-[#2e0817]"
          >
            {/* LAYER 1: Lantern & Floral Background Photo */}
            <div
              style={{ backgroundImage: `url('${DETAILS.heroBgPath}')` }}
              className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
            />

            {/* LAYER 2: Rose-Pink & Dark Wine Color Blend Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,50,86,0.42)_0%,rgba(84,19,43,0.70)_65%,rgba(46,8,23,0.92)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-[#fdf6f8] to-transparent opacity-25" />

            {/* LAYER 3: 28 Falling Sparkles */}
            {SPARKLES.map((s, idx) => (
              <span
                key={idx}
                style={{
                  left: s.left,
                  top: s.top,
                  animationDuration: s.duration,
                  animationDelay: s.delay,
                }}
                className={`animate-sparkle pointer-events-none absolute ${s.size} rounded-full bg-[#ffe4ec] shadow-[0_0_10px_#fff]`}
              />
            ))}

            {/* Left Side Vertical Motto (Tablets & Laptops: md and up) */}
            <div className="hidden md:flex flex-col items-start text-left absolute left-6 lg:left-10 top-24 text-[9px] lg:text-[10px] tracking-[0.25em] lg:tracking-[0.28em] leading-relaxed font-semibold text-[#ffd6e0] drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] uppercase z-10">
              {DETAILS.leftSideMotto.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>

            {/* Right Side Romantic Quote (Tablets & Laptops: md and up) */}
            <div className="hidden md:block max-w-[165px] lg:max-w-[200px] text-right absolute right-6 lg:right-10 top-24 font-serif italic text-xs lg:text-sm leading-relaxed text-[#ffe4ec] drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] z-10">
              {DETAILS.rightSideQuote}
            </div>

            {/* Center Content */}
            <div className="relative z-10 flex flex-col items-center max-w-3xl w-full">
              <p className=" text-sm sm:text-base lg:text-lg text-[#ffe4ec] mb-1 drop-shadow">
                {DETAILS.blessingLine}
              </p>

              <p className="text-[10px] sm:text-[11px] tracking-[0.28em] sm:tracking-[0.32em] uppercase font-semibold text-[#ffe4ec] drop-shadow mb-3 sm:mb-4">
                The Wedding Of
              </p>

              {/* Responsive Couple Names */}
              <h1 className="font-script text-5xl sm:text-7xl lg:text-8xl leading-none text-white drop-shadow-[0_3px_10px_rgba(54,9,26,0.75)]">
                {DETAILS.groomFirst} {DETAILS.groomLast}
              </h1>
              <span className="font-script text-3xl sm:text-4xl my-1 sm:my-2 text-[#ffe4ec] drop-shadow">
                &amp;
              </span>
              <h1 className="font-script text-5xl sm:text-7xl lg:text-8xl leading-none text-white drop-shadow-[0_3px_10px_rgba(54,9,26,0.75)]">
                {DETAILS.brideFirst} {DETAILS.brideLast}
              </h1>

              <p className="text-[10px] sm:text-[11px] tracking-[0.24em] sm:tracking-[0.3em] uppercase font-semibold mt-5 sm:mt-6 text-[#ffe4ec] drop-shadow">
                {DETAILS.tagline}
              </p>

              {/* Thin Line with Tiny Heart Divider */}
              <div className="flex items-center justify-center gap-3 w-40 sm:w-48 my-3 sm:my-4">
                <span className="h-[1px] flex-1 bg-[#f7d6df]/60" />
                <span className="text-xs text-[#ffe4ec]">&#9825;</span>
                <span className="h-[1px] flex-1 bg-[#f7d6df]/60" />
              </div>

              {/* 4 Countdown Boxes: Compact on phones, spacious on tablets & PCs */}
              <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:gap-5 mt-3 sm:mt-4 max-w-md sm:max-w-lg w-full">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Minutes", value: timeLeft.minutes },
                  { label: "Seconds", value: timeLeft.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border border-[#f7d6df]/75 sm:border-2 rounded-lg py-3 sm:py-4 px-1.5 sm:px-2 bg-[#36091a]/35 backdrop-blur-xs shadow-md"
                  >
                    <div className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                      {String(item.value).padStart(2, "0")}
                    </div>
                    <div className="text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-1 text-[#ffd6e0]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* 3-Column Info Strip Below Countdown (Stacks cleanly on phone, 3 columns on tablet/PC) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-[#f7d6df]/30 max-w-2xl w-full text-center">
                <div className="sm:border-r sm:border-[#f7d6df]/35 px-3 sm:px-4">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#ffd6e0] mb-0.5 sm:mb-1">
                    Wedding Date
                  </p>
                  <p className="font-serif text-sm sm:text-base font-semibold text-white">
                    {DETAILS.displayDate}
                  </p>
                </div>

                <div className="sm:border-r sm:border-[#f7d6df]/35 px-3 sm:px-4">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#ffd6e0] mb-0.5 sm:mb-1">
                    Time
                  </p>
                  <p className="font-serif text-sm sm:text-base font-semibold text-white">
                    {DETAILS.displayTime}
                  </p>
                </div>

                <div className="px-3 sm:px-4">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#ffd6e0] mb-0.5 sm:mb-1">
                    Venue
                  </p>
                  <p className="font-serif text-sm sm:text-base font-semibold text-white">
                    {DETAILS.venueName}
                  </p>
                </div>
              </div>

              {/* Mobile-Only Quote (Shown cleanly below details on phones where side columns are hidden) */}
              <p className="md:hidden mt-6 max-w-xs font-serif italic text-xs leading-relaxed text-[#ffe4ec]/90">
                {DETAILS.rightSideQuote}
              </p>
            </div>
          </section>

          {/* Soft Blush-Cream Welcome Message Section */}
          <section
            id="story"
            className="bg-[#fdf6f8] text-[#4a1026] py-16 sm:py-24 px-5 sm:px-6 text-center"
          >
            <div className="max-w-2xl mx-auto">
              <p className=" text-sm sm:text-base lg:text-lg text-[#5c142f] mb-1 drop-shadow">
                {DETAILS.blessingLine}
              </p>
              <p className="text-[10px] sm:text-[11px] tracking-[0.28em] sm:tracking-[0.3em] uppercase font-semibold text-[#9e3b5a] mb-3 sm:mb-4">
                Together in Faith, Forever in Love
              </p>
              <h2 className="font-script text-5xl sm:text-6xl lg:text-7xl text-[#5c142f] mb-5 sm:mb-6">
                Our beautiful beginning
              </h2>
              <p className="font-serif text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#6e263f]">
                With gratitude and the blessings of our families, we joyfully
                invite you to celebrate the beginning of our married life. Your
                presence and prayers will make this day even more meaningful.
              </p>
            </div>
          </section>

          {/* Venue & Google Maps Section */}
          <section
            id="venue"
            className="py-16 sm:py-24 px-4 sm:px-6 text-center bg-[radial-gradient(circle_at_50%_50%,#f4a7b9_0%,#a83256_45%,#54132b_85%,#2e0817_100%)]"
          >
            <div className="max-w-xl mx-auto px-5 sm:px-8 py-6">
              <p className="text-[10px] sm:text-[11px] tracking-[0.28em] sm:tracking-[0.3em] uppercase font-semibold text-[#ffe4ec] mb-3">
                You Are Cordially Invited
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white drop-shadow mb-4">
                {DETAILS.venueName}
              </h2>

              <div className="w-20 sm:w-24 h-[1.5px] bg-[#f7d6df]/70 mx-auto my-5 sm:my-6" />

              <p className="text-xs sm:text-sm font-semibold text-white mb-1">
                {DETAILS.displayDate}
              </p>
              <p className="text-xs sm:text-sm text-[#ffe4ec] mb-7 sm:mb-8">
                Wedding Ceremony &bull; {DETAILS.displayTime}
              </p>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${DETAILS.mapsDestination}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block w-full max-w-[230px] sm:w-auto bg-white text-[#6b1433] border border-[#f7d6df] text-xs font-semibold tracking-wider px-8 py-3.5 rounded-full shadow-md hover:bg-[#fff0f3] hover:scale-105 transition"
              >
                Get Directions &#8599;
              </a>
            </div>

            <footer className="mt-16 sm:mt-20 pt-8 sm:pt-10 border-t border-[#f7d6df]/35">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#ffe4ec] mb-2">
                With Love &amp; Gratitude
              </p>
              <p className="font-script text-5xl sm:text-6xl text-white drop-shadow mb-2">
                See you there!
              </p>
              <p className="text-xs text-[#ffd6e0]">
                {DETAILS.groomFirst} &amp; {DETAILS.brideFirst} &bull;{" "}
                {DETAILS.displayDate}
              </p>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}
