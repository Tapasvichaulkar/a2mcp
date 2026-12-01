
import BusinessIntelligence from "@/components/home/businessintelligence";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/datatoresult";
import Sandbox from "@/components/home/sandbox";
import Solutions from "@/components/home/solution";
import Footer from "@/components/utils/footer";
import Navbar from "@/components/utils/navbar";
import AgentsCarousel from "@/components/home/AgentsCarousel.";
import BuildSmarterAI from "@/components/home/buildsmarterai";
import A2mcpDashboard from "@/components/home/dashboard";
import IntegrationsSection from "@/components/home/intregationsection";
import EnterpriseSection from "@/components/home/enterprise";
import ImpactSection from "@/components/home/impactsection";
import CtaSection from "@/components/home/cta";


export default function Home() {
  return (
    <div>
    
    <main>
    <Hero/>
    <Solutions/>
    <BusinessIntelligence/>
    <Sandbox/>
    <HowItWorks/>
    <AgentsCarousel/>
    <BuildSmarterAI/>
    <A2mcpDashboard/>
    <IntegrationsSection/>
    <EnterpriseSection/>
    <ImpactSection/>
    <CtaSection/>
    </main>
    
</div>
  );
}
