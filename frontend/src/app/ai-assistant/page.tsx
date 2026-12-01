import Agents from "@/components/ai-assistant/agent";
import BusinessKnowledge from "@/components/ai-assistant/business";
import CallToAction from "@/components/ai-assistant/calltoaction";
import Capabilities from "@/components/ai-assistant/capability";
import Hero from "@/components/ai-assistant/hero";
import Results from "@/components/ai-assistant/result";
import Workflow from "@/components/ai-assistant/workflow";


export default function Page() {
  return (
    <div>
      <Hero/>
      <Workflow/>
      <Agents/>
      <Capabilities/>
      <BusinessKnowledge/>
      <Results/>
      <CallToAction/>
    </div>
  );
}
