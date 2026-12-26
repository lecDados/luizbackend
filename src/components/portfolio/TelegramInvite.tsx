import { Send, ArrowUpRight } from "lucide-react";

const BOT_URL = "https://t.me/Anuncios_filtrados_bot";

export function TelegramInvite() {
  return (
              <a
                href={BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-full bg-invite-accent px-5 py-2 text-sm font-semibold text-invite-accent-foreground shadow-card transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden />
                Abrir chat no Telegram
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
  );
}
