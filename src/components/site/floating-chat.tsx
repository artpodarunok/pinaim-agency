import { MessageCircle } from "lucide-react";
import { telegramUrl } from "./contact";

export function FloatingChat() {
  return (
    <a
      href={telegramUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Написать нам в Telegram"
      className="fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] transition hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
