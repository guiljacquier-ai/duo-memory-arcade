import { useId } from "react";
import type { BossId, Hero, TrialId } from "@/lib/chroniques";

export function WorldArt({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const id = useId().replaceAll(":", "");
  return (
    <svg
      className={`world-art ${className}`}
      viewBox={compact ? "0 100 800 420" : "0 0 800 620"}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Forêt crépusculaire, ruines anciennes et portail de lumière"
    >
      <defs>
        <linearGradient id={`${id}sky`} x2="0" y2="1">
          <stop stopColor="var(--art-sky)" />
          <stop offset=".58" stopColor="var(--art-sunset)" />
          <stop offset="1" stopColor="var(--art-mist)" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop stopColor="var(--art-sun)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--art-sun)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}path`} x2="0" y2="1">
          <stop stopColor="var(--art-sunset)" />
          <stop offset="1" stopColor="var(--art-copper)" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <rect width="800" height="620" fill={`url(#${id}sky)`} />
      {Array.from({ length: 35 }, (_, i) => (
        <rect
          key={i}
          x={(i * 137 + 31) % 800}
          y={(i * 47) % 190}
          width={i % 4 === 0 ? 3 : 1.5}
          height={i % 4 === 0 ? 3 : 1.5}
          fill="var(--art-sun)"
          opacity={0.25 + (i % 4) * 0.1}
        />
      ))}
      {[
        [70, 120, 1.2],
        [250, 80, 0.9],
        [610, 110, 1.3],
        [720, 170, 0.8],
      ].map(([x, y, k], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${k})`}
          d="M0 12H22V6H40V0H78V6H98V12H120V20H0Z"
          fill="var(--art-bloom)"
          opacity=".38"
        />
      ))}
      <circle cx="485" cy="235" r="148" fill={`url(#${id}glow)`} />
      <path
        d="M485 210 250 620H330ZM485 210 620 620H700ZM485 210 420 620H470Z"
        fill="var(--art-sun)"
        opacity=".07"
      />
      <circle cx="485" cy="210" r="57" fill="var(--art-sun)" />
      <path
        d="M0 295 60 267 110 281 200 205 278 269 330 242 407 280 530 170 592 222 680 197 800 270V620H0Z"
        fill="var(--art-mountain)"
      />
      <path
        d="M0 355 60 325 152 344 263 299 336 335 428 306 545 353 620 309 735 325 800 300V620H0Z"
        fill="var(--art-distance)"
      />
      <g fill="var(--art-far-tree)">
        {Array.from({ length: 23 }, (_, i) => {
          const x = i * 39 - 20,
            y = 270 + ((i * 23) % 70),
            s = 0.5 + (i % 5) * 0.11;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M0-65 -15-35 -10-35 -25-10 -17-10 -35 20H35L17-10H25L10-35H15Z" />
              <rect x="-4" y="15" width="8" height="40" />
            </g>
          );
        })}
      </g>
      <path d="M0 390 Q210 339 400 386 Q590 320 800 392V620H0Z" fill="var(--art-ground)" />
      <path
        d="M483 364 520 364 449 437 535 487 658 620H236L377 490 360 441Z"
        fill={`url(#${id}path)`}
      />
      <g transform="translate(450 268)">
        <path d="M-34 99V24H-27V10H-13V0H25V10H40V24H47V99H25V30H-13V99Z" fill="var(--art-stone)" />
        <path
          d="M-28 98V27H-21V16H-8V8H20V17H33V27H40V98"
          fill="none"
          stroke="var(--art-stone-light)"
          strokeWidth="5"
        />
        <path d="M-10 91V35H-3V25H15V35H23V91Z" fill="var(--art-sun)" opacity=".8" />
        <path
          d="M-35 43H-15M28 54H46M-32 73H-13M26 84H46"
          stroke="var(--art-ground)"
          strokeWidth="3"
        />
        <path d="M-17 28 0 13 24 27" stroke="var(--art-sun)" strokeWidth="2" fill="none" />
        <rect x="-63" y="81" width="21" height="23" fill="var(--art-stone)" />
        <rect x="56" y="90" width="30" height="15" fill="var(--art-stone)" />
      </g>
      <g fill="var(--art-tree)">
        {[
          [-12, 160, 2.7],
          [97, 225, 1.9],
          [733, 203, 2.5],
          [638, 298, 1.25],
          [207, 319, 1.1],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0-85 -15-58 -9-58 -29-32 -18-32 -45 0H-27L-60 32H60L27 0H45L18-32H29L9-58H15Z" />
            <path d="M-4 20H5V86H-4Z" fill="var(--art-trunk)" />
            <path
              d="M-32 4 -9 4M3-52 18-31M9 29 39 29"
              stroke="var(--art-leaf-light)"
              strokeWidth="3"
              opacity=".45"
            />
          </g>
        ))}
      </g>
      <path d="M0 430 Q180 400 330 452 L300 520 0 540Z" fill="var(--art-emerald)" opacity=".5" />
      <path
        d="M800 420 Q650 410 560 470 L600 540 800 520Z"
        fill="var(--art-emerald)"
        opacity=".45"
      />
      {Array.from({ length: 26 }, (_, i) => {
        const x = 20 + ((i * 97) % 760),
          y = 430 + ((i * 53) % 150);
        return (
          <g key={i}>
            <rect x={x + 1} y={y + 4} width="2" height="7" fill="var(--art-tree)" />
            <rect
              x={x}
              y={y}
              width="4"
              height="4"
              fill={
                i % 3 === 0
                  ? "var(--art-coral)"
                  : i % 3 === 1
                    ? "var(--art-sun)"
                    : "var(--art-bloom)"
              }
            />
          </g>
        );
      })}
      <g fill="var(--art-front)">
        <path d="M0 529 57 501 117 521 154 505 237 565 311 584 330 620H0Z" />
        <path d="M800 489 735 482 683 515 626 516 591 573 512 592 490 620H800Z" />
      </g>
      <g fill="var(--art-stone)">
        <path d="M73 465H102V435H119V418H139V470H171V490H68Z" />
        <path d="M681 411H704V397H721V446H745V457H674Z" />
      </g>
      <g fill="var(--art-sun)">
        {Array.from({ length: 21 }, (_, i) => (
          <rect
            key={i}
            x={100 + ((i * 83) % 610)}
            y={365 + ((i * 37) % 198)}
            width={i % 3 === 0 ? 4 : 2}
            height={i % 3 === 0 ? 4 : 2}
            opacity={0.3 + (i % 4) * 0.15}
          />
        ))}
      </g>
    </svg>
  );
}

export function HeroArt({
  hero,
  size = 140,
  className = "",
}: {
  hero: Hero;
  size?: number;
  className?: string;
}) {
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
  const long = ["longs", "milong", "tresses", "frange"].includes(cut);
  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 80 96"
      className={`hero-art ${className}`}
      role="img"
      aria-label={`Personnage de ${hero.name}`}
      shapeRendering="crispEdges"
    >
      <ellipse cx="40" cy="92" rx="25" ry="3" fill="var(--art-front)" opacity=".6" />
      {accessory === "sac" && <path d="M17 52H65V79H17Z" fill="var(--art-copper)" />}
      {["cape", "mage", "explorateur"].includes(outfit) && (
        <path d="M22 48H59L67 86H12Z" fill={coat} opacity=".8" />
      )}
      {long && (
        <path
          d={
            cut === "milong"
              ? "M19 23H61V53H56V58H24V53H19Z"
              : cut === "frange"
                ? "M19 23H61V48H56V53H24V48H19Z"
                : "M19 23H61V65H52V72H25V64H19Z"
          }
          fill={hair}
        />
      )}
      {cut === "queue" && <path d="M56 19H68V59H62V68H57Z" fill={hair} />}
      {cut === "chignon" && <path d="M32 3H48V6H52V17H28V7H32Z" fill={hair} />}
      <path d="M25 72H38V91H22V87H25ZM42 72H55V88H59V92H42Z" fill="var(--art-cloth)" />
      <path d="M22 87H38V94H19V91H22ZM42 88H59V91H62V94H42Z" fill="var(--art-trunk)" />
      <path d="M22 50H58V77H22ZM16 55H23V77H13V62H16ZM58 55H64V62H67V77H58Z" fill={coat} />
      <path d="M13 76H23V82H13ZM58 76H67V82H58Z" fill={skin} />
      <path d="M34 43H46V53H34Z" fill={skin} />
      <path d="M28 14H52V18H60V27H63V42H59V49H52V54H28V50H21V43H17V27H21V18H28Z" fill={skin} />
      <path d="M21 32H25V43H21ZM55 32H59V43H55Z" fill="var(--art-copper)" opacity=".28" />
      {cut !== "chauve" && (
        <>
          {cut === "rase" ? (
            <path d="M24 17H55V21H60V28H56V23H24V28H20V22H24Z" fill={hair} />
          ) : (
            <>
              <path
                d={
                  cut === "afro"
                    ? "M22 7H54V11H63V18H67V30H59V25H21V31H14V18H18V11H22Z"
                    : cut === "boucles"
                      ? "M27 10H49V14H58V19H64V29H58V25H49V22H43V25H34V22H28V27H18V20H22V14H27Z"
                      : "M27 12H53V16H59V22H62V30H56V24H23V30H18V22H22V16H27Z"
                }
                fill={hair}
              />
              {cut === "meche" && <path d="M24 21H54V26H43V31H30V35H25Z" fill={hair} />}{" "}
              {cut === "frange" && <path d="M20 23H60V31H20Z" fill={hair} />}{" "}
              {cut === "degrade" && (
                <path d="M18 25H23V35H18ZM56 25H61V35H56Z" fill={hair} opacity=".55" />
              )}
              {cut === "tresses" &&
                [20, 56].map((x) => (
                  <g key={x}>
                    <path d={`M${x} 30h5v7h-2v7h2v7h-2v7h2v7h-5Z`} fill={hair} />
                    <rect x={x} y="62" width="5" height="3" fill="var(--art-sun)" />
                  </g>
                ))}
            </>
          )}
        </>
      )}
      {eyes === "rieurs" ? (
        <path d="M27 34H34V36H27ZM46 34H53V36H46Z" fill={eyeColor} />
      ) : (
        <>
          <path d="M26 34H35V39H26ZM45 34H54V39H45Z" fill="var(--art-eye-white)" />
          <path
            d={
              eyes === "percants"
                ? "M28 35H34V38H28ZM46 35H52V38H46Z"
                : eyes === "ronds"
                  ? "M28 33H33V40H28ZM47 33H52V40H47Z"
                  : eyes === "doux"
                    ? "M28 36H34V39H28ZM46 36H52V39H46Z"
                    : "M29 34H34V39H29ZM46 34H51V39H46Z"
            }
            fill={eyeColor}
          />
          <path d="M30 34H32V36H30ZM47 34H49V36H47Z" fill="var(--art-eye-white)" />
        </>
      )}
      <path
        d={
          brows === "fronces"
            ? "M26 29H31V31H35V33H31V31H26ZM45 31H49V29H54V31H49V33H45Z"
            : brows === "arques"
              ? "M26 30V28H33V30H35V31H32V30ZM45 30H47V28H54V30Z"
              : "M26 29H35V31H26ZM45 29H54V31H45Z"
        }
        fill={hair}
        stroke={brows === "epais" ? hair : "none"}
        strokeWidth="1"
      />
      <path d="M39 39H42V43H38" fill="none" stroke="var(--art-copper)" opacity=".6" />
      <path d="M34 46H46V48H34Z" fill="var(--art-mouth)" />
      {freckles && (
        <path d="M26 41h2v2h-2Zm5 1h2v2h-2Zm17 0h2v2h-2Zm5-1h2v2h-2Z" fill="var(--art-copper)" />
      )}
      {facial !== "none" && (
        <>
          {["moustache", "barbe", "bouc"].includes(facial) && (
            <path d="M34 43H46V46H41V45H39V46H34Z" fill={hair} />
          )}{" "}
          {facial === "courte" && (
            <path
              d="M25 44V48H29V51H51V48H55V44H52V47H47V49H33V47H28V44Z"
              fill={hair}
              opacity=".65"
            />
          )}
          {facial === "barbe" && (
            <path
              d="M23 42H27V48H33V50H47V48H53V42H57V49H52V54H46V59H34V55H28V51H23Z"
              fill={hair}
            />
          )}{" "}
          {facial === "bouc" && <path d="M35 49H45V56H35Z" fill={hair} />}
        </>
      )}
      {glasses !== "none" && (
        <g stroke="var(--art-metal)" strokeWidth={glasses === "fines" ? 1 : 2} fill="none">
          {glasses === "rondes" ? (
            <>
              <circle cx="30" cy="36" r="7" />
              <circle cx="50" cy="36" r="7" />
            </>
          ) : (
            <>
              <rect x="23" y="30" width="14" height="11" />
              <rect x="43" y="30" width="14" height="11" />
            </>
          )}
          <path d="M37 34H43M18 32 23 34M57 34 62 32" />
        </g>
      )}
      {outfit === "cuir" && (
        <>
          <path
            d="M26 52 35 60 39 55M54 52 45 60 41 55"
            stroke="var(--art-sun)"
            strokeWidth="2"
            fill="none"
          />
          <path d="M40 57V77" stroke="var(--art-front)" strokeWidth="2" />
        </>
      )}
      {outfit === "pull" && (
        <path
          d="M26 62H54M26 68H54M26 74H54"
          stroke="var(--art-eye-white)"
          strokeWidth="2"
          opacity=".25"
        />
      )}
      {outfit === "armure" && (
        <>
          <path d="M24 53H56V69H48V73H32V69H24Z" fill="var(--art-metal)" opacity=".7" />
          <path d="M30 56H50V65H30Z" fill={coat} />
          <path d="M16 54H26V62H16ZM54 54H64V62H54Z" fill="var(--art-metal)" />
        </>
      )}
      {["explorateur", "voyageur"].includes(outfit) && (
        <>
          <path d="M27 61H34V68H27ZM46 61H53V68H46Z" fill="var(--art-trunk)" opacity=".5" />
          <path d="M40 54V77" stroke="var(--art-sun)" strokeWidth="2" />
        </>
      )}
      {outfit === "mage" && (
        <path d="M40 57 47 64 40 71 33 64Z" fill="none" stroke="var(--art-sun)" strokeWidth="2" />
      )}
      {outfit === "cape" && <path d="M23 52 36 59 33 77H20ZM57 52 44 59 47 77H60Z" fill={coat} />}
      <path d="M23 73H58V77H23Z" fill="var(--art-trunk)" />
      <rect x="37" y="73" width="6" height="5" fill="var(--art-sun)" />
      {accessory === "echarpe" && (
        <path d="M27 50H54V56H46V73H40V56H27Z" fill="var(--art-sunset)" />
      )}
      {accessory === "casque" && (
        <g fill="var(--art-cloth)">
          <path d="M17 32V17H22V12H58V17H63V32H59V21H54V17H26V21H21V32Z" />
          <rect x="15" y="31" width="7" height="13" />
          <rect x="58" y="31" width="7" height="13" />
        </g>
      )}
      {accessory === "livre" && (
        <>
          <rect x="57" y="69" width="14" height="18" fill="var(--art-copper)" />
          <path d="M61 71V85H68" stroke="var(--art-sun)" strokeWidth="2" fill="none" />
        </>
      )}
      {accessory === "lanterne" && (
        <>
          <path d="M64 76V70H72V76" stroke="var(--art-metal)" strokeWidth="2" fill="none" />
          <path d="M62 76H74V90H62Z" fill="var(--art-trunk)" />
          <rect x="65" y="79" width="6" height="8" fill="var(--art-sun)" />
        </>
      )}
      {accessory === "appareil" && (
        <>
          <path d="M28 52 39 66 52 52" stroke="var(--art-trunk)" strokeWidth="2" fill="none" />
          <rect x="31" y="64" width="19" height="12" fill="var(--art-cloth)" />
          <rect x="37" y="66" width="7" height="7" fill="var(--art-metal)" />
        </>
      )}
    </svg>
  );
}

export function BossArt({ kind, hurt = false }: { kind: BossId; hurt?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 230"
      className={`boss-art ${hurt ? "art-hurt" : ""}`}
      role="img"
      aria-label={
        kind === "architecte"
          ? "Colosse runique de pierre et de braises"
          : "Duelliste spectral aux horloges astrales"
      }
      shapeRendering="crispEdges"
    >
      <ellipse cx="110" cy="216" rx="92" ry="10" fill="var(--art-front)" opacity=".7" />
      {kind === "architecte" ? (
        <>
          <path
            d="M30 91 15 107 19 170 49 175 55 127 67 118M190 91 205 107 201 170 171 175 165 127 153 118"
            fill="var(--art-stone)"
          />
          <path d="M67 54H153V62H174V135H157V164H63V135H46V62H67Z" fill="var(--art-stone)" />
          <path
            d="M72 150H99V207H61V184H68ZM123 150H150V184H158V207H121Z"
            fill="var(--art-stone)"
          />
          <path d="M69 17H151V29H164V68H151V79H68V68H56V29H69Z" fill="var(--art-stone-light)" />
          <path d="M69 34H150V63H137V69H82V63H69Z" fill="var(--art-front)" />
          <path d="M79 43H99V50H79ZM122 43H142V50H122Z" fill="var(--art-fire)" />
          <path d="M110 72 136 103 110 139 84 103Z" fill="var(--art-front)" />
          <path d="M110 83 126 104 110 126 95 104Z" fill="var(--art-fire)" />
          <path d="M110 89 119 104 110 116 102 104Z" fill="var(--art-sun)" />
          <path
            d="M65 24 89 36M148 25 131 35M60 94 75 99 75 118M161 93 146 99 146 118M75 158 86 172 78 190M137 158 126 173 133 190"
            stroke="var(--art-fire)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M22 112 39 111 40 149M182 111 196 112 196 148M61 68H82M140 68H168"
            stroke="var(--art-stone-light)"
            strokeWidth="4"
            fill="none"
          />
        </>
      ) : (
        <>
          {[
            [31, 85, 30],
            [182, 63, 26],
            [42, 172, 18],
          ].map(([x, y, r], i) => (
            <g key={i} stroke="var(--art-spectral)" fill="none" opacity=".55">
              <circle cx={x} cy={y} r={r} />
              <path d={`M${x} ${(y ?? 0) - (r ?? 0) + 6}V${y}L${(x ?? 0) + 12} ${(y ?? 0) + 5}`} />
            </g>
          ))}
          <path
            d="M92 65 69 92 44 182 68 163 58 207 90 186 103 213 119 189 139 214 135 174 166 194 151 129 135 72Z"
            fill="var(--art-spectral)"
            opacity=".8"
          />
          <path
            d="M96 24H130V31H142V50H150V77H139V88H91V80H77V61H84V33H96Z"
            fill="var(--art-cloth)"
          />
          <path d="M96 43H130V48H137V69H126V76H101V69H90V48H96Z" fill="var(--art-front)" />
          <path d="M99 53H109V57H99ZM120 53H130V57H120Z" fill="var(--art-spectral-light)" />
          <path d="M90 88H134V130H91Z" fill="var(--art-cloth)" />
          <path
            d="M91 91 110 107 133 91M112 107V154"
            stroke="var(--art-spectral-light)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M86 88 65 101 55 130 70 136 94 108M134 88 161 102 173 122 163 133 138 106"
            fill="var(--art-cloth)"
          />
          <path d="M59 121 33 62 40 56 71 117Z" fill="var(--art-spectral-light)" />
          <path d="M50 124 74 114" stroke="var(--art-metal)" strokeWidth="5" />
          <path
            d="M110 128 100 137 110 147 121 137Z"
            fill="none"
            stroke="var(--art-sun)"
            strokeWidth="2"
          />
        </>
      )}
    </svg>
  );
}

const STARS = [
  [14, 9],
  [41, 20],
  [72, 7],
  [103, 16],
  [131, 6],
  [160, 19],
  [188, 9],
  [206, 26],
  [55, 33],
  [148, 34],
];
/** Colourful vignette of a trial; the duo stands in the scene when provided. */
export function TrialArt({ id, duo }: { id: TrialId; duo?: [Hero, Hero] }) {
  return (
    <div className={`trial-art trial-art-${id}`} aria-hidden>
      <svg viewBox="0 0 220 110" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
        {STARS.map(([x, y], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={i % 3 === 0 ? 2 : 1}
            height={i % 3 === 0 ? 2 : 1}
            fill="var(--art-sun)"
            opacity={0.45 + (i % 3) * 0.2}
          />
        ))}
        {id === "veille" && (
          <>
            <circle cx="176" cy="24" r="12" fill="var(--art-sun)" />
            <circle cx="176" cy="24" r="20" fill="var(--art-sun)" opacity=".18" />
            <path
              d="M0 78 22 60 40 72 66 50 92 70 120 54 150 72 180 58 220 74V110H0Z"
              fill="var(--art-far-tree)"
            />
            <path d="M0 84H220V110H0Z" fill="var(--art-ground)" />
            {[18, 150, 198].map((x, i) => (
              <g key={x} transform={`translate(${x} ${70 - i * 3})`}>
                <path d="M0-34 -9-16H-5L-14 0H14L5-16H9Z" fill="var(--art-tree)" />
                <path d="M-6-6H4M-2-20H5" stroke="var(--art-leaf-light)" strokeWidth="2" />
                <rect x="-2" y="0" width="4" height="14" fill="var(--art-trunk)" />
              </g>
            ))}
            <path d="M118 62 172 34 180 98Z" fill="var(--art-sun)" opacity=".28" />
            <rect x="110" y="56" width="10" height="12" fill="var(--art-coral)" />
            <rect x="112" y="50" width="6" height="6" fill="var(--art-stone-light)" />
            <path d="M58 84V58H66V48H86V58H94V84Z" fill="var(--art-stone)" />
            <path d="M58 58H94M66 48H86" stroke="var(--art-stone-light)" strokeWidth="2" />
            <rect x="70" y="64" width="12" height="20" fill="var(--art-sun)" />
            {[30, 36, 42, 128, 134, 186].map((x) => (
              <path
                key={x}
                d={`M${x} 92v-10m3 10v-13m3 13v-9`}
                stroke="var(--art-emerald)"
                strokeWidth="2"
              />
            ))}
            {[
              [48, 44],
              [104, 38],
              [140, 82],
              [204, 50],
            ].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="2" height="2" fill="var(--art-sun)" />
            ))}
          </>
        )}
        {id === "runes" && (
          <>
            <path d="M0 80 40 62 86 74 130 58 176 72 220 60V110H0Z" fill="var(--art-mountain)" />
            <path d="M0 90H220V110H0Z" fill="var(--art-ground)" />
            {[
              [40, "var(--art-sun)"],
              [80, "var(--art-coral)"],
              [120, "var(--art-emerald)"],
              [160, "var(--art-spectral-light)"],
            ].map(([x, color], i) => {
              const px = Number(x),
                top = 26 + (i % 2) * 6;
              return (
                <g key={i}>
                  <rect
                    x={px - 4}
                    y={top - 4}
                    width="36"
                    height="74"
                    fill={String(color)}
                    opacity=".14"
                  />
                  <path
                    d={`M${px} ${top + 6}H${px + 6}V${top}H${px + 22}V${top + 6}H${px + 28}V94H${px}Z`}
                    fill="var(--art-stone)"
                  />
                  <path
                    d={`M${px} ${top + 6}H${px + 6}V${top}H${px + 22}`}
                    stroke="var(--art-stone-light)"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d={`M${px + 14} ${top + 16} ${px + 23} ${top + 31} ${px + 14} ${top + 46} ${px + 5} ${top + 31}Z M${px + 14} ${top + 24}V${top + 38}`}
                    stroke={String(color)}
                    strokeWidth="2"
                    fill="none"
                  />
                </g>
              );
            })}
            {[
              [30, 40],
              [72, 22],
              [112, 44],
              [152, 20],
              [196, 46],
            ].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="3" height="3" fill="var(--art-sun)" opacity=".8" />
            ))}
          </>
        )}
        {id === "harmonie" && (
          <>
            <path
              d="M20 40 62 22 104 38 150 16 198 34"
              stroke="var(--art-spectral-light)"
              fill="none"
              opacity=".7"
            />
            {[
              [20, 40],
              [62, 22],
              [104, 38],
              [150, 16],
              [198, 34],
            ].map(([x, y], i) => (
              <rect
                key={i}
                x={(x ?? 0) - 2}
                y={(y ?? 0) - 2}
                width="5"
                height="5"
                fill="var(--art-sun)"
              />
            ))}
            {[
              [60, "var(--art-coral)"],
              [110, "var(--art-sun)"],
              [160, "var(--art-emerald)"],
            ].map(([x, color], i) => {
              const px = Number(x);
              return (
                <g key={i}>
                  <path
                    d={`M${px - 12} 0H${px + 12}L${px + 20} 110H${px - 20}Z`}
                    fill={String(color)}
                    opacity=".2"
                  />
                  <rect
                    x={px - 10}
                    y={30 + ((i * 23) % 40)}
                    width="20"
                    height="9"
                    fill={String(color)}
                  />
                  <rect
                    x={px - 10}
                    y={62 + ((i * 17) % 16)}
                    width="20"
                    height="9"
                    fill={String(color)}
                    opacity=".65"
                  />
                </g>
              );
            })}
            <path d="M24 94H196" stroke="var(--art-sun)" strokeWidth="3" />
            <path d="M24 98H196" stroke="var(--art-sun)" strokeWidth="2" opacity=".3" />
          </>
        )}
        {id === "sanctuaire" && (
          <>
            <circle cx="40" cy="26" r="13" fill="var(--art-sun)" />
            <circle cx="40" cy="26" r="22" fill="var(--art-sun)" opacity=".2" />
            <path d="M0 84 60 70 120 82 170 68 220 80V110H0Z" fill="var(--art-ground)" />
            <rect x="106" y="50" width="10" height="38" fill="var(--art-trunk)" />
            <path d="M84 52H138V40H146V22H132V10H92V22H78V40H84Z" fill="var(--art-emerald)" />
            <path d="M92 22H120M84 40H110" stroke="var(--art-leaf-light)" strokeWidth="3" />
            <g fill="var(--art-copper)">
              <path d="M40 92V78H44V72H48V78H56V72H60V78H64V92H58V86H46V92Z" />
              <rect x="64" y="80" width="10" height="5" />
            </g>
            <rect x="46" y="80" width="3" height="3" fill="var(--art-front)" />
            <g fill="var(--art-spectral-light)">
              <path d="M150 90V72H154V66H170V72H174V90Z" />
            </g>
            <path d="M155 74H160V79H155ZM164 74H169V79H164Z" fill="var(--art-sun)" />
            <path d="M160 81H164V84H160Z" fill="var(--art-coral)" />
            <g fill="var(--art-mist)">
              <path d="M188 96V86H192V80H204V86H208V96H202V92H194V96Z" />
              <path d="M192 80V72H194V78H202V72H204V80Z" />
            </g>
            {[
              [22, 96, "var(--art-coral)"],
              [84, 98, "var(--art-sun)"],
              [128, 94, "var(--art-coral)"],
              [178, 100, "var(--art-sun)"],
              [100, 102, "var(--art-bloom)"],
            ].map(([x, y, color], i) => (
              <g key={i}>
                <rect x={Number(x)} y={Number(y)} width="4" height="4" fill={String(color)} />
                <rect
                  x={Number(x) + 1}
                  y={Number(y) + 4}
                  width="2"
                  height="5"
                  fill="var(--art-tree)"
                />
              </g>
            ))}
          </>
        )}
        {id === "arcanes" && (
          <>
            <path d="M0 92H220V110H0Z" fill="var(--art-front)" opacity=".55" />
            <ellipse
              cx="110"
              cy="54"
              rx="70"
              ry="18"
              fill="none"
              stroke="var(--art-spectral-light)"
              opacity=".5"
            />
            <ellipse
              cx="110"
              cy="54"
              rx="46"
              ry="38"
              fill="none"
              stroke="var(--art-coral)"
              opacity=".45"
            />
            <path d="M110 14 152 52 110 96 68 52Z" fill="var(--art-cloth)" />
            <path
              d="M110 14 152 52 110 96 68 52Z"
              fill="none"
              stroke="var(--art-sun)"
              strokeWidth="2"
            />
            <path d="M110 14 124 52 110 96 96 52Z" fill="var(--art-spectral)" opacity=".6" />
            <path
              d="M98 42Q110 30 121 42Q126 54 110 59V66M110 74V79"
              fill="none"
              stroke="var(--art-sun)"
              strokeWidth="4"
            />
            {[30, 190].map((x) => (
              <g key={x}>
                <rect x={x - 4} y="70" width="8" height="24" fill="var(--art-mist)" />
                <path d={`M${x} 56 ${x + 5} 66 ${x} 70 ${x - 5} 66Z`} fill="var(--art-fire)" />
                <rect x={x - 1} y="62" width="3" height="5" fill="var(--art-sun)" />
                <circle cx={x} cy="64" r="14" fill="var(--art-fire)" opacity=".18" />
              </g>
            ))}
            {[
              [52, 26],
              [168, 30],
              [42, 52],
              [180, 58],
            ].map(([x, y], i) => (
              <path
                key={i}
                d={`M${x} ${(y ?? 0) - 4}l2 3 3 1-3 1-2 3-2-3-3-1 3-1Z`}
                fill="var(--art-sun)"
              />
            ))}
          </>
        )}
        {id === "labyrinthe" && (
          <>
            <rect x="34" y="12" width="152" height="88" fill="var(--art-front)" opacity=".5" />
            <circle cx="112" cy="58" r="34" fill="var(--art-sun)" opacity=".2" />
            <circle cx="112" cy="58" r="18" fill="var(--art-sun)" opacity=".25" />
            <path
              d="M38 16H182V96H38ZM64 16V70H104V96M90 16V42H146V70H128M38 44H52M182 44H164M146 70V84H164"
              stroke="var(--art-stone-light)"
              strokeWidth="7"
              fill="none"
            />
            <path d="M38 16H182" stroke="var(--art-mist)" strokeWidth="2" opacity=".6" />
            <rect x="109" y="52" width="6" height="10" fill="var(--art-trunk)" />
            <path d="M112 42 117 50 112 54 107 50Z" fill="var(--art-fire)" />
            {[
              [52, 30],
              [160, 30],
              [78, 84],
            ].map(([x, y], i) => (
              <path
                key={i}
                d={`M${x} ${(y ?? 0) - 6}l5 6-5 6-5-6Z`}
                fill="var(--art-coral)"
                stroke="var(--art-sun)"
              />
            ))}
            <path d="M166 78H178V94H166Z" fill="var(--art-emerald)" />
            <rect x="170" y="82" width="4" height="8" fill="var(--art-sun)" />
          </>
        )}
      </svg>
      {duo && (
        <div className="trial-duo">
          <HeroArt hero={duo[0]} size={30} />
          <HeroArt hero={duo[1]} size={30} />
        </div>
      )}
    </div>
  );
}
