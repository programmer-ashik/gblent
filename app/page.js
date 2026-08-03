import Hero from "@/components/hero/Hero";
import OngoingProjects from "@/components/ongoingProjects/OngoingProjects";
import OurPartner from "@/components/ourPartner/OurPartner";
import OurServices from "@/components/services/OurServices";
import Team from "@/components/team/Team";
import OurVision from "@/components/vission/OurVision";
import Image from "next/image";

export default function Home() {
  return (
    <div className=''>
      <Hero />
      <div>
        <OurServices />
      </div>
      <OurVision />
      <OngoingProjects />
      <OurPartner />
      <Team />
    </div>
  );
}
