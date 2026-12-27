type SvgProps = {
  className?: string;
  title?: string;
};

export function ArchMark({ className, title = "Courtyard arch" }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden={title ? undefined : true} role="img">
      {title ? <title>{title}</title> : null}
      <path d="M8 40V22C8 12.6 15.2 6 24 6s16 6.6 16 16v18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M15 40V23.5C15 17.1 18.9 13 24 13s9 4.1 9 10.5V40" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 40h36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function OliveSprig({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 28" fill="none" aria-hidden="true">
      <path d="M8 16c18-10 36-10 52 0 16 10 34 10 52 0" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="28" cy="10" rx="7" ry="3.2" transform="rotate(-28 28 10)" fill="currentColor" opacity="0.85" />
      <ellipse cx="46" cy="18" rx="7" ry="3.2" transform="rotate(24 46 18)" fill="currentColor" opacity="0.7" />
      <ellipse cx="74" cy="10" rx="7" ry="3.2" transform="rotate(-22 74 10)" fill="currentColor" opacity="0.85" />
      <ellipse cx="92" cy="18" rx="7" ry="3.2" transform="rotate(26 92 18)" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function HeroVillage({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 640 520" fill="none" role="img" aria-labelledby="hero-village-title">
      <title id="hero-village-title">Spanish Colonial desert village with adobe casitas, clay tile roofs, orchard trees, and mountain light</title>
      <rect width="640" height="520" rx="28" fill="#F3EBE0" />
      <path d="M0 188c78-42 140-52 210-34 58 15 98 6 156-20 64-28 132-22 198 12 34 18 58 26 76 24v350H0V188Z" fill="#E7D3B4" />
      <path d="M0 236c92-26 158-14 222 10 72 26 132 16 198-12 60-24 132-20 220 18v268H0V236Z" fill="#D7BE98" />
      <path d="M64 196 156 118l86 62 78-86 98 92 70-50 96 74" fill="#8FA184" opacity="0.72" />
      <path d="M64 196 156 118l86 62 78-86 98 92 70-50 96 74" stroke="#4B634E" strokeWidth="2.4" />
      <circle cx="512" cy="92" r="32" fill="#C59438" />
      <circle cx="512" cy="92" r="46" stroke="#C59438" strokeWidth="1.2" opacity="0.4" />

      <g>
        <path d="M78 292h196v146H78V292Z" fill="#F7F0E6" stroke="#1E1A17" strokeWidth="2" />
        <path d="M66 292 176 228 286 292Z" fill="#B85537" />
        <path d="M86 292 176 242 266 292" stroke="#8E3F28" strokeWidth="2" />
        <path d="M154 438v-78c0-18 10-30 22-30s22 12 22 30v78" fill="#4B634E" />
        <rect x="104" y="322" width="28" height="34" rx="3" fill="#C59438" />
        <rect x="220" y="322" width="28" height="34" rx="3" fill="#C59438" />
        <path d="M78 360h196" stroke="#E7D7BE" strokeWidth="8" />
      </g>

      <g>
        <path d="M292 318h168v120H292V318Z" fill="#FBF8F3" stroke="#1E1A17" strokeWidth="2" />
        <path d="M280 318 376 262 472 318Z" fill="#B85537" />
        <path d="M356 438v-64c0-16 9-26 20-26s20 10 20 26v64" fill="#4B634E" />
        <rect x="314" y="342" width="24" height="30" rx="3" fill="#C59438" />
        <rect x="414" y="342" width="24" height="30" rx="3" fill="#C59438" />
      </g>

      <g>
        <path d="M478 346h112v92H478V346Z" fill="#F7F0E6" stroke="#1E1A17" strokeWidth="2" />
        <path d="M468 346 534 304 600 346Z" fill="#B85537" />
        <path d="M520 438v-48c0-12 6-20 14-20s14 8 14 20v48" fill="#4B634E" />
        <rect x="492" y="366" width="20" height="24" rx="3" fill="#C59438" />
      </g>

      <path d="M36 438h568" stroke="#1E1A17" strokeWidth="2.2" />
      <path d="M48 456c86 16 176 16 258 0 88-18 176-14 286 10" stroke="#4B634E" strokeWidth="2" opacity="0.7" />

      <g>
        <path d="M58 438c2-52 8-86 8-86" stroke="#4B634E" strokeWidth="4" />
        <ellipse cx="68" cy="338" rx="26" ry="16" fill="#4B634E" />
        <ellipse cx="50" cy="352" rx="16" ry="11" fill="#6E866C" />
        <circle cx="62" cy="342" r="3" fill="#C59438" />
        <circle cx="76" cy="334" r="3" fill="#B85537" />
      </g>
      <g>
        <path d="M282 438c1-52 4-86 4-86" stroke="#6B4A2B" strokeWidth="4.5" />
        <path d="M286 352c-22-4-32-20-28-34 16 6 30 16 34 30" fill="#4B634E" />
        <path d="M286 352c22-6 34-22 30-36-18 8-30 20-34 32" fill="#6E866C" />
        <path d="M286 346c-4-22 4-40 14-48 3 16-2 34-8 48" fill="#4B634E" />
      </g>
      <g>
        <path d="M468 438c0-64 4-104 4-104" stroke="#6B4A2B" strokeWidth="4" />
        <path d="M472 334c-24 4-36-6-38-22 18-2 32 6 42 18" fill="#4B634E" />
        <path d="M472 334c22 2 36-10 38-24-16 0-30 8-40 20" fill="#6E866C" />
        <path d="M472 328c-3-22 8-38 18-44 2 16-6 32-14 44" fill="#4B634E" />
        <circle cx="466" cy="320" r="3.2" fill="#C59438" />
        <circle cx="480" cy="314" r="3.2" fill="#B85537" />
      </g>
    </svg>
  );
}

export function CampusPlan({ className }: SvgProps) {
  return (
    <figure className={className}>
      <figcaption>Gated Valley Village campus</figcaption>
      <div className="campus-row campus-row-services">
        <div className="campus-cell accent">
          <strong>RV Parking</strong>
          <span>Arrival court</span>
        </div>
        <div className="campus-cell">
          <strong>Office</strong>
          <span>Welcome desk</span>
        </div>
        <div className="campus-cell">
          <strong>Mailroom</strong>
          <span>Daily post</span>
        </div>
        <div className="campus-cell">
          <strong>Classrooms</strong>
          <span>Life skills &amp; learning</span>
        </div>
      </div>
      <div className="campus-row campus-row-homes">
        <div className="campus-cell sand">
          <strong>Casitas &amp; bungalows</strong>
          <span>Human-scale homes</span>
        </div>
        <div className="campus-cell accent">
          <strong>Haciendas</strong>
          <span>Shared courtyards</span>
        </div>
        <div className="campus-cell">
          <strong>Tool shed &amp; personal sheds</strong>
          <span>Stewardship stores</span>
        </div>
      </div>
      <p className="campus-trail">Walking trail · garden edge · neighborhood belonging</p>
    </figure>
  );
}

export function PlantGlyph({ category, className }: SvgProps & { category: "natives" | "orchard" | "crops" }) {
  if (category === "natives") {
    return (
      <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 56V30" stroke="#4B634E" strokeWidth="2.4" />
        <path d="M32 34c-12-2-18-12-16-22 10 4 16 12 18 22" fill="#4B634E" />
        <path d="M32 34c12-2 18-12 16-22-10 4-16 12-18 22" fill="#6E866C" />
        <path d="M32 28c-4-12 2-22 10-26 0 10-4 18-8 26" fill="#4B634E" />
      </svg>
    );
  }
  if (category === "orchard") {
    return (
      <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 56V34" stroke="#6B4A2B" strokeWidth="2.6" />
        <circle cx="32" cy="26" r="14" fill="#4B634E" />
        <circle cx="24" cy="30" r="8" fill="#6E866C" />
        <circle cx="28" cy="24" r="3" fill="#C59438" />
        <circle cx="36" cy="28" r="3" fill="#B85537" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="12" y="34" width="40" height="16" rx="3" stroke="#B85537" strokeWidth="2" />
      <path d="M32 34V18" stroke="#4B634E" strokeWidth="2.2" />
      <path d="M32 22c-8 0-12-6-10-12 7 2 10 6 12 12" fill="#4B634E" />
      <path d="M32 22c8 0 12-6 10-12-7 2-10 6-12 12" fill="#6E866C" />
      <circle cx="32" cy="16" r="3" fill="#B85537" />
    </svg>
  );
}

export function MusicMark({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 88 88" fill="none" aria-hidden="true">
      <circle cx="44" cy="44" r="40" stroke="#C59438" strokeWidth="1.4" />
      <circle cx="44" cy="44" r="32" stroke="#FBF8F3" strokeWidth="1" opacity="0.35" />
      <path d="M34 58V30l28-6v28" stroke="#FBF8F3" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="30" cy="58" r="6" fill="#C59438" />
      <circle cx="58" cy="52" r="6" fill="#C59438" />
    </svg>
  );
}
