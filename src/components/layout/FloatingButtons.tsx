import { Phone, MessageCircle } from "lucide-react";
import { waLink, telLink } from "@/lib/utils";

export function FloatingButtons() {
  return (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
    <a href={waLink("Hi, I want to know more about Education Hub Chhattisgarh")} target="_blank" rel="noopener" className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform" aria-label="WhatsApp">
      <MessageCircle size={24} />
    </a>
    <a href={telLink()} className="bg-accent-cyan text-navy-dark p-4 rounded-full shadow-lg hover:scale-110 transition-transform" aria-label="Call">
      <Phone size={24} />
    </a>
  </div>
  );
}
