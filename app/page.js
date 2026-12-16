import Hero from "@/components/hero/Hero";
import OngoingProjects from "@/components/ongoingProjects/OngoingProjects";
import OurPartner from "@/components/ourPartner/OurPartner";
import OurServices from "@/components/services/OurServices";
import Team from "@/components/team/Team";
import OurVision from "@/components/vission/OurVision";
import CompanyStats from "@/components/company/CompanyStats";
import CompanyOverview from "@/components/company/CompanyOverview";
import NotableClients from "@/components/clients/NotableClients";
import LedProjects from "@/components/projects/LedProjects";
import { getContent } from "@/lib/content";

export default async function Home() {
  const content = await getContent();

  return (
    <div>
      <Hero slides={content.heroSlides} />
      <CompanyStats company={content.company} />
      <CompanyOverview company={content.company} />
      <OurServices services={content.services} />
      <OurVision sections={content.visionSections} />
      <OngoingProjects projects={content.ongoingProjects} />
      <LedProjects projects={content.ledProjects} />
      <NotableClients clients={content.clients} />
      <OurPartner partners={content.partners} />
      <Team />
    </div>
  );
}
