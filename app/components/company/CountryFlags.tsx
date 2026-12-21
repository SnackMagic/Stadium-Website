import CircleFlag, { type FlagCode } from "../CircleFlag";

/* /careers "Find us all over the globe" — the 16 countries listed on the live page,
   as circle-flag chips (system CircleFlag set) on a #f7f7f7 r24 panel. Rendered in
   SplitFeature's graphic slot. */
const COUNTRIES: [FlagCode, string][] = [
  ["br", "Brazil"],
  ["ca", "Canada"],
  ["cl", "Chile"],
  ["in", "India"],
  ["pk", "Pakistan"],
  ["jm", "Jamaica"],
  ["jp", "Japan"],
  ["mx", "Mexico"],
  ["ph", "Philippines"],
  ["za", "South Africa"],
  ["es", "Spain"],
  ["lk", "Sri Lanka"],
  ["th", "Thailand"],
  ["us", "United States"],
  ["gb", "United Kingdom"],
  ["vn", "Vietnam"],
];

export default function CountryFlags() {
  return (
    <div className="w-full rounded-3xl bg-[#f7f7f7] p-5 md:p-8">
      <ul aria-label="Countries our team works from" className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {COUNTRIES.map(([code, name]) => (
          <li
            key={code}
            className="flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 font-sans text-[0.9375rem] leading-5 text-[#16171b] shadow-[0_0.0625rem_0.125rem_rgba(0,0,0,0.06)]"
          >
            <CircleFlag code={code} size="1.5rem" border={false} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
