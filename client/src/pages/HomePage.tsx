import ClosingCta from "@/components/landing-page/ClosingCta";
import Features from "@/components/landing-page/Features";
import Hero from "@/components/landing-page/Hero";
import HowItWorks from "@/components/landing-page/HowItWorks";
import { HOME_META } from "@/config/seo";

const HomePage = () => {
  return (
    <>
      <title>{HOME_META.title}</title>
      <meta name="description" content={HOME_META.description} />
      <meta property="og:title" content={HOME_META.title} />
      <meta property="og:description" content={HOME_META.description} />

      <Hero />
      <Features />
      <HowItWorks />
      <ClosingCta />
    </>
  );
};

export default HomePage;
