import { MessageCircle } from "lucide-react";
import site from "@/content/site.json";

export function WhatsAppButton({ courseName }: { courseName?: string }) {
  const configuredNumber = site.whatsapp || site.phone?.split(",")[0]?.trim();
  if (!configuredNumber) return null;
  const base = "Hello Profit Shield, I am interested in your stock market courses.";
  const message = encodeURIComponent(courseName ? `${base} Please share details about ${courseName}.` : `${base} Please share the details.`);
  const number = configuredNumber.replace(/[^0-9]/g, "");
  return (
    <a
      className="whatsapp-button"
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Profit Shield on WhatsApp at ${number}`}
    >
      <MessageCircle size={22} />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
