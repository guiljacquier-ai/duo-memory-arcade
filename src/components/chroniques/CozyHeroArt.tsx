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
    meche: "M27 32Q24 17 38 13Q59 8 63 25L61 34L58 27Q52 22 45 26Q38 31 30 30Z",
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
      aria-hidden="true"
      shapeRendering="geometricPrecision"
      data-illustrated-hero="true"
    >
      <defs>
        <radialGradient id={`${id}skin`} cx=".68" cy=".28" r=".85">
          <stop stopColor={`color-mix(in oklab, ${skin} 84%, var(--art-sun))`} />
          <stop offset=".45" stopColor={skin} />
          <stop offset="1" stopColor={`color-mix(in oklab, ${skin} 74%, var(--art-mouth))`} />
        </radialGradient>
        <linearGradient id={`${id}hair`} x1="1" y1="0" x2=".1" y2="1">
          <stop stopColor={`color-mix(in oklab, ${hair} 62%, var(--art-sun))`} />
          <stop offset=".3" stopColor={hair} />
          <stop offset="1" stopColor={`color-mix(in oklab, ${hair} 58%, var(--art-front))`} />
        </linearGradient>
        <linearGradient id={`${id}cloth`} x1="1" y1="0" x2="0" y2=".9">
          <stop stopColor={`color-mix(in oklab, ${coat} 72%, var(--art-sun))`} />
          <stop offset=".35" stopColor={coat} />
          <stop offset="1" stopColor={`color-mix(in oklab, ${coat} 52%, var(--art-front))`} />
        </linearGradient>
        <linearGradient id={`${id}leg`} x1="1" y1="0" x2="0" y2="1">
          <stop stopColor="color-mix(in oklab, var(--art-cloth) 70%, var(--art-mist))" />
          <stop
            offset=".5"
            stopColor="color-mix(in oklab, var(--art-cloth) 82%, var(--art-trunk))"
          />
          <stop
            offset="1"
            stopColor="color-mix(in oklab, var(--art-cloth) 55%, var(--art-front))"
          />
        </linearGradient>
        <linearGradient id={`${id}boot`} x1="1" y1="0" x2="0" y2="1">
          <stop stopColor="color-mix(in oklab, var(--art-trunk) 62%, var(--art-copper))" />
          <stop
            offset="1"
            stopColor="color-mix(in oklab, var(--art-trunk) 60%, var(--art-front))"
          />
        </linearGradient>
        <radialGradient id={`${id}ground`}>
          <stop stopColor="var(--art-front)" stopOpacity=".55" />
          <stop offset=".6" stopColor="var(--art-front)" stopOpacity=".22" />
          <stop offset="1" stopColor="var(--art-front)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}blush`}>
          <stop stopColor="var(--art-coral)" stopOpacity=".42" />
          <stop offset="1" stopColor="var(--art-coral)" stopOpacity="0" />
        </radialGradient>
        {/* Painted finish: cool form shadow, fine grain and a golden rim light on the silhouette. */}
        <filter
          id={`${id}paint`}
          x="-15%"
          y="-10%"
          width="130%"
          height="125%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.7" result="bump" />
          <feDiffuseLighting
            in="bump"
            surfaceScale="2.6"
            diffuseConstant="1.3"
            lightingColor="white"
            result="diff"
          >
            <feDistantLight azimuth="315" elevation="50" />
          </feDiffuseLighting>
          <feColorMatrix
            in="diff"
            type="matrix"
            values="0 0 0 0 .17  0 0 0 0 .07  0 0 0 0 .13  -.8 0 0 0 .8"
            result="shade"
          />
          <feComposite in="shade" in2="SourceAlpha" operator="in" result="shadeIn" />
          <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="7" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .1  0 0 0 0 .06  0 0 0 0 .12  .2 0 0 0 -.075"
            result="grain"
          />
          <feComposite in="grain" in2="SourceAlpha" operator="in" result="grainIn" />
          <feSpecularLighting
            in="bump"
            surfaceScale="2.6"
            specularConstant="1.1"
            specularExponent="26"
            style={{ lightingColor: "var(--art-sun)" }}
            result="spec"
          >
            <feDistantLight azimuth="315" elevation="24" />
          </feSpecularLighting>
          <feColorMatrix
            in="spec"
            type="matrix"
            values="1.25 0 0 0 -.1  0 1.25 0 0 -.1  0 0 1.25 0 -.1  0 0 0 1.25 -.1"
            result="specCut"
          />
          <feComposite in="specCut" in2="SourceAlpha" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="shadeIn" />
            <feMergeNode in="grainIn" />
            <feMergeNode in="rim" />
          </feMerge>
        </filter>
        <radialGradient id={`${id}lamp`}>
          <stop stopColor="var(--art-sun)" stopOpacity=".65" />
          <stop offset="1" stopColor="var(--art-sun)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse data-soft cx="40" cy="100.5" rx="30" ry="5" fill={`url(#${id}ground)`} />
      <g filter={`url(#${id}paint)`}>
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
        {cut === "queue" && (
          <path d="M59 21Q75 18 71 38Q65 54 72 66Q55 61 59 42Z" fill={hairFill} />
        )}
        {cut === "chignon" && <ellipse cx="45" cy="11" rx="11" ry="8" fill={hairFill} />}
        <g
          stroke={`color-mix(in oklab, ${coat} 45%, var(--art-front))`}
          strokeOpacity=".45"
          strokeWidth=".5"
          strokeLinejoin="round"
        >
          <path
            d="M31 78L42 79L41 97Q36 101 29 98Z M46 79L57 78L60 98Q52 101 47 97Z"
            fill={`url(#${id}leg)`}
          />
          <path
            d="M29 94Q34 97 41 94L42 102H26Q24 98 29 94Z M48 94Q54 97 60 94Q64 98 64 102H47Z"
            fill={`url(#${id}boot)`}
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
        <path d="M37 48Q44 56 51 48V54Q44 60 37 54Z" fill="var(--art-mouth)" opacity=".34" />
        <path
          d="M35 52Q44 58 53 52L55 57L48 64L44 60L39 64L32 57Z"
          fill={clothFill}
          stroke="var(--art-sun)"
          strokeWidth=".7"
          strokeOpacity=".55"
        />
        <g fill="var(--art-front)">
          <path d="M33 58Q44 68 55 58Q52 70 44 71Q36 70 33 58Z" opacity=".22" />
          <path d="M28 57Q31 69 29 82Q34 84 39 84Q35 71 36 58Z" opacity=".2" />
          <path d="M21 66Q24 74 22 83L27 82L29 64Z" opacity=".2" />
          <path
            d="M31 79L42 79.5L42 84Q36 85 31 83ZM46 79.5L57 79L58 83Q51 85 46 84Z"
            opacity=".28"
          />
          <path d="M36 80L41 80L40 96Q37 98 35 97Z" opacity=".16" />
        </g>
        <g fill="var(--art-sun)">
          <path d="M54 57Q58 67 56 81L59 81.5L60 58Z" opacity=".2" />
          <path d="M62 59Q66 63 67 72L68 81L65 82Q65 70 61 62Z" opacity=".22" />
          <path d="M52 80L57 79.5L59 96Q56 97 54 96Z" opacity=".14" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path
            d="M30 62Q33 71 31 77M56 63Q53 72 56 78M39 66L39 80M47 67Q49 73 47 79M24 68Q25 74 23 79"
            stroke="var(--art-front)"
            strokeWidth=".8"
            opacity=".26"
          />
          <path
            d="M34 60L36 69M51 66Q53 72 51 78M63 66L65 76"
            stroke="var(--art-mist)"
            strokeWidth=".7"
            opacity=".34"
          />
          <path
            d="M29.5 80.5Q44 84 58.5 80.5M21 79.5L26 80M62 80L68 79.5"
            stroke="var(--art-mist)"
            strokeWidth=".45"
            strokeDasharray="1 1.3"
            opacity=".5"
          />
          <path
            d="M31 95.5Q35 97.5 40 95.5M49 95.5Q54 97.5 59 95.5"
            stroke="var(--art-copper)"
            strokeWidth=".7"
            opacity=".7"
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
          <g
            stroke="color-mix(in oklab, var(--art-stone) 55%, var(--art-front))"
            strokeWidth=".8"
            strokeLinejoin="round"
          >
            <path
              d="M31 57Q44 62 57 57L58 75Q44 80 30 75Z"
              fill="color-mix(in oklab, var(--art-stone) 80%, var(--art-front))"
            />
            <path
              d="M21 63Q22 54 30 55L31 64Q26 67 21 66ZM58 55Q66 54 68 63L68 66Q62 67 58 64Z"
              fill="var(--art-stone-light)"
            />
            <path
              d="M35 60Q44 64 54 60L54 63Q44 67 35 63Z"
              fill="var(--art-stone-light)"
              stroke="none"
            />
            <path d="M44 65V77M36 70Q44 73 52 70" fill="none" />
          </g>
        )}
        {outfit === "cape" && (
          <g>
            <path
              d="M31 55Q44 62 57 55L58 60Q44 67 30 60Z"
              fill={clothFill}
              stroke="var(--art-front)"
              strokeOpacity=".45"
              strokeWidth=".7"
            />
            <circle
              cx="44"
              cy="61"
              r="2.2"
              fill="var(--art-sun)"
              stroke="var(--art-trunk)"
              strokeWidth=".6"
            />
          </g>
        )}
        {outfit === "urbain" && (
          <g fill="none" strokeLinecap="round">
            <path d="M44 62V79" stroke="var(--art-mist)" strokeWidth="1.2" opacity=".75" />
            <path d="M32 72Q36 75 40 72M48 72Q52 75 56 72" stroke="var(--art-front)" opacity=".5" />
          </g>
        )}
        {outfit === "mage" && (
          <path
            d="M44 64L49 70L44 76L39 70Z"
            fill="none"
            stroke="var(--art-sun)"
            strokeWidth="1.2"
          />
        )}
        {["explorateur", "voyageur"].includes(outfit) && (
          <g fill="var(--art-trunk)" opacity=".65">
            <rect x="32" y="68" width="6" height="7" rx="1" />
            <rect x="49" y="68" width="6" height="7" rx="1" />
          </g>
        )}
        {accessory === "sac" && (
          <g
            fill="none"
            stroke="color-mix(in oklab, var(--art-copper) 60%, var(--art-trunk))"
            strokeLinecap="round"
          >
            <path d="M34 56L33 78M55 56L56 78" strokeWidth="2.6" />
            <path d="M34 68H55" strokeWidth="1.4" />
            <rect x="42.5" y="66.5" width="4" height="3" fill="var(--art-sun)" stroke="none" />
          </g>
        )}
        {outfit !== "pull" && (
          <>
            <path d="M29 79Q43 82 59 79L59 83Q44 86 29 83Z" fill="var(--art-trunk)" />
            <rect x="41" y="80" width="5" height="4" rx=".7" fill="var(--art-sun)" />
          </>
        )}
        <g fill={`url(#${id}skin)`} stroke="var(--art-copper)" strokeWidth=".5" strokeOpacity=".35">
          <ellipse cx="29" cy="36.5" rx="3" ry="4.6" />
          <ellipse cx="60" cy="36.5" rx="3" ry="4.6" />
          <path d="M29 28Q30 15 44 15Q59 15 60 29L59 41Q57 51 46 54Q33 52 30 43Z" />
        </g>
        <path
          d="M29 28Q29 40 31 45Q36 53 46 54Q37 49 34 42Q32 35 33 26Z"
          fill="var(--art-mouth)"
          opacity=".17"
        />
        <path d="M55 24Q59 30 58 40Q57 46 53 50Q57 42 56 33Z" fill="var(--art-sun)" opacity=".28" />
        {cut !== "chauve" && (
          <path d="M30 27Q44 21 60 28L60 31Q44 25 30 31Z" fill="var(--art-mouth)" opacity=".15" />
        )}
        <ellipse cx="34" cy="42.5" rx="5" ry="3" fill={`url(#${id}blush)`} />
        <ellipse cx="54.5" cy="42.5" rx="5" ry="3" fill={`url(#${id}blush)`} />
        {cut !== "chauve" && (
          <path
            d={hairShapes[cut]}
            fill={hairFill}
            stroke={`color-mix(in oklab, ${hair} 70%, var(--art-front))`}
            strokeWidth=".4"
            strokeLinejoin="round"
          />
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
        {cut !== "chauve" && cut !== "rase" && (
          <g fill="none" strokeLinecap="round">
            <path
              d="M29 26Q31 18 38 15M34 24Q41 19 50 21M30 30L32 25"
              stroke="var(--art-front)"
              strokeWidth=".7"
              opacity=".3"
            />
            <path
              d="M47 13Q57 13 61 22M52 17Q58 19 60 25"
              stroke="var(--art-sun)"
              strokeWidth=".6"
              opacity=".32"
            />
            {long && (
              <path
                d="M23 44Q24 52 23 58M27 40Q28 50 27 57"
                stroke="var(--art-front)"
                strokeWidth=".7"
                opacity=".28"
              />
            )}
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
              d="M32.5 37Q36 32 39.5 37M48.5 37Q52 32 55.5 37"
              fill="none"
              stroke={`color-mix(in oklab, ${eyeColor} 60%, black)`}
              strokeWidth="1.8"
            />
          ) : (
            <>
              {[36, 52].map((x) => {
                // Block-built eyes stay legible once rasterised to the sprite grid.
                const top = eyes === "ronds" ? 32.8 : eyes === "percants" ? 34.8 : 33.8;
                const tall = eyes === "ronds" ? 6.6 : eyes === "percants" ? 3.8 : 5.2;
                const out = x === 36 ? -1 : 1;
                return (
                  <g key={x}>
                    <rect
                      x={x - 3.6}
                      y={top}
                      width="7.2"
                      height={tall}
                      rx={eyes === "ronds" ? 3 : 1.6}
                      fill="var(--art-eye-white)"
                    />
                    <rect
                      x={x - 1.7}
                      y={top + 0.3}
                      width="3.4"
                      height={tall - 0.5}
                      rx="1"
                      fill={eyeColor}
                    />
                    <rect
                      x={x - 0.8}
                      y={top + 1.4}
                      width="1.6"
                      height={tall - 2.6}
                      fill="color-mix(in oklab, var(--art-front) 60%, black)"
                    />
                    <rect
                      x={x + 0.2}
                      y={top + 0.5}
                      width="1.5"
                      height="1.5"
                      fill="var(--art-eye-white)"
                    />
                    <path
                      d={
                        eyes === "percants"
                          ? `M${x + out * 4} ${top - 1.2}L${x - out * 4} ${top + 0.4}`
                          : eyes === "doux"
                            ? `M${x - out * 3.8} ${top}H${x + out * 2.6}L${x + out * 4.4} ${top + 1.8}`
                            : `M${x - 3.8} ${top}H${x + 3.8}`
                      }
                      fill="none"
                      stroke="color-mix(in oklab, var(--art-trunk) 55%, black)"
                      strokeWidth="1.1"
                      strokeLinecap="butt"
                    />
                  </g>
                );
              })}
            </>
          )}
          <path
            d={
              brows === "fronces"
                ? "M32 26.6L39 30M49 30L56 26.6"
                : brows === "arques"
                  ? "M32 30Q35.5 25.4 39 28.6M49 28.6Q52.5 25.4 56 30"
                  : "M32 29.4Q36 27.4 39 28.4M49 28.4Q53 27.4 56 29.4"
            }
            fill="none"
            stroke={hair}
            strokeWidth={brows === "epais" ? 2.4 : 1.3}
          />
          <path
            d="M44 36L43 41Q45 43 47 41"
            fill="none"
            stroke="var(--art-copper)"
            strokeWidth=".7"
            opacity=".65"
          />
          <circle cx="46.2" cy="39.6" r=".8" fill="var(--art-sun)" opacity=".45" />
          <path d="M39 46Q44 50 50 45" fill="none" stroke="var(--art-mouth)" strokeWidth="1.4" />
          <path
            d="M42 50.3Q44.5 51.4 47 50.2"
            fill="none"
            stroke="var(--art-trunk)"
            strokeWidth=".6"
            opacity=".3"
          />
          <path
            d="M41 47Q45 49 48 47"
            stroke="var(--art-eye-white)"
            strokeWidth=".8"
            fill="none"
            opacity=".8"
          />
        </g>
        {freckles &&
          [32, 36, 52, 56].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={41 + (i % 2) * 1.6}
              width="1.6"
              height="1.6"
              fill={`color-mix(in oklab, ${skin} 62%, var(--art-trunk))`}
            />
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
          <g
            fill="none"
            stroke="color-mix(in oklab, var(--art-front) 45%, black)"
            strokeWidth={glasses === "fines" ? 1.3 : 1.9}
          >
            {glasses === "rondes" ? (
              <>
                <circle cx="36" cy="36" r="6" />
                <circle cx="52" cy="36" r="6" />
              </>
            ) : (
              <>
                <path d="M30 31H42V41H30ZM46 31H58V41H46Z" strokeLinejoin="round" />
              </>
            )}
            <path d="M42 35Q44 34 46 35M27 33L30 34M58 34L61 33" />
          </g>
        )}
        {accessory === "echarpe" && (
          <g
            fill="var(--art-sunset)"
            stroke="color-mix(in oklab, var(--art-sunset) 55%, var(--art-trunk))"
            strokeWidth=".8"
            strokeLinejoin="round"
          >
            <path d="M36 59L43 61L42 76L36 75Z" />
            <path d="M33 52Q44 59 56 52L57 58Q44 65 32 58Z" />
            <path d="M34 55.5Q44 62 56 55.5M36 71.5L42 72.5" fill="none" />
          </g>
        )}
        {accessory === "casque" && (
          <g
            fill="color-mix(in oklab, var(--art-front) 65%, var(--art-stone))"
            stroke="color-mix(in oklab, var(--art-front) 70%, black)"
            strokeWidth=".8"
          >
            <path d="M28 33Q27 12 44.5 12Q62 12 61 33" fill="none" strokeWidth="2.8" />
            <rect x="24.5" y="30" width="6" height="13" rx="2.5" />
            <rect x="58.5" y="30" width="6" height="13" rx="2.5" />
            <path d="M26.5 34V39M62.5 34V39" stroke="var(--art-copper)" strokeWidth="1.4" />
          </g>
        )}
        {accessory === "livre" && (
          <g>
            <rect
              x="62"
              y="84"
              width="13"
              height="15"
              rx="1"
              fill="color-mix(in oklab, var(--art-copper) 55%, var(--art-trunk))"
              stroke="color-mix(in oklab, var(--art-trunk) 70%, black)"
              strokeWidth=".8"
            />
            <rect x="63.4" y="85.4" width="2.2" height="12.2" fill="var(--art-eye-white)" />
            <path d="M68 89H72.5M68 92H72.5" stroke="var(--art-sun)" strokeWidth="1.2" />
          </g>
        )}
        {accessory === "lanterne" && (
          <g>
            <path
              d="M68 85V79Q72 74 76 79V85"
              fill="none"
              stroke="color-mix(in oklab, var(--art-front) 55%, var(--art-metal))"
              strokeWidth="1.5"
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
              fill="color-mix(in oklab, var(--art-front) 70%, var(--art-stone))"
              stroke="color-mix(in oklab, var(--art-front) 70%, black)"
              strokeWidth=".8"
            />
            <rect x="38" y="69.5" width="5" height="2.5" fill="var(--art-stone)" />
            <circle cx="45" cy="77" r="4" fill="var(--art-stone-light)" />
            <circle
              cx="45"
              cy="77"
              r="2.6"
              fill="color-mix(in oklab, var(--art-front) 80%, black)"
            />
            <circle cx="44" cy="76" r="1" fill="var(--art-mist)" />
          </g>
        )}
      </g>
      {accessory === "lanterne" && (
        <circle data-soft cx="72" cy="90" r="17" fill={`url(#${id}lamp)`} />
      )}
    </svg>
  );
}
