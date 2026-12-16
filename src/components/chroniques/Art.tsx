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
      <circle cx="485" cy="235" r="148" fill={`url(#${id}glow)`} />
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

export function TrialArt({ id }: { id: TrialId }) {
  return (
    <div className={`trial-art trial-art-${id}`} aria-hidden>
      <svg viewBox="0 0 220 110" shapeRendering="crispEdges">
        <path d="M0 100 30 57 58 78 94 31 140 62 173 30 220 58V110H0Z" fill="var(--art-distance)" />
        {id === "veille" && (
          <>
            <path d="M25 78 36 55 47 78ZM165 71 177 41 189 71Z" fill="var(--art-tree)" />
            <path d="M114 70 153 20 176 91Z" fill="var(--art-sun)" opacity=".2" />
            <path d="M57 70H90V48H82V38H65V48H57Z" fill="var(--art-stone)" />
            <rect x="67" y="56" width="13" height="17" fill="var(--art-sun)" />
          </>
        )}
        {id === "runes" &&
          [45, 82, 119, 156].map((x, i) => (
            <g key={i}>
              <rect x={x} y="24" width="27" height="57" fill="var(--art-stone)" />
              <path
                d={`M${x + 13} 37 ${x + 22} 52 ${x + 13} 66 ${x + 4} 52Z`}
                stroke="var(--art-sun)"
                strokeWidth="2"
                fill="none"
              />
            </g>
          ))}
        {id === "harmonie" &&
          [65, 110, 155].map((x, i) => (
            <g key={i}>
              <path d={`M${x} 0V92`} stroke="var(--art-spectral)" opacity=".4" />
              <rect x={x - 8} y={15 + i * 18} width="16" height="10" fill="var(--art-sun)" />
              <path d={`M${x - 14} 87H${x + 14}`} stroke="var(--art-sunset)" strokeWidth="4" />
            </g>
          ))}
        {id === "sanctuaire" && (
          <>
            <path d="M44 71 52 40 64 49 80 35 99 62 84 81H57Z" fill="var(--art-metal)" />
            <path d="M129 75 126 48 139 55 151 45 172 72 157 89Z" fill="var(--art-copper)" />
            <path d="M76 12 78 23 89 25 78 28 76 38 73 28 63 25 73 23Z" fill="var(--art-sun)" />
          </>
        )}
        {id === "arcanes" && (
          <>
            <path
              d="M110 20 160 48 110 91 60 48Z"
              fill="var(--art-cloth)"
              stroke="var(--art-sun)"
              strokeWidth="2"
            />
            <path
              d="M95 39Q110 27 123 41Q129 55 110 60V68M110 75V80"
              fill="none"
              stroke="var(--art-sun)"
              strokeWidth="3"
            />
          </>
        )}
        {id === "labyrinthe" && (
          <>
            <path
              d="M45 20H175V90H45ZM70 20V69H110V90M95 20V45H148V70H132M45 45H60M175 45H158"
              stroke="var(--art-stone-light)"
              strokeWidth="8"
              fill="none"
            />
            <rect x="109" y="53" width="7" height="9" fill="var(--art-sun)" />
          </>
        )}
      </svg>
    </div>
  );
}
