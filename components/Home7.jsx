import Home7Client from "./Home7Client";

export default function Home7({ locale }) {
  const isArabic = locale === "ar";
  return <Home7Client isArabic={isArabic} />;
}
