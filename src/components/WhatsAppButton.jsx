import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhatsAppButton({ href, children = "Enquire now", size, className, variant = "whatsapp" }) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <MessageCircle /> {children}
      </a>
    </Button>
  );
}
