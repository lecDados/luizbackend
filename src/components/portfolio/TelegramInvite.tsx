import { Send, ArrowUpRight } from "lucide-react";

const BOT_URL = "https://t.me/Anuncios_filtrados_bot";

export function TelegramInvite() {
  return (
              <a
                href={BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-button portfolio-button-outline w-fit max-w-full"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden />
                Abrir chat no Telegram
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
  );
}
