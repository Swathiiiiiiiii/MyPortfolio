import { Toaster } from '@/components/ui/toaster';
import ContactSection from '../ContactSection';

export default function ContactSectionExample() {
  return (
    <div className="bg-background">
      <ContactSection />
      <Toaster />
    </div>
  );
}
