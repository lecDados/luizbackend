import { Send, ArrowUpRight } from "lucide-react";
import botAvatar from "@/assets/telegram-bot-avatar.png.asset.json";

const BOT_URL = "https://t.me/Anuncios_filtrados_bot";
const BOT_HANDLE = "@Anuncios_filtrados_bot";

export function TelegramInvite() {
  return (
        <div id="telegram" className="mx-5 mb-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 overflow-hidden rounded-xl border border-invite-edge bg-invite-surface p-4 shadow-card sm:gap-7 sm:p-8 md:col-span-2 md:mx-6 md:mb-6">
          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-invite-edge sm:h-28 sm:w-28"
            title="Abrir o bot no Telegram"
          >
            <img
              src={botAvatar.url}
              alt={`Perfil do bot ${BOT_HANDLE}`}
              loading="lazy"
              width={112}
              height={112}
              className="h-full w-full object-cover"
            />
          </a>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-invite-muted">
              <span className="text-invite-accent">//</span> demonstração ao vivo
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-invite-accent px-3 py-2.5 text-xs font-semibold text-invite-accent-foreground shadow-card transition-opacity hover:opacity-90 sm:px-5 sm:text-sm"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden />
                Abrir chat no Telegram
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
              <span className="break-all text-xs font-medium text-invite-muted sm:text-sm">
                {BOT_HANDLE}
              </span>
            </div>
          </div>
        </div>
  );
}
