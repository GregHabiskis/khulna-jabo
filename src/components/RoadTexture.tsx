const crops = {
  hero: "0 0 1440 720",
  safety: "360 130 1050 390",
  booking: "110 320 1150 530",
  footer: "520 0 900 430",
};

export default function RoadTexture({ crop }: { crop: keyof typeof crops }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={crops[crop]}
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 z-0 size-full text-paper ${crop === "hero" ? "opacity-[0.08]" : "opacity-5"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M-70 530C160 570 230 330 420 300S735 425 925 310 1190 65 1520 100" />
      <path d="M-70 549C165 590 242 349 424 319S737 445 935 328 1197 85 1520 120" />
      <path d="M125 -70C167 123 338 145 444 234S542 432 507 536 504 746 665 890" />
      <path d="M850 -70C782 55 799 140 855 217S1016 323 1053 425 1080 674 1230 880" />
      <path d="M-50 169C163 124 267 210 420 177S670 24 904 74 1220 295 1500 244" />
      <path d="M-60 716C244 681 282 547 462 540S726 643 907 575 1158 439 1500 542" />
      <path d="M686 -40C625 154 675 245 738 330S789 503 713 622 721 808 790 880" />
    </svg>
  );
}
