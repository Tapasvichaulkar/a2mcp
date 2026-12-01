
import { FaqSection } from "@/components/contact/wheretofindus";
import ContactSection from "@/components/contact/contactsection";
import ContactInfo from "@/components/contact/contactinfo";
import GlobalPresence from "@/components/contact/global";

export default function Page() {
  return (
    <div>
      <ContactSection />
      <ContactInfo/>
      <GlobalPresence/>
      <FaqSection />
      
    </div>
  );
}
