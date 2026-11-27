'use client';

import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  CalendarCheck2,
  ChevronDown,
  Coins,
  FileText,
  Filter,
  Headphones,
  Info,
  Menu,
  PhoneCall,
  PlayCircle,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { PLATFORM_FEATURES, type AppPage, type PlatformTabId } from '../data/propilyContent';
import type { InfoTopic } from './Modals';

interface TrinityNavbarProps {
  currentPage?: AppPage;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
  onSelectModule: (tabId: PlatformTabId) => void;
  onOpenInfo: (topic: InfoTopic) => void;
  onOpenAiReceptionist?: () => void;
  onNavigatePage?: (page: AppPage) => void;
  onNavigateHomeSection?: (selector: string) => void;
}

const PAGE_HREFS: Record<AppPage, string> = {
  home: '/',
  'ai-receptionist': '/ai-receptionist',
  'trinity-ai': '/trinity-ai',
  pricing: '/pricing',
  'lead-capture': '/intelligent-lead-capture',
  'viewing-coordination': '/viewing-coordination',
  'lettings-compliance': '/lettings-compliance',
  'finance-accounting': '/automated-finance',
  'two-way-portals': '/two-way-portals',
  'market-insights': '/reporting-market-insights',
  contact: '/contact',
  about: '/about',
  blog: '/blog',
  login: '/login',
};

type DesktopDropdown = 'product' | 'resources' | 'company' | null;

const CORE_AI_ITEMS: {
  id: 'ai-receptionist' | 'trinity-ai';
  title: string;
  subtitle: string;
  href: string;
  icon: typeof Headphones;
}[] = [
  {
    id: 'ai-receptionist',
    title: '24/7 AI Receptionist',
    subtitle: 'Instant voice, WhatsApp & portal enquiry handling',
    href: '/ai-receptionist',
    icon: Headphones,
  },
  {
    id: 'trinity-ai',
    title: 'Trinity AI',
    subtitle: 'Internal AI assistant for negotiators & property managers',
    href: '/trinity-ai',
    icon: Sparkles,
  },
];

function getFeatureIcon(id: PlatformTabId) {
  switch (id) {
    case 'lead-capture':
      return Filter;
    case 'viewing-coordination':
      return CalendarCheck2;
    case 'lettings-compliance':
      return FileText;
    case 'finance-accounting':
      return Coins;
    case 'two-way-portals':
      return Users;
    case 'market-insights':
      return BarChart3;
  }
}

function PropilyDarkLogo() {
  const uid = useId().replace(/:/g, '');
  const ribbonId = `propily-dark-ribbon-${uid}`;
  const stemId = `propily-dark-stem-${uid}`;
  const dotId = `propily-dark-dot-${uid}`;
  const clipId = `propily-dark-clip-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1080 354"
      className="h-7 w-auto sm:h-[32px]"
      aria-label="Propily"
    >
      <defs>
        <linearGradient id={ribbonId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop stopColor="#9BE9CA" />
          <stop offset=".45" stopColor="#49FCA6" />
          <stop offset="1" stopColor="#16C784" />
        </linearGradient>
        <linearGradient id={stemId} x1="0%" y1="100%" x2="65%" y2="0%">
          <stop stopColor="#16C784" />
          <stop offset=".6" stopColor="#129E69" />
          <stop offset="1" stopColor="#49FCA6" />
        </linearGradient>
        <radialGradient id={dotId}>
          <stop stopColor="#DDFDF0" />
          <stop offset="1" stopColor="#49FCA6" />
        </radialGradient>
        <clipPath id={clipId}>
          <path
            d="M6 278V119C6 56 56 6 120 6C182 6 233 56 233 118C233 179 184 221 123 221C106 221 91 218 79 212V230C79 261 57 283 27 283H13Q6 283 6 278Z M164 117A44 44 0 1 0 76 117A44 44 0 1 0 164 117Z M290 199A33 33 0 1 0 224 199A33 33 0 1 0 290 199Z"
            clipRule="evenodd"
          />
        </clipPath>
      </defs>
      <g transform="translate(32 32)">
        <g clipPath={`url(#${clipId})`}>
          <rect width="295" height="290" fill={`url(#${ribbonId})`} />
          <path
            fill={`url(#${stemId})`}
            d="M0 290V85Q5 16 80 0Q132 14 153 59Q168 97 125 134Q102 147 79 145V245Q66 285 0 290Z"
          />
          <circle cx="257" cy="199" r="38" fill={`url(#${dotId})`} />
        </g>
      </g>
      <g transform="translate(390 52)">
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          d="M442.5 19.0Q444 18 447.5 18.0Q451 18 454.0 18.5Q457 19 459.5 20.0Q462 21 464.0 22.5Q466 24 467.5 26.0Q469 28 470.0 30.5Q471 33 471.5 36.0Q472 39 471.5 42.0Q471 45 470.5 48.0Q470 51 468.5 53.0Q467 55 465.0 56.5Q463 58 461.0 59.5Q459 61 456.0 61.5Q453 62 450.0 62.5Q447 63 444.5 62.0Q442 61 439.5 60.0Q437 59 435.0 57.5Q433 56 431.5 54.0Q430 52 429.0 49.5Q428 47 427.5 44.0Q427 41 427.5 38.0Q428 35 429.0 32.5Q430 30 431.5 28.0Q433 26 434.5 24.0Q436 22 438.5 21.0Q441 20 442.5 19.0Z M483.0 19.0Q484 18 487.5 18.0Q491 18 494.5 18.0Q498 18 501.5 18.0Q505 18 507.5 19.0Q510 20 511.5 22.0Q513 24 513.5 27.0Q514 30 514.0 33.5Q514 37 514.0 40.5Q514 44 514.0 47.5Q514 51 514.0 54.5Q514 58 514.0 61.5Q514 65 514.0 68.5Q514 72 514.0 75.5Q514 79 514.0 82.5Q514 86 514.0 89.5Q514 93 514.0 96.5Q514 100 514.0 103.5Q514 107 514.0 110.5Q514 114 514.0 117.5Q514 121 514.0 124.5Q514 128 514.0 131.5Q514 135 515.0 137.5Q516 140 517.5 142.0Q519 144 521.0 145.5Q523 147 523.5 150.0Q524 153 524.0 156.5Q524 160 524.0 163.5Q524 167 523.0 169.5Q522 172 520.0 173.5Q518 175 515.5 176.0Q513 177 509.5 177.0Q506 177 503.5 176.0Q501 175 498.5 174.0Q496 173 494.0 171.5Q492 170 490.0 168.5Q488 167 486.5 165.0Q485 163 484.0 160.5Q483 158 481.5 156.0Q480 154 479.5 151.0Q479 148 478.5 145.0Q478 142 478.0 138.5Q478 135 478.0 131.5Q478 128 478.0 124.5Q478 121 478.0 117.5Q478 114 478.0 110.5Q478 107 478.0 103.5Q478 100 478.0 96.5Q478 93 478.0 89.5Q478 86 478.0 82.5Q478 79 478.0 75.5Q478 72 478.0 68.5Q478 65 478.0 61.5Q478 58 478.0 54.5Q478 51 478.0 47.5Q478 44 478.0 40.5Q478 37 478.0 33.5Q478 30 478.5 27.0Q479 24 480.5 22.0Q482 20 483.0 19.0Z M62.5 67.5Q63 67 66.5 67.0Q70 67 73.0 67.5Q76 68 79.0 68.5Q82 69 85.0 69.5Q88 70 90.5 71.0Q93 72 95.0 73.5Q97 75 99.5 76.0Q102 77 104.0 78.5Q106 80 107.5 82.0Q109 84 111.0 85.5Q113 87 114.0 89.5Q115 92 116.5 94.0Q118 96 119.5 98.0Q121 100 121.5 103.0Q122 106 123.0 108.5Q124 111 124.5 114.0Q125 117 125.0 120.5Q125 124 125.0 127.5Q125 131 124.5 134.0Q124 137 123.0 139.5Q122 142 121.0 144.5Q120 147 119.0 149.5Q118 152 116.5 154.0Q115 156 113.5 158.0Q112 160 110.0 161.5Q108 163 106.5 165.0Q105 167 102.5 168.0Q100 169 98.0 170.5Q96 172 93.5 173.0Q91 174 88.5 175.0Q86 176 83.0 176.5Q80 177 77.0 177.5Q74 178 71.0 178.5Q68 179 65.0 178.5Q62 178 59.0 177.5Q56 177 53.5 176.0Q51 175 50.0 177.5Q49 180 49.0 183.5Q49 187 49.0 190.5Q49 194 49.0 197.5Q49 201 48.5 204.0Q48 207 47.5 210.0Q47 213 45.5 215.0Q44 217 42.5 219.0Q41 221 38.5 222.0Q36 223 33.5 224.0Q31 225 27.5 225.0Q24 225 21.5 224.0Q19 223 17.0 221.5Q15 220 14.0 217.5Q13 215 13.0 211.5Q13 208 13.0 204.5Q13 201 13.0 197.5Q13 194 13.0 190.5Q13 187 13.0 183.5Q13 180 13.0 176.5Q13 173 13.0 169.5Q13 166 13.0 162.5Q13 159 13.0 155.5Q13 152 13.0 148.5Q13 145 13.0 141.5Q13 138 13.0 134.5Q13 131 13.0 127.5Q13 124 13.0 120.5Q13 117 13.5 114.0Q14 111 15.0 108.5Q16 106 17.0 103.5Q18 101 19.0 98.5Q20 96 21.5 94.0Q23 92 24.5 90.0Q26 88 27.5 86.0Q29 84 31.0 82.5Q33 81 34.5 79.0Q36 77 38.5 76.0Q41 75 43.0 73.5Q45 72 47.5 71.0Q50 70 53.0 69.5Q56 69 59.0 68.5Q62 68 62.5 67.5Z M245.0 67.5Q246 67 249.5 67.0Q253 67 256.0 67.5Q259 68 262.0 68.5Q265 69 268.0 69.5Q271 70 273.0 71.5Q275 73 277.5 74.0Q280 75 282.0 76.5Q284 78 286.0 79.5Q288 81 290.0 82.5Q292 84 293.5 86.0Q295 88 296.5 90.0Q298 92 299.5 94.0Q301 96 302.0 98.5Q303 101 304.0 103.5Q305 106 305.5 109.0Q306 112 306.5 115.0Q307 118 307.5 121.0Q308 124 307.5 127.0Q307 130 306.5 133.0Q306 136 305.0 138.5Q304 141 303.0 143.5Q302 146 301.0 148.5Q300 151 298.5 153.0Q297 155 295.5 157.0Q294 159 292.5 161.0Q291 163 289.0 164.5Q287 166 285.0 167.5Q283 169 281.0 170.5Q279 172 276.5 173.0Q274 174 271.5 175.0Q269 176 266.0 176.5Q263 177 260.0 177.5Q257 178 253.5 178.0Q250 178 246.5 178.0Q243 178 240.0 177.5Q237 177 234.5 176.0Q232 175 229.5 174.0Q227 173 225.0 171.5Q223 170 221.0 168.5Q219 167 217.0 165.5Q215 164 213.0 162.5Q211 161 209.5 159.0Q208 157 206.5 155.0Q205 153 204.0 150.5Q203 148 202.0 145.5Q201 143 200.0 140.5Q199 138 198.5 135.0Q198 132 197.5 129.0Q197 126 197.0 122.5Q197 119 197.5 116.0Q198 113 198.5 110.0Q199 107 200.0 104.5Q201 102 202.0 99.5Q203 97 204.0 94.5Q205 92 206.5 90.0Q208 88 210.0 86.5Q212 85 213.5 83.0Q215 81 217.0 79.5Q219 78 221.0 76.5Q223 75 225.5 74.0Q228 73 230.5 72.0Q233 71 235.5 70.0Q238 69 241.0 68.5Q244 68 245.0 67.5Z M360.0 67.5Q362 67 365.5 67.0Q369 67 372.5 67.0Q376 67 378.5 68.0Q381 69 384.0 69.5Q387 70 389.5 71.0Q392 72 394.5 73.0Q397 74 399.0 75.5Q401 77 403.0 78.5Q405 80 407.0 81.5Q409 83 410.5 85.0Q412 87 413.5 89.0Q415 91 416.5 93.0Q418 95 419.0 97.5Q420 100 421.0 102.5Q422 105 422.5 108.0Q423 111 424.0 113.5Q425 116 425.0 119.5Q425 123 425.0 126.5Q425 130 424.5 133.0Q424 136 423.0 138.5Q422 141 421.0 143.5Q420 146 419.0 148.5Q418 151 416.5 153.0Q415 155 413.5 157.0Q412 159 410.5 161.0Q409 163 407.0 164.5Q405 166 403.0 167.5Q401 169 398.5 170.0Q396 171 394.0 172.5Q392 174 389.5 175.0Q387 176 384.0 176.5Q381 177 378.0 177.5Q375 178 371.5 178.0Q368 178 364.5 178.0Q361 178 358.0 177.5Q355 177 352.5 176.0Q350 175 349.5 178.0Q349 181 349.0 184.5Q349 188 349.0 191.5Q349 195 349.0 198.5Q349 202 348.5 205.0Q348 208 347.5 211.0Q347 214 345.5 216.0Q344 218 342.0 219.5Q340 221 338.0 222.5Q336 224 333.0 224.5Q330 225 327.0 224.5Q324 224 321.5 223.0Q319 222 317.0 220.5Q315 219 314.5 216.0Q314 213 314.0 209.5Q314 206 314.0 202.5Q314 199 314.0 195.5Q314 192 314.0 188.5Q314 185 314.0 181.5Q314 178 314.0 174.5Q314 171 314.0 167.5Q314 164 314.0 160.5Q314 157 314.0 153.5Q314 150 314.0 146.5Q314 143 314.0 139.5Q314 136 314.0 132.5Q314 129 314.0 125.5Q314 122 314.0 118.5Q314 115 314.5 112.0Q315 109 316.0 106.5Q317 104 318.0 101.5Q319 99 320.0 96.5Q321 94 322.5 92.0Q324 90 325.5 88.0Q327 86 329.0 84.5Q331 83 332.5 81.0Q334 79 336.0 77.5Q338 76 340.5 75.0Q343 74 345.5 73.0Q348 72 350.5 71.0Q353 70 355.5 69.0Q358 68 360.0 67.5Z M173.5 70.5Q174 70 177.5 70.0Q181 70 184.5 70.0Q188 70 190.0 71.5Q192 73 193.0 75.5Q194 78 194.0 81.5Q194 85 194.0 88.5Q194 92 194.0 95.5Q194 99 192.5 101.0Q191 103 188.5 104.0Q186 105 183.0 105.5Q180 106 177.5 107.0Q175 108 173.0 109.5Q171 111 170.0 113.5Q169 116 168.5 119.0Q168 122 168.0 125.5Q168 129 168.0 132.5Q168 136 168.0 139.5Q168 143 168.0 146.5Q168 150 168.0 153.5Q168 157 167.5 160.0Q167 163 166.0 165.5Q165 168 163.5 170.0Q162 172 160.0 173.5Q158 175 155.5 176.0Q153 177 149.5 177.0Q146 177 143.5 176.0Q141 175 139.0 173.5Q137 172 135.5 170.0Q134 168 133.0 165.5Q132 163 132.0 159.5Q132 156 132.0 152.5Q132 149 132.0 145.5Q132 142 132.0 138.5Q132 135 132.0 131.5Q132 128 132.0 124.5Q132 121 132.5 118.0Q133 115 133.5 112.0Q134 109 134.5 106.0Q135 103 136.0 100.5Q137 98 138.0 95.5Q139 93 140.5 91.0Q142 89 143.5 87.0Q145 85 147.0 83.5Q149 82 151.0 80.5Q153 79 155.0 77.5Q157 76 159.5 75.0Q162 74 164.5 73.0Q167 72 170.0 71.5Q173 71 173.5 70.5Z M440.0 72.0Q441 71 444.5 71.0Q448 71 451.5 71.0Q455 71 458.0 71.5Q461 72 463.0 73.5Q465 75 466.0 77.5Q467 80 467.5 83.0Q468 86 468.0 89.5Q468 93 468.0 96.5Q468 100 468.0 103.5Q468 107 468.0 110.5Q468 114 468.0 117.5Q468 121 468.0 124.5Q468 128 468.0 131.5Q468 135 468.0 138.5Q468 142 468.0 145.5Q468 149 468.0 152.5Q468 156 468.0 159.5Q468 163 467.0 165.5Q466 168 464.5 170.0Q463 172 461.0 173.5Q459 175 456.5 176.0Q454 177 450.5 177.0Q447 177 444.0 176.5Q441 176 439.0 174.5Q437 173 435.5 171.0Q434 169 433.0 166.5Q432 164 432.0 160.5Q432 157 432.0 153.5Q432 150 432.0 146.5Q432 143 432.0 139.5Q432 136 432.0 132.5Q432 129 432.0 125.5Q432 122 432.0 118.5Q432 115 432.0 111.5Q432 108 432.0 104.5Q432 101 432.0 97.5Q432 94 432.0 90.5Q432 87 432.0 83.5Q432 80 433.5 78.0Q435 76 437.0 74.5Q439 73 440.0 72.0Z M527.5 72.0Q528 71 531.5 71.0Q535 71 538.5 71.0Q542 71 545.5 71.0Q549 71 552.5 71.0Q556 71 559.0 71.5Q562 72 563.5 74.0Q565 76 566.0 78.5Q567 81 568.0 83.5Q569 86 570.0 88.5Q571 91 572.0 93.5Q573 96 574.0 98.5Q575 101 576.0 103.5Q577 106 578.0 108.5Q579 111 580.0 113.5Q581 116 582.0 118.5Q583 121 584.5 120.0Q586 119 587.0 116.5Q588 114 589.0 111.5Q590 109 590.5 106.0Q591 103 592.0 100.5Q593 98 594.0 95.5Q595 93 596.0 90.5Q597 88 598.0 85.5Q599 83 600.0 80.5Q601 78 602.5 76.0Q604 74 606.0 72.5Q608 71 611.5 71.0Q615 71 618.5 71.0Q622 71 625.5 71.0Q629 71 632.5 71.0Q636 71 637.5 73.0Q639 75 638.5 78.0Q638 81 637.0 83.5Q636 86 635.0 88.5Q634 91 633.0 93.5Q632 96 631.0 98.5Q630 101 629.0 103.5Q628 106 627.0 108.5Q626 111 625.0 113.5Q624 116 623.0 118.5Q622 121 621.0 123.5Q620 126 619.0 128.5Q618 131 617.0 133.5Q616 136 615.0 138.5Q614 141 613.0 143.5Q612 146 611.0 148.5Q610 151 609.0 153.5Q608 156 607.0 158.5Q606 161 605.0 163.5Q604 166 603.0 168.5Q602 171 601.0 173.5Q600 176 599.0 178.5Q598 181 597.0 183.5Q596 186 594.5 188.0Q593 190 591.5 192.0Q590 194 589.0 196.5Q588 199 586.0 200.5Q584 202 582.5 204.0Q581 206 579.5 208.0Q578 210 576.0 211.5Q574 213 572.0 214.5Q570 216 568.0 217.5Q566 219 563.5 220.0Q561 221 558.5 222.0Q556 223 553.5 224.0Q551 225 548.0 225.5Q545 226 541.5 226.0Q538 226 534.5 226.0Q531 226 528.5 225.0Q526 224 524.5 222.0Q523 220 521.5 218.0Q520 216 519.5 213.0Q519 210 519.5 207.0Q520 204 521.0 201.5Q522 199 524.0 197.5Q526 196 528.0 194.5Q530 193 533.0 192.5Q536 192 539.0 191.5Q542 191 544.5 190.0Q547 189 549.0 187.5Q551 186 553.0 184.5Q555 183 556.5 181.0Q558 179 559.0 176.5Q560 174 561.0 171.5Q562 169 561.0 166.5Q560 164 559.0 161.5Q558 159 557.0 156.5Q556 154 555.0 151.5Q554 149 553.0 146.5Q552 144 551.0 141.5Q550 139 549.0 136.5Q548 134 547.0 131.5Q546 129 545.0 126.5Q544 124 543.0 121.5Q542 119 541.0 116.5Q540 114 539.0 111.5Q538 109 537.0 106.5Q536 104 535.0 101.5Q534 99 533.0 96.5Q532 94 531.0 91.5Q530 89 529.0 86.5Q528 84 527.0 81.5Q526 79 526.5 76.0Q527 73 527.5 72.0Z M69.5 102.0Q68 102 65.5 103.0Q63 104 60.5 105.0Q58 106 56.0 107.5Q54 109 52.5 111.0Q51 113 50.0 115.5Q49 118 49.0 121.5Q49 125 49.5 128.0Q50 131 51.5 133.0Q53 135 54.5 137.0Q56 139 58.5 140.0Q61 141 63.5 142.0Q66 143 69.5 143.0Q73 143 75.5 142.0Q78 141 80.5 140.0Q83 139 84.5 137.0Q86 135 87.5 133.0Q89 131 89.5 128.0Q90 125 89.5 122.0Q89 119 88.5 116.0Q88 113 86.5 111.0Q85 109 83.0 107.5Q81 106 78.5 105.0Q76 104 73.5 103.0Q71 102 69.5 102.0Z M251.5 102.0Q250 102 247.5 103.0Q245 104 242.5 105.0Q240 106 238.5 108.0Q237 110 235.5 112.0Q234 114 233.0 116.5Q232 119 232.0 122.5Q232 126 233.0 128.5Q234 131 235.0 133.5Q236 136 238.0 137.5Q240 139 242.0 140.5Q244 142 247.0 142.5Q250 143 253.5 143.0Q257 143 259.5 142.0Q262 141 264.0 139.5Q266 138 267.5 136.0Q269 134 270.5 132.0Q272 130 272.5 127.0Q273 124 272.5 121.0Q272 118 271.0 115.5Q270 113 268.5 111.0Q267 109 265.0 107.5Q263 106 261.0 104.5Q259 103 256.0 102.5Q253 102 251.5 102.0Z M369.5 102.0Q368 102 365.5 103.0Q363 104 360.5 105.0Q358 106 356.0 107.5Q354 109 352.5 111.0Q351 113 350.5 116.0Q350 119 349.5 122.0Q349 125 349.5 128.0Q350 131 351.5 133.0Q353 135 354.5 137.0Q356 139 358.5 140.0Q361 141 363.5 142.0Q366 143 369.5 143.0Q373 143 375.5 142.0Q378 141 380.5 140.0Q383 139 384.5 137.0Q386 135 387.5 133.0Q389 131 389.5 128.0Q390 125 390.0 121.5Q390 118 389.0 115.5Q388 113 386.5 111.0Q385 109 383.0 107.5Q381 106 378.5 105.0Q376 104 373.5 103.0Q371 102 369.5 102.0Z"
        />
      </g>
    </svg>
  );
}

export default function TrinityNavbar({
  currentPage = 'trinity-ai',
  onOpenDemo,
  onOpenLogin,
  onSelectModule,
  onOpenInfo,
  onOpenAiReceptionist,
  onNavigatePage,
  onNavigateHomeSection,
}: TrinityNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DesktopDropdown>(null);
  const [activeDropdown, setActiveDropdown] = useState<DesktopDropdown>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (menu: DesktopDropdown) => {
    clearCloseTimer();
    setActiveDropdown(menu);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
    }, 220);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const goHome = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage('home');
      return;
    }
    if (onNavigateHomeSection) {
      onNavigateHomeSection('#top');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAiItemPick = (item: (typeof CORE_AI_ITEMS)[number]) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage(item.id);
      return;
    }
    if (item.id === 'ai-receptionist' && onOpenAiReceptionist) {
      onOpenAiReceptionist();
    }
  };

  const handleFeaturePick = (tabId: PlatformTabId) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage(tabId);
      return;
    }
    onSelectModule(tabId);
  };

  const handlePricingPick = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage('pricing');
      return;
    }
    onOpenInfo('pricing');
  };

  const handlePagePick = (page: AppPage, fallbackTopic?: InfoTopic) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage(page);
      return;
    }
    if (fallbackTopic) {
      onOpenInfo(fallbackTopic);
    } else if (page === 'contact') {
      onOpenDemo();
    }
  };

  const handleInfoPick = (topic: InfoTopic) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    onOpenInfo(topic);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-white/10 bg-[#020A07]/95 text-white backdrop-blur-md shadow-[0_6px_28px_rgba(0,0,0,0.45)]"
    >
      <div className="relative mx-auto flex max-w-[1340px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left Group: Dark-Mode Brand Logo + Primary Navigation */}
        <div className="flex items-center gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
            aria-label="Propily home"
            className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49FCA6]"
          >
            <PropilyDarkLogo />
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 text-[14.5px] font-semibold text-white/90 md:flex"
          >
            {/* 1. Product */}
            <div onMouseEnter={() => openMenu('product')} onMouseLeave={scheduleClose}>
              <button
                type="button"
                aria-expanded={activeDropdown === 'product'}
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'product' ? null : 'product'))
                }
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49FCA6] ${
                  activeDropdown === 'product' || currentPage === 'trinity-ai'
                    ? 'text-[#49FCA6]'
                    : 'text-white/90'
                }`}
              >
                <span>Product</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    activeDropdown === 'product' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* 2. Pricing */}
            <a
              href={PAGE_HREFS.pricing}
              onClick={(e) => {
                e.preventDefault();
                handlePricingPick();
              }}
              onMouseEnter={() => setActiveDropdown(null)}
              className="shrink-0 whitespace-nowrap py-1 text-white/90 transition-colors duration-150 hover:text-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49FCA6]"
            >
              Pricing
            </a>

            {/* 3. Resources */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('resources')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'resources'}
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'resources' ? null : 'resources'))
                }
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49FCA6] ${
                  activeDropdown === 'resources' ? 'text-[#49FCA6]' : 'text-white/90'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    activeDropdown === 'resources' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeDropdown === 'resources' && (
                <div className="absolute left-0 top-full z-50 w-[330px] pt-3">
                  <div className="divide-y divide-white/10 rounded-[3px] border border-[#16C784]/35 bg-[#061811] px-2.5 py-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.75)]">
                    <a
                      href={PAGE_HREFS.blog}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePagePick('blog', 'blog');
                      }}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E]"
                    >
                      <BookOpen
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-white">Blog</p>
                        <p className="mt-0.5 text-xs font-normal text-[#D8EFE5]/80">
                          Agency automation playbooks &amp; UK lettings insights
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleInfoPick('tutorials')}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E]"
                    >
                      <PlayCircle
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-white">Tutorials</p>
                        <p className="mt-0.5 text-xs font-normal text-[#D8EFE5]/80">
                          Guided setup walkthroughs for your agency team
                        </p>
                      </div>
                    </button>

                    <a
                      href={PAGE_HREFS['lettings-compliance']}
                      onClick={(e) => {
                        e.preventDefault();
                        handleFeaturePick('lettings-compliance');
                      }}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E]"
                    >
                      <FileText
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-white">
                          Compliance &amp; AML Guide
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-[#D8EFE5]/80">
                          Right to Rent, CP12, EICR &amp; e-signature workflows
                        </p>
                      </div>
                    </a>

                    <a
                      href={PAGE_HREFS['two-way-portals']}
                      onClick={(e) => {
                        e.preventDefault();
                        handleFeaturePick('two-way-portals');
                      }}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E]"
                    >
                      <Users
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-white">
                          Client Portal Guides
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-[#D8EFE5]/80">
                          Self-service overview for landlords and tenants
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Company */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('company')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'company'}
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'company' ? null : 'company'))
                }
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49FCA6] ${
                  activeDropdown === 'company' ? 'text-[#49FCA6]' : 'text-white/90'
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    activeDropdown === 'company' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeDropdown === 'company' && (
                <div className="absolute left-0 top-full z-50 w-[330px] pt-3">
                  <div className="divide-y divide-white/10 rounded-[3px] border border-[#16C784]/35 bg-[#061811] px-2.5 py-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.75)]">
                    <a
                      href={PAGE_HREFS.about}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePagePick('about', 'about');
                      }}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E]"
                    >
                      <Info
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-white">About Propily</p>
                        <p className="mt-0.5 text-xs font-normal text-[#D8EFE5]/80">
                          Our mission &amp; UK company overview
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleInfoPick('careers')}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E]"
                    >
                      <Briefcase
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-white">Careers</p>
                        <p className="mt-0.5 text-xs font-normal text-[#D8EFE5]/80">
                          Open roles in London &amp; UK remote teams
                        </p>
                      </div>
                    </button>

                    <a
                      href={PAGE_HREFS.contact}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePagePick('contact');
                      }}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E]"
                    >
                      <PhoneCall
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-white">Contact Us</p>
                        <p className="mt-0.5 text-xs font-normal text-[#D8EFE5]/80">
                          Speak with our UK specialists or book a live demo
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right Group: Dark-Mode Login + Demo CTAs */}
        <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
          <a
            href={PAGE_HREFS.login}
            onClick={(e) => {
              e.preventDefault();
              setActiveDropdown(null);
              onOpenLogin();
            }}
            className="hidden h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#7AE8BE]/45 bg-transparent px-4.5 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:border-[#49FCA6] hover:text-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49FCA6] md:inline-flex"
          >
            Login
          </a>

          <button
            type="button"
            onClick={onOpenDemo}
            className="hidden h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#16C784] bg-[#16C784] px-4.5 text-[14.5px] font-semibold text-[#020A07] transition-colors duration-150 hover:border-[#49FCA6] hover:bg-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49FCA6] md:inline-flex"
          >
            Book a Live Demo
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDemo();
            }}
            className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] bg-[#16C784] px-3.5 text-[13px] font-semibold text-[#020A07] transition-colors duration-150 hover:bg-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49FCA6] md:hidden"
          >
            Book a Demo
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => {
                if (!prev) setMobileSection(null);
                return !prev;
              });
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-white/20 bg-[#061811] text-white transition-colors hover:border-[#49FCA6] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5 text-white" />
            ) : (
              <Menu className="h-5 w-5 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Product Dropdown in Dark Mode */}
      {activeDropdown === 'product' && (
        <div
          onMouseEnter={() => openMenu('product')}
          onMouseLeave={scheduleClose}
          className="absolute inset-x-0 top-full z-50 hidden md:block"
        >
          <div className="mx-auto max-w-[1340px] px-4 pt-2 sm:px-6 lg:px-8">
            <div className="grid w-full grid-cols-12 overflow-hidden rounded-[3px] border border-[#16C784]/35 bg-[#061811] shadow-[0_24px_56px_rgba(0,0,0,0.75)]">
              <div className="col-span-4 border-r border-white/10 p-6">
                <p className="text-[11px] font-semibold tracking-wider text-[#8FF2BA] uppercase">
                  AI Assistants
                </p>
                <div className="mt-2.5 divide-y divide-white/10">
                  {CORE_AI_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <div key={item.id} className="py-1.5 first:pt-0 last:pb-0">
                        <a
                          href={PAGE_HREFS[item.id]}
                          onClick={(e) => {
                            e.preventDefault();
                            handleAiItemPick(item);
                          }}
                          className={`flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#0B2A1E] ${
                            isActive ? 'bg-[#0B2A1E]' : ''
                          }`}
                        >
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#0D3525] text-[#49FCA6]">
                            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                          </span>
                          <div>
                            <p
                              className={`text-[13.5px] font-semibold ${
                                isActive ? 'text-[#49FCA6]' : 'text-white'
                              }`}
                            >
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs font-normal leading-snug text-[#D8EFE5]/80">
                              {item.subtitle}
                            </p>
                          </div>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="col-span-8 p-6">
                <p className="text-[11px] font-semibold tracking-wider text-[#8FF2BA] uppercase">
                  Platform Features
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                  {PLATFORM_FEATURES.map((feature, idx) => {
                    const Icon = getFeatureIcon(feature.id);
                    const href = PAGE_HREFS[feature.id];
                    const hasRowDivider = idx < PLATFORM_FEATURES.length - 2;

                    return (
                      <div
                        key={feature.id}
                        className={`py-1.5 ${hasRowDivider ? 'border-b border-white/10' : ''}`}
                      >
                        <a
                          href={href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleFeaturePick(feature.id);
                          }}
                          className="flex items-start gap-2.5 rounded-[3px] p-2 text-left transition-colors hover:bg-[#0B2A1E]"
                        >
                          <Icon
                            className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#49FCA6]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold leading-snug text-white">
                              {feature.title}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] font-normal text-[#D8EFE5]/75">
                              {feature.visualHeader}
                            </p>
                          </div>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Height Dark Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[60px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-white/10 bg-[#020A07] px-5 pb-6 pt-1 text-white md:hidden">
          <nav
            aria-label="Mobile"
            className="flex flex-col divide-y divide-white/10 border-b border-white/10"
          >
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'product' ? null : 'product'))
                }
                aria-expanded={mobileSection === 'product'}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-white transition-colors hover:text-[#49FCA6]"
              >
                <span>Product</span>
                <ChevronDown
                  className={`h-5 w-5 text-white transition-transform duration-150 ${
                    mobileSection === 'product' ? 'rotate-180 text-[#49FCA6]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSection === 'product' && (
                <div className="space-y-4 pb-4 pl-1">
                  <div>
                    <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-[#8FF2BA]/75 uppercase">
                      AI Assistants
                    </p>
                    <div className="mt-1 space-y-0.5">
                      {CORE_AI_ITEMS.map((item) => {
                        const isActive = currentPage === item.id;
                        return (
                          <a
                            key={item.id}
                            href={PAGE_HREFS[item.id]}
                            onClick={(e) => {
                              e.preventDefault();
                              handleAiItemPick(item);
                            }}
                            className={`block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium transition-colors hover:bg-[#082419] ${
                              isActive ? 'bg-[#082419] text-[#49FCA6]' : 'text-white'
                            }`}
                          >
                            {item.title}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-[#8FF2BA]/75 uppercase">
                      Platform Features
                    </p>
                    <div className="mt-1 space-y-0.5">
                      {PLATFORM_FEATURES.map((feature) => (
                        <a
                          key={feature.id}
                          href={PAGE_HREFS[feature.id]}
                          onClick={(e) => {
                            e.preventDefault();
                            handleFeaturePick(feature.id);
                          }}
                          className="block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium text-white transition-colors hover:bg-[#082419]"
                        >
                          {feature.title}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'resources' ? null : 'resources'))
                }
                aria-expanded={mobileSection === 'resources'}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-white transition-colors hover:text-[#49FCA6]"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-5 w-5 text-white transition-transform duration-150 ${
                    mobileSection === 'resources' ? 'rotate-180 text-[#49FCA6]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSection === 'resources' && (
                <div className="space-y-0.5 pb-4 pl-1">
                  <button
                    type="button"
                    onClick={() => handleInfoPick('tutorials')}
                    className="block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium text-white hover:bg-[#082419]"
                  >
                    Tutorials
                  </button>
                  <a
                    href={PAGE_HREFS['lettings-compliance']}
                    onClick={(e) => {
                      e.preventDefault();
                      handleFeaturePick('lettings-compliance');
                    }}
                    className="block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium text-white hover:bg-[#082419]"
                  >
                    Compliance &amp; AML Guide
                  </a>
                  <a
                    href={PAGE_HREFS['two-way-portals']}
                    onClick={(e) => {
                      e.preventDefault();
                      handleFeaturePick('two-way-portals');
                    }}
                    className="block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium text-white hover:bg-[#082419]"
                  >
                    Client Portal Guides
                  </a>
                  <button
                    type="button"
                    onClick={() => handleInfoPick('careers')}
                    className="block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium text-white hover:bg-[#082419]"
                  >
                    Careers
                  </button>
                </div>
              )}
            </div>

            <div>
              <a
                href={PAGE_HREFS.pricing}
                onClick={(e) => {
                  e.preventDefault();
                  handlePricingPick();
                }}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-white transition-colors hover:text-[#49FCA6]"
              >
                <span>Pricing</span>
              </a>
            </div>

            <div>
              <a
                href={PAGE_HREFS.blog}
                onClick={(e) => {
                  e.preventDefault();
                  handlePagePick('blog', 'blog');
                }}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-white transition-colors hover:text-[#49FCA6]"
              >
                <span>Blog</span>
              </a>
            </div>

            <div>
              <a
                href={PAGE_HREFS.about}
                onClick={(e) => {
                  e.preventDefault();
                  handlePagePick('about', 'about');
                }}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-white transition-colors hover:text-[#49FCA6]"
              >
                <span>About</span>
              </a>
            </div>

            <div>
              <a
                href={PAGE_HREFS.contact}
                onClick={(e) => {
                  e.preventDefault();
                  handlePagePick('contact');
                }}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-white transition-colors hover:text-[#49FCA6]"
              >
                <span>Contact</span>
              </a>
            </div>
          </nav>

          <div className="mt-6 space-y-2.5 pt-4">
            <a
              href={PAGE_HREFS.login}
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="flex h-[46px] w-full items-center justify-center rounded-[3px] border border-white/25 bg-[#061811] px-4 text-[15px] font-semibold text-white transition-colors hover:border-[#49FCA6] hover:text-[#49FCA6]"
            >
              Sign In
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#16C784] px-4 text-[15px] font-semibold text-[#020A07] transition-colors hover:bg-[#49FCA6]"
            >
              <span>Book a Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
