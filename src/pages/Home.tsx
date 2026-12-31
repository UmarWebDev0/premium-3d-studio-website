import Hero from "../sections/home/Hero";
import { Intro, Recognition } from "../sections/home/Opening";
import ServicesDeck from "../sections/home/ServicesDeck";
import SelectedWork from "../sections/home/SelectedWork";
import Capabilities from "../sections/home/Capabilities";
import WhyUs from "../sections/home/WhyUs";
import ProcessDrum from "../sections/home/ProcessDrum";
import { Faq, FinalCta, Testimonials } from "../sections/home/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <Recognition />
      <Intro />
      <ServicesDeck />
      <SelectedWork />
      <Capabilities />
      <WhyUs />
      <ProcessDrum />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
