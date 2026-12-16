import { useId } from "react";
import type { Hero } from "@/lib/chroniques";

// The illustrated finish is opt-in; the same Hero data drives every detail.
export function CozyHeroArt({
  hero,
  size,
  className,
}: {
  hero: Hero;
  size: number;
  className: string;
}) {
  const id = useId().replaceAll(":", "");
  const {
    skin,
    hairColor: hair,
    hairStyle: cut,
    outfitColor: coat,
    eyeColor,
    eyes,
    brows,
    glasses,
    facial,
    freckles,
    outfit,
    accessory,
  } = hero;
  const long = ["longs", "milong", "frange", "tresses"].includes(cut);
  const hairShapes: Record<string, string> = {
    court: "M28 31Q24 16 36 13Q51 7 60 18Q66 23 62 34L58 27Q44 31 34 23Z",
    degrade: "M28 31Q25 17 38 13Q57 10 62 23L61 36L57 27Q43 29 34 23Z",
    meche: "M27 32Q24 17 38 13Q59 8 63 25Q53 23 46 31Q40 36 31 34L35 25Z",
    boucles:
      "M27 33Q19 29 25 22Q22 14 31 15Q34 5 42 12Q51 5 56 13Q66 11 64 22Q71 28 63 34L57 28Q51 33 47 26Q39 31 34 26Z",
    afro: "M27 35Q16 34 20 24Q14 17 24 13Q23 4 34 7Q40 0 47 7Q60 2 62 13Q73 17 67 25Q73 35 62 37L57 28Q43 32 33 27Z",
    frange: "M26 33Q24 11 43 10Q64 10 64 34L58 32L56 26Q43 29 31 26L30 34Z",
    milong: "M26 34Q23 15 38 12Q59 7 64 29L60 39L57 26Q43 29 34 22Z",
    longs: "M26 34Q24 15 39 12Q59 8 64 30L60 39L57 23Q44 30 34 22Z",
    queue: "M26 33Q23 16 39 12Q61 8 64 29L60 37L56 23Q43 29 34 24Z",
    chignon: "M26 33Q24 17 38 13Q59 10 63 28L60 36L56 24Q43 29 33 24Z",
    tresses: "M26 34Q23 15 39 12Q58 8 64 29L60 36L56 23Q42 29 34 23Z",
    rase: "M28 27Q28 13 43 13Q59 13 61 28L57 24Q43 18 32 25Z",
  };
  const hairFill = `url(#${id}hair)`;
  const clothFill = `url(#${id}cloth)`;
  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 88 106"
      className={`hero-art ${className}`}
      role="img"
      aria-label={`Personnage de ${hero.name}`}
      shapeRendering="geometricPrecision"
      data-illustrated-hero="true"
    >
      <defs>
        <linearGradient id={`${id}skin`} x1="0" y1="0" x2="1" y2=".8">
          <stop stopColor={`color-mix(in oklab, ${skin} 86%, var(--art-mist))`} />
          <stop offset=".5" stopColor={skin} />
          <stop offset="1" stopColor={`color-mix(in oklab, ${skin} 78%, var(--art-copper))`} />
        </linearGradient>
        <linearGradient id={`${id}hair`} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor={`color-mix(in oklab, ${hair} 68%, var(--art-mist))`} />
          <stop offset=".38" stopColor={hair} />
          <stop offset="1" stopColor={`color-mix(in oklab, ${hair} 72%, var(--art-front))`} />
        </linearGradient>
        <linearGradient id={`${id}cloth`} x1="0" y1="0" x2="1" y2=".7">
          <stop stopColor={`color-mix(in oklab, ${coat} 78%, var(--art-mist))`} />
          <stop offset=".42" stopColor={coat} />
          <stop offset="1" stopColor={`color-mix(in oklab, ${coat} 65%, var(--art-front))`} />
        </linearGradient>
        <radialGradient id={`${id}lamp`}>
          <stop stopColor="var(--art-sun)" stopOpacity=".65" />
          <stop offset="1" stopColor="var(--art-sun)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="44" cy="101" rx="25" ry="3.8" fill="var(--art-front)" opacity=".28" />
      {accessory === "sac" && (
        <rect
          x="20"
          y="55"
          width="46"
          height="28"
          rx="8"
          fill="var(--art-copper)"
          stroke="var(--art-trunk)"
          strokeWidth="1"
        />
      )}
      {["cape", "mage", "explorateur"].includes(outfit) && (
        <path
          d="M29 53Q43 48 59 53Q59 71 70 93Q57 96 46 90Q31 97 17 92Q26 74 29 53Z"
          fill={clothFill}
          stroke="var(--art-front)"
          strokeOpacity=".3"
        />
      )}
      {long && (
        <path
          d={`M26 29Q24 9 45 10Q64 10 64 30L${cut === "frange" ? "65 57Q57 63 51 59L34 59Q24 63 23 55" : cut === "milong" ? "66 66Q55 73 50 65L35 65Q22 72 21 64" : "68 78Q55 87 48 74L35 76Q23 86 20 77"}Z`}
          fill={hairFill}
        />
      )}
      {cut === "queue" && <path d="M59 21Q75 18 71 38Q65 54 72 66Q55 61 59 42Z" fill={hairFill} />}
      {cut === "chignon" && <ellipse cx="45" cy="11" rx="11" ry="8" fill={hairFill} />}
      <g stroke="var(--art-front)" strokeOpacity=".25" strokeWidth=".8">
        <path
          d="M31 78L42 79L41 97Q36 101 29 98Z M46 79L57 78L60 98Q52 101 47 97Z"
          fill="var(--art-cloth)"
        />
        <path
          d="M29 94Q34 97 41 94L42 102H26Q24 98 29 94Z M48 94Q54 97 60 94Q64 98 64 102H47Z"
          fill="var(--art-trunk)"
        />
        <path d="M28 55Q34 51 37 54L51 54Q57 51 61 57L59 82Q45 86 28 82Z" fill={clothFill} />
        <path
          d="M28 56Q21 58 20 70L19 82Q23 85 27 82L30 64M59 56Q65 59 67 71L69 82Q65 86 61 83L57 64"
          fill={clothFill}
        />
      </g>
      <path
        d="M19 80Q23 82 27 81L27 87Q22 93 18 87Z M61 81Q65 84 69 81L71 87Q67 93 62 88Z"
        fill={`url(#${id}skin)`}
      />
      <path d="M37 46H51V58Q45 63 37 58Z" fill={`url(#${id}skin)`} />
      <path
        d="M35 52Q44 58 53 52L55 57L48 64L44 60L39 64L32 57Z"
        fill={clothFill}
        stroke="var(--art-sun)"
        strokeWidth="1"
        strokeOpacity=".7"
      />
      <g fill="none" strokeLinecap="round">
        <path
          d="M30 62Q33 71 31 77M56 63Q53 72 56 78M39 66L39 80"
          stroke="var(--art-front)"
          strokeWidth="1"
          opacity=".24"
        />
        <path
          d="M25 61L22 74M33 59L35 69M49 80L55 79"
          stroke="var(--art-mist)"
          strokeWidth="1"
          opacity=".38"
        />
      </g>
      {outfit === "pull" && (
        <path
          d="M32 67H56M31 72H56M31 77H56"
          stroke="var(--art-mist)"
          strokeWidth=".8"
          opacity=".3"
        />
      )}
      {outfit === "armure" && (
        <g fill="var(--art-metal)" stroke="var(--art-stone-light)" strokeWidth=".7">
          <path d="M32 58L39 62H49L55 57L54 73L45 77L34 72Z" />
          <path d="M22 58Q25 53 31 56L30 63L21 64ZM58 55Q64 54 67 61L59 64Z" />
        </g>
      )}
      {outfit === "mage" && (
        <path d="M44 64L49 70L44 76L39 70Z" fill="none" stroke="var(--art-sun)" strokeWidth="1.2" />
      )}
      {["explorateur", "voyageur"].includes(outfit) && (
        <g fill="var(--art-trunk)" opacity=".65">
          <rect x="32" y="68" width="6" height="7" rx="1" />
          <rect x="49" y="68" width="6" height="7" rx="1" />
        </g>
      )}
      {outfit !== "pull" && (
        <>
          <path d="M29 79Q43 82 59 79L59 83Q44 86 29 83Z" fill="var(--art-trunk)" />
          <rect x="41" y="80" width="5" height="4" rx=".7" fill="var(--art-sun)" />
        </>
      )}
      <g fill={`url(#${id}skin)`} stroke="var(--art-copper)" strokeWidth=".5" strokeOpacity=".35">
        <ellipse cx="28" cy="36" rx="4" ry="6" />
        <ellipse cx="61" cy="36" rx="4" ry="6" />
        <path d="M29 28Q30 15 44 15Q59 15 60 29L59 41Q57 51 46 54Q33 52 30 43Z" />
      </g>
      <ellipse cx="34" cy="42" rx="4.5" ry="2.1" fill="var(--art-coral)" opacity=".2" />
      <ellipse cx="54" cy="42" rx="4.5" ry="2.1" fill="var(--art-coral)" opacity=".2" />
      {cut !== "chauve" && (
        <path d={hairShapes[cut]} fill={hairFill} stroke={hair} strokeWidth=".7" />
      )}
      {cut !== "chauve" && cut !== "rase" && (
        <g
          fill="none"
          stroke="var(--art-mist)"
          strokeWidth=".8"
          strokeLinecap="round"
          opacity=".32"
        >
          <path d="M31 21Q39 14 48 16M37 22Q46 17 55 20M57 23L59 27" />
          {long && <path d="M25 37Q27 47 25 56M60 40Q60 53 63 61" />}
        </g>
      )}
      {cut === "tresses" &&
        [26, 59].map((x) => (
          <g key={x}>
            <path
              d={`M${x} 32q-3 5 1 9q-4 5 0 9q-4 5 0 9q-4 5 0 9`}
              fill="none"
              stroke={hair}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d={`M${x - 2} 66h5`} stroke="var(--art-sun)" strokeWidth="2" />
          </g>
        ))}
      <g strokeLinecap="round">
        {eyes === "rieurs" ? (
          <path
            d="M33 36Q36 32 39 36M49 36Q52 32 55 36"
            fill="none"
            stroke={eyeColor}
            strokeWidth="1.8"
          />
        ) : (
          <>
            {[36, 52].map((x) => (
              <g key={x}>
                <path
                  d={`M${x - 4} 36q4 ${eyes === "ronds" ? -6 : -3} 8 0q-4 ${eyes === "percants" ? 1 : 4} -8 0Z`}
                  fill="var(--art-eye-white)"
                />
                <ellipse
                  cx={x}
                  cy="36"
                  rx={eyes === "ronds" ? 2.5 : 2}
                  ry={eyes === "doux" ? 2 : 2.8}
                  fill={eyeColor}
                />
                <circle cx={x - 0.7} cy="35" r=".7" fill="var(--art-eye-white)" />
                <path
                  d={`M${x - 4} 35.5q4-3 8 0`}
                  fill="none"
                  stroke="var(--art-trunk)"
                  strokeWidth=".7"
                />
              </g>
            ))}
          </>
        )}
        <path
          d={
            brows === "fronces"
              ? "M32 30L39 32M49 32L56 30"
              : brows === "arques"
                ? "M32 31Q35 27 39 30M49 30Q53 27 56 31"
                : "M32 31Q36 29 39 30M49 30Q53 29 56 31"
          }
          fill="none"
          stroke={hair}
          strokeWidth={brows === "epais" ? 2 : 1}
        />
        <path
          d="M44 36L43 41Q45 43 47 41"
          fill="none"
          stroke="var(--art-copper)"
          strokeWidth=".7"
          opacity=".65"
        />
        <path d="M39 46Q44 50 50 45" fill="none" stroke="var(--art-mouth)" strokeWidth="1.2" />
        <path
          d="M41 47Q45 49 48 47"
          stroke="var(--art-eye-white)"
          strokeWidth=".8"
          fill="none"
          opacity=".8"
        />
      </g>
      {freckles &&
        [32, 35, 38, 51, 54, 57].map((x, i) => (
          <circle key={x} cx={x} cy={42 + (i % 2)} r=".6" fill="var(--art-copper)" opacity=".8" />
        ))}
      {facial !== "none" && (
        <g fill={hairFill}>
          {["courte", "barbe"].includes(facial) && (
            <path
              d={
                facial === "barbe"
                  ? "M30 40Q33 46 37 46L40 51H49L53 45Q57 44 59 40L58 49Q52 57 44 57Q35 56 31 48Z"
                  : "M31 42Q35 48 39 47Q44 52 50 47Q55 47 58 42L57 48Q45 59 33 49Z"
              }
              opacity={facial === "courte" ? ".6" : "1"}
            />
          )}
          {["moustache", "barbe", "bouc"].includes(facial) && (
            <path d="M44 43Q39 41 36 46Q41 48 44 45Q48 48 52 45Q49 41 44 43Z" />
          )}
          {facial === "bouc" && <path d="M41 50Q44 52 48 50L47 56Q44 59 42 55Z" />}
        </g>
      )}
      {glasses !== "none" && (
        <g fill="none" stroke="var(--art-metal)" strokeWidth={glasses === "fines" ? 0.9 : 1.4}>
          {glasses === "rondes" ? (
            <>
              <circle cx="36" cy="36" r="6" />
              <circle cx="52" cy="36" r="6" />
            </>
          ) : (
            <>
              <rect x="30" y="31" width="12" height="10" rx="2" />
              <rect x="46" y="31" width="12" height="10" rx="2" />
            </>
          )}
          <path d="M42 35Q44 34 46 35M27 33L30 34M58 34L61 33" />
          <path d="M32 33L35 32M48 33L51 32" stroke="var(--art-mist)" strokeWidth=".6" />
        </g>
      )}
      {accessory === "echarpe" && (
        <path
          d="M34 53Q44 59 55 53L56 58Q51 62 48 60L50 77L43 75L43 60Q38 60 32 57Z"
          fill="var(--art-sunset)"
          stroke="var(--art-mist)"
          strokeWidth=".6"
        />
      )}
      {accessory === "casque" && (
        <g fill="var(--art-cloth)" stroke="var(--art-metal)" strokeWidth="1">
          <path d="M26 35Q22 12 44 11Q66 12 63 35" fill="none" strokeWidth="3" />
          <rect x="23" y="32" width="7" height="13" rx="3" />
          <rect x="59" y="32" width="7" height="13" rx="3" />
        </g>
      )}
      {accessory === "livre" && (
        <g>
          <rect
            x="64"
            y="75"
            width="13"
            height="20"
            rx="2"
            fill="var(--art-copper)"
            stroke="var(--art-sun)"
            strokeWidth=".7"
          />
          <path d="M67 77V93M70 80H74M70 83H74" stroke="var(--art-mist)" strokeWidth=".7" />
        </g>
      )}
      {accessory === "lanterne" && (
        <g>
          <circle cx="72" cy="90" r="17" fill={`url(#${id}lamp)`} />
          <path
            d="M68 85V79Q72 74 76 79V85"
            fill="none"
            stroke="var(--art-metal)"
            strokeWidth="1.3"
          />
          <rect x="66" y="84" width="12" height="15" rx="2" fill="var(--art-trunk)" />
          <rect x="69" y="86" width="6" height="10" rx="1" fill="var(--art-sun)" />
          <path d="M66 85H78M66 98H78" stroke="var(--art-copper)" strokeWidth="1.5" />
        </g>
      )}
      {accessory === "appareil" && (
        <g>
          <path d="M33 58L44 73L55 58" fill="none" stroke="var(--art-trunk)" strokeWidth="1" />
          <rect
            x="36"
            y="71"
            width="18"
            height="12"
            rx="2"
            fill="var(--art-cloth)"
            stroke="var(--art-metal)"
            strokeWidth=".7"
          />
          <circle cx="45" cy="77" r="4" fill="var(--art-metal)" />
          <circle cx="45" cy="77" r="2.5" fill="var(--art-sky)" />
          <circle cx="44" cy="76" r="1" fill="var(--art-mist)" />
        </g>
      )}
    </svg>
  );
}
