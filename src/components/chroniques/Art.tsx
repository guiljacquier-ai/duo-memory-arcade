import { useId } from "react";
import type { BossId, Hero, TrialId } from "@/lib/chroniques";
import { PixelHeroArt } from "./PixelHeroArt";
import { TRIAL_SCENES } from "./trial-scenes";
import atelierForest from "@/assets/atelier-forest-pixel.png.asset.json";

export function WorldArt({
  className = "",
  compact = false,
  cozy = false,
}: {
  className?: string;
  compact?: boolean;
  cozy?: boolean;
}) {
  const id = useId().replaceAll(":", "");
  if (cozy) {
    return (
      <img
        className={`world-art atelier-forest-art ${className}`}
        src={atelierForest.url}
        width={352}
        height={220}
        fetchPriority="high"
        alt="Clairière dorée en pixel-art, montagnes dans la brume, arche de pierre et lanterne au bord du chemin"
      />
    );
  }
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
        <linearGradient id={`${id}canopy`} x2=".4" y2="1">
          <stop stopColor="var(--art-leaf-light)" />
          <stop offset=".5" stopColor="var(--art-tree)" />
          <stop offset="1" stopColor="var(--art-front)" />
        </linearGradient>
        <linearGradient id={`${id}haze`} x2="0" y2="1">
          <stop stopColor="var(--art-mist)" stopOpacity="0" />
          <stop offset=".5" stopColor="var(--art-mist)" stopOpacity=".3" />
          <stop offset="1" stopColor="var(--art-mist)" stopOpacity="0" />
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
      {cozy && <rect y="240" width="800" height="150" fill={`url(#${id}haze)`} />}
      <path
        d={
          cozy
            ? "M483 364 Q496 358 520 364 Q469 405 449 437 Q477 465 535 487 Q614 548 658 620H236 Q305 551 377 490 Q348 465 360 441 Q395 400 483 364Z"
            : "M483 364 520 364 449 437 535 487 658 620H236L377 490 360 441Z"
        }
        fill={`url(#${id}path)`}
      />
      {cozy && (
        <g>
          <path
            d="M480 372 Q390 409 370 441 Q356 463 390 482 Q309 546 260 610M524 376 Q472 414 459 433 Q487 463 546 481 Q621 549 656 610"
            fill="none"
            stroke="var(--art-sun)"
            strokeWidth="5"
            opacity=".28"
          />
          {Array.from({ length: 22 }, (_, i) => {
            const y = 390 + i * 9,
              x = 445 + Math.sin(i * 1.7) * (12 + i * 2);
            return (
              <path
                key={i}
                d={`M${x} ${y}h${6 + i}l5 4h-${8 + i}Z`}
                fill={i % 2 ? "var(--art-mist)" : "var(--art-trunk)"}
                opacity=".24"
              />
            );
          })}
          <ellipse cx="438" cy="493" rx="110" ry="16" fill="var(--art-front)" opacity=".2" />
          <ellipse cx="478" cy="343" rx="82" ry="74" fill={`url(#${id}glow)`} />
        </g>
      )}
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
      <g fill={cozy ? `url(#${id}canopy)` : "var(--art-tree)"}>
        {[
          [-12, 160, 2.7],
          [97, 225, 1.9],
          [733, 203, 2.5],
          [638, 298, 1.25],
          [207, 319, 1.1],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path
              d={
                cozy
                  ? "M0-85 Q-11-72-15-58 Q-9-60-9-58 Q-25-45-29-32 Q-21-34-18-32 Q-38-15-45 0 Q-31-3-27 0 Q-49 14-60 32 Q-24 42 0 35 Q30 43 60 32 Q47 13 27 0 Q37 2 45 0 Q36-18 18-32 Q25-30 29-32 Q21-46 9-58 Q13-56 15-58 Q8-75 0-85Z"
                  : "M0-85 -15-58 -9-58 -29-32 -18-32 -45 0H-27L-60 32H60L27 0H45L18-32H29L9-58H15Z"
              }
            />
            <path d="M-4 20H5V86H-4Z" fill="var(--art-trunk)" />
            {cozy && (
              <path
                d="M-1 24V80M-22-22H-9M-36 13H-18M5-50H14M14-15H29M21 25H43"
                fill="none"
                stroke="var(--art-sun)"
                strokeWidth="2"
                opacity=".28"
              />
            )}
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
      {cozy && (
        <g>
          <g fill={`url(#${id}canopy)`}>
            <path d="M0 433 Q32 396 64 429 Q97 401 128 438 Q167 416 201 452 Q134 468 0 477Z" />
            <path d="M800 421 Q759 386 719 420 Q680 404 652 444 Q614 422 576 460 Q695 478 800 465Z" />
          </g>
          <g fill="none" stroke="var(--art-leaf-light)" strokeWidth="3" opacity=".5">
            <path d="M18 438 Q42 421 66 440M86 445 Q111 427 137 447M669 441 Q690 422 717 441M741 431 Q765 410 789 432" />
          </g>
          <g fill="var(--art-stone-light)" opacity=".35">
            <ellipse cx="373" cy="474" rx="10" ry="3" />
            <ellipse cx="503" cy="489" rx="15" ry="4" />
            <ellipse cx="406" cy="522" rx="18" ry="5" />
          </g>
          {Array.from({ length: 34 }, (_, i) => {
            const x = i % 2 ? 40 + ((i * 43) % 270) : 560 + ((i * 29) % 220);
            const y = 405 + ((i * 31) % 115);
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <path
                  d="M0 14 -7 2 -2 4 0-5 3 5 9 0 4 14Z"
                  fill={i % 3 ? "var(--art-leaf-light)" : "var(--art-emerald)"}
                  opacity=".65"
                />
                {i % 4 === 0 && (
                  <path d="M-3 1V-3H1V-6H5V-2H8V2H4V5H0V1Z" fill="var(--art-bloom)" />
                )}
              </g>
            );
          })}
          <g transform="translate(590 398)">
            <path d="M-5 8H6V49H-5Z" fill="var(--art-trunk)" />
            <path d="M-23 1H23L30 9 23 17H-23Z" fill="var(--art-copper)" />
            <path d="M-15 7H12M5 3 13 9 5 14" stroke="var(--art-sun)" strokeWidth="2" fill="none" />
          </g>
          <circle cx="485" cy="230" r="205" fill={`url(#${id}glow)`} opacity=".45" />
        </g>
      )}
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
  cozy = false,
}: {
  hero: Hero;
  size?: number;
  className?: string;
  cozy?: boolean;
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
  const long = ["longs", "milong", "tresses", "frange"].includes(cut);
  if (cozy) return <PixelHeroArt hero={hero} size={size} className={className} />;
  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 80 96"
      className={`hero-art ${className}`}
      role="img"
      aria-label={`Personnage de ${hero.name}`}
      shapeRendering={cozy ? "geometricPrecision" : "crispEdges"}
    >
      {cozy && (
        <defs>
          <linearGradient id={`${id}skin`} x2=".8" y2="1">
            <stop stopColor={skin} />
            <stop offset=".55" stopColor={skin} />
            <stop offset="1" stopColor="var(--art-copper)" stopOpacity=".55" />
          </linearGradient>
          <linearGradient id={`${id}coat`} x2="1" y2=".5">
            <stop stopColor={coat} />
            <stop offset=".5" stopColor={coat} />
            <stop offset="1" stopColor="var(--art-front)" stopOpacity=".8" />
          </linearGradient>
          <linearGradient id={`${id}heroLight`} x2="1" y2=".6">
            <stop stopColor="var(--art-sun)" stopOpacity=".32" />
            <stop offset=".45" stopColor="var(--art-sun)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--art-front)" stopOpacity=".18" />
          </linearGradient>
        </defs>
      )}
      <ellipse
        cx="40"
        cy="92"
        rx="25"
        ry={cozy ? 4 : 3}
        fill="var(--art-front)"
        opacity={cozy ? ".3" : ".6"}
      />
      {accessory === "sac" && <path d="M17 52H65V79H17Z" fill="var(--art-copper)" />}
      {["cape", "mage", "explorateur"].includes(outfit) && (
        <path
          d={
            cozy
              ? "M22 48 Q40 43 59 48 Q59 68 67 86 Q52 91 40 86 Q24 90 12 86 Q21 68 22 48Z"
              : "M22 48H59L67 86H12Z"
          }
          fill={cozy ? `url(#${id}coat)` : coat}
          opacity=".8"
        />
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
      <path
        d={
          cozy
            ? "M22 51 Q30 47 34 51 Q40 55 46 51 Q52 47 58 51 L59 77 Q40 80 21 77ZM16 55 Q19 51 23 54 L22 77H13 Q12 63 16 55ZM58 54 Q62 52 64 56 Q68 65 67 77H58Z"
            : "M22 50H58V77H22ZM16 55H23V77H13V62H16ZM58 55H64V62H67V77H58Z"
        }
        fill={cozy ? `url(#${id}coat)` : coat}
      />
      <path d="M13 76H23V82H13ZM58 76H67V82H58Z" fill={skin} />
      <path d="M34 43H46V53H34Z" fill={skin} />
      <path
        d={
          cozy
            ? "M28 16 Q40 11 52 16 Q60 20 60 28 Q64 27 63 36 Q63 42 59 43 Q57 50 51 53 Q40 59 29 53 Q22 49 21 43 Q17 43 17 35 Q16 28 21 28 Q21 20 28 16Z"
            : "M28 14H52V18H60V27H63V42H59V49H52V54H28V50H21V43H17V27H21V18H28Z"
        }
        fill={cozy ? `url(#${id}skin)` : skin}
      />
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
                      : cozy
                        ? "M27 14 Q40 8 53 14 Q61 18 62 30L56 29 L55 24 Q38 27 25 22L23 30H18 Q17 20 27 14Z"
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
      <path
        d={cozy ? "M34 46 Q40 51 46 46 Q43 52 38 50Z" : "M34 46H46V48H34Z"}
        fill="var(--art-mouth)"
      />
      {cozy && (
        <g>
          <ellipse cx="27" cy="42" rx="4" ry="2" fill="var(--art-coral)" opacity=".24" />
          <ellipse cx="53" cy="42" rx="4" ry="2" fill="var(--art-coral)" opacity=".24" />
          <path
            d="M28 16 Q40 11 52 16 Q60 20 60 28 Q64 27 63 36 Q63 42 59 43 Q57 50 51 53 Q40 59 29 53 Q22 49 21 43 Q17 43 17 35 Q16 28 21 28 Q21 20 28 16Z"
            fill={`url(#${id}heroLight)`}
          />
          <path
            d="M23 54V70M26 54H31M58 61V72"
            fill="none"
            stroke="var(--art-sun)"
            strokeWidth="2"
            opacity=".35"
          />
          <path
            d="M27 18 Q37 13 48 17M27 57 Q30 66 27 71M52 58 Q49 67 53 71"
            fill="none"
            stroke="var(--art-sun)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity=".25"
          />
        </g>
      )}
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
  const artId = useId().replaceAll(":", "");
  const coreGlow = `${artId}-core`;
  const bladeGlow = `${artId}-blade`;
  return (
    <svg
      viewBox="0 0 220 230"
      className={`boss-art ${hurt ? "art-hurt" : ""}`}
      role="img"
      aria-label={
        kind === "architecte"
          ? "Colosse runique d'obsidienne, au cœur de braises incandescentes"
          : "Duelliste spectral à la cape déchirée, entouré d'horloges astrales"
      }
      shapeRendering="crispEdges"
    >
      <defs>
        <radialGradient id={coreGlow}>
          <stop stopColor="var(--art-sun)" stopOpacity=".9" />
          <stop offset=".38" stopColor="var(--art-fire)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--art-fire)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={bladeGlow} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="var(--art-mist)" />
          <stop offset=".45" stopColor="var(--art-spectral-light)" />
          <stop offset="1" stopColor="var(--art-spectral)" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="216" rx="92" ry="10" fill="var(--art-front)" opacity=".7" />
      {kind === "architecte" ? (
        <>
          <ellipse cx="110" cy="111" rx="69" ry="76" fill={`url(#${coreGlow})`} opacity=".3" />
          <g fill="var(--art-fire)">
            <path d="M42 57H46V63H42ZM177 82H181V89H177ZM35 145H38V150H35ZM184 157H189V163H184Z" />
            <path d="M55 42H57V46H55ZM166 39H169V44H166ZM28 124H31V128H28Z" opacity=".65" />
          </g>
          <path
            d="M30 91 15 107 19 170 49 175 55 127 67 118M190 91 205 107 201 170 171 175 165 127 153 118"
            fill="var(--art-stone)"
          />
          <path
            d="M23 103 38 91 56 99 51 119 30 124ZM197 103 182 91 164 99 169 119 190 124Z"
            fill="var(--art-stone-light)"
            opacity=".62"
          />
          <path d="M67 54H153V62H174V135H157V164H63V135H46V62H67Z" fill="var(--art-stone)" />
          <path
            d="M55 68H78V82H67V130H55ZM165 68H142V82H153V130H165Z"
            fill="var(--art-front)"
            opacity=".42"
          />
          <path
            d="M72 150H99V207H61V184H68ZM123 150H150V184H158V207H121Z"
            fill="var(--art-stone)"
          />
          <path
            d="M62 197H98V207H58V202H62ZM122 197H158V202H162V207H122Z"
            fill="var(--art-front)"
          />
          <path d="M69 17H151V29H164V68H151V79H68V68H56V29H69Z" fill="var(--art-stone-light)" />
          <path d="M69 34H150V63H137V69H82V63H69Z" fill="var(--art-front)" />
          <path d="M60 24H73V18H87V24H101V14H119V24H133V18H147V24H160" fill="var(--art-stone)" />
          <g className="boss-core">
            <path d="M79 43H99V50H79ZM122 43H142V50H122Z" fill="var(--art-fire)" />
            <path d="M85 44H96V47H85ZM125 44H136V47H125Z" fill="var(--art-sun)" />
            <path
              d="M110 72 136 103 110 139 84 103Z"
              fill="var(--art-front)"
              stroke="var(--art-fire)"
              strokeWidth="2"
            />
            <path d="M110 81 128 104 110 129 93 104Z" fill="var(--art-fire)" />
            <path d="M110 88 121 104 110 119 100 104Z" fill="var(--art-sun)" />
            <path d="M110 94 115 104 110 112 105 104Z" fill="var(--art-eye-white)" />
          </g>
          <path
            d="M65 24 89 36M148 25 131 35M60 94 75 99 75 118M161 93 146 99 146 118M75 158 86 172 78 190M137 158 126 173 133 190"
            stroke="var(--art-fire)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M22 112 39 111 40 149M182 111 196 112 196 148M61 68H82M140 68H168M25 157H42M178 157H195"
            stroke="var(--art-stone-light)"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M50 83 57 88 50 93 43 88ZM170 83 177 88 170 93 163 88Z"
            fill="none"
            stroke="var(--art-sun)"
            strokeWidth="2"
            opacity=".65"
          />
        </>
      ) : (
        <>
          <g stroke="var(--art-spectral)" fill="none" opacity=".35">
            <circle cx="110" cy="111" r="86" />
            <path d="M110 20V29M110 193V202M19 111H28M192 111H201M45 46 52 53M168 169 175 176M175 46 168 53M52 169 45 176" />
          </g>
          {[
            { x: 31, y: 85, r: 30 },
            { x: 182, y: 63, r: 26 },
            { x: 42, y: 172, r: 18 },
          ].map(({ x, y, r }, i) => (
            <g key={i} stroke="var(--art-spectral-light)" fill="none" opacity=".62">
              <circle cx={x} cy={y} r={r} />
              <path
                d={`M${x} ${y - r + 4}V${y - r + 9}M${x} ${y + r - 9}V${y + r - 4}M${x - r + 4} ${y}H${x - r + 9}M${x + r - 9} ${y}H${x + r - 4}M${x} ${y - r + 10}V${y}L${x + 12} ${y + 5}`}
              />
              <rect x={x - 2} y={y - 2} width="4" height="4" fill="var(--art-sun)" stroke="none" />
            </g>
          ))}
          <path
            d="M92 61 65 88 35 182 62 165 48 211 86 187 102 216 119 190 143 216 137 177 174 198 154 126 136 69Z"
            fill="var(--art-spectral)"
            opacity=".52"
          />
          <path
            d="M92 65 69 92 44 182 68 163 58 207 90 186 103 213 119 189 139 214 135 174 166 194 151 129 135 72Z"
            fill="var(--art-cloth)"
          />
          <path
            d="M70 101 57 164 73 151 68 184 88 171M145 103 153 151 139 143 147 181 132 169"
            fill="none"
            stroke="var(--art-spectral-light)"
            strokeWidth="3"
            opacity=".62"
          />
          <path
            d="M96 24H130V31H142V50H150V77H139V88H91V80H77V61H84V33H96Z"
            fill="var(--art-cloth)"
          />
          <path
            d="M91 29H135M82 42H90M139 42H146"
            stroke="var(--art-spectral-light)"
            strokeWidth="3"
          />
          <path d="M96 43H130V48H137V69H126V76H101V69H90V48H96Z" fill="var(--art-front)" />
          <g className="boss-spectral-eyes">
            <path d="M99 53H109V57H99ZM120 53H130V57H120Z" fill="var(--art-spectral-light)" />
            <path d="M102 53H106V55H102ZM123 53H127V55H123Z" fill="var(--art-mist)" />
          </g>
          <path d="M90 88H134V130H91Z" fill="var(--art-cloth)" />
          <path
            d="M91 91 110 107 133 91M112 107V154M77 118 65 157M143 116 153 153"
            stroke="var(--art-spectral-light)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M86 88 65 101 55 130 70 136 94 108M134 88 161 102 173 122 163 133 138 106"
            fill="var(--art-cloth)"
          />
          <path
            d="M64 105 57 126 68 130M156 105 168 121 161 126"
            stroke="var(--art-spectral)"
            strokeWidth="4"
            fill="none"
          />
          <g className="boss-blade">
            <path d="M59 121 33 62 40 56 71 117Z" fill={`url(#${bladeGlow})`} />
            <path d="M40 63 62 115" stroke="var(--art-mist)" strokeWidth="2" />
            <path d="M34 61 38 52 43 57 40 64Z" fill="var(--art-sun)" />
          </g>
          <path d="M50 124 74 114" stroke="var(--art-metal)" strokeWidth="5" />
          <path d="M53 121 72 114" stroke="var(--art-sun)" strokeWidth="2" />
          <g className="boss-hourglass">
            <path
              d="M110 128 100 137 110 147 121 137Z"
              fill="var(--art-front)"
              stroke="var(--art-sun)"
              strokeWidth="2"
            />
            <path d="M105 134H115L110 139ZM110 141 115 144H105Z" fill="var(--art-sun)" />
          </g>
        </>
      )}
    </svg>
  );
}

/** Pixel-art vignette of a trial: each scene shows its own mechanic, never a repeated duo. */
export function TrialArt({ id, eager = false }: { id: TrialId; eager?: boolean }) {
  return (
    <div className={`trial-art trial-art-${id}`} aria-hidden="true">
      <img
        src={TRIAL_SCENES[id]}
        width={384}
        height={216}
        alt=""
        decoding="async"
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}
