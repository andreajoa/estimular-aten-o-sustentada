"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const navigation = [
  { href: "/", label: "Início", icon: "⌂" },
  { href: "/jogos", label: "Jogar", icon: "◆" },
  { href: "/progresso", label: "Histórico", icon: "▥" },
  { href: "/dicas", label: "Para adultos", icon: "♡" },
];

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOnlineSnapshot() {
  return navigator.onLine;
}

function getOnlineServerSnapshot() {
  return true;
}

function PWARegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js", {
      scope: "/",
      updateViaCache: "none",
    }).then((registration) => registration.update()).catch(() => {
      // A aplicação continua funcionando online mesmo se o registro falhar.
    });
  }, []);

  return null;
}

function InstallApp() {
  const [deferredPrompt, setDeferredPrompt] = useState<InstallPromptEvent | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    function onBeforeInstallPrompt(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as InstallPromptEvent);
    }

    function onInstalled() {
      setDeferredPrompt(null);
      setShowHelp(false);
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!deferredPrompt) {
      setShowHelp(true);
      return;
    }

    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") setDeferredPrompt(null);
  }

  return (
    <>
      <button type="button" onClick={install} className="install-trigger button button-quiet">
        <span aria-hidden="true">↓</span>
        Instalar app
      </button>

      {showHelp && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowHelp(false)}>
          <section
            className="install-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Fechar instruções"
              onClick={() => setShowHelp(false)}
            >
              ×
            </button>
            <div className="app-mark app-mark-large" aria-hidden="true"><span /></div>
            <p className="eyebrow">USAR COMO APLICATIVO</p>
            <h2 id="install-title">Coloque o Atenção em Jogo na tela inicial</h2>
            <div className="install-steps">
              <div>
                <strong>iPhone ou iPad</strong>
                <p>Toque em Compartilhar e escolha “Adicionar à Tela de Início”.</p>
              </div>
              <div>
                <strong>Android ou computador</strong>
                <p>Abra o menu do navegador e escolha “Instalar aplicativo”.</p>
              </div>
            </div>
            <p className="fine-print">Depois de instalado, o app abre em tela cheia e os jogos já visitados podem ser usados sem internet.</p>
            <button type="button" className="button button-primary button-full" onClick={() => setShowHelp(false)}>
              Entendi
            </button>
          </section>
        </div>
      )}
    </>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const online = useSyncExternalStore(subscribeOnline, getOnlineSnapshot, getOnlineServerSnapshot);

  return (
    <>
      <PWARegister />
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>

      {!online && (
        <div className="offline-banner" role="status">
          Você está sem internet. Os jogos salvos continuam disponíveis.
        </div>
      )}

      <header className="app-header">
        <div className="shell header-inner">
          <Link href="/" className="brand" aria-label="Atenção em Jogo — início">
            <div className="app-mark" aria-hidden="true"><span /></div>
            <div>
              <strong>Atenção em Jogo</strong>
              <small>por Margareth Almeida</small>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <InstallApp />
        </div>
      </header>

      <div id="conteudo">{children}</div>

      <footer className="contato-footer">
        <strong>Margareth Almeida · Neuropsicopedagoga</strong>
        <span>
          WhatsApp <a href="https://wa.me/5513978141244" target="_blank" rel="noopener noreferrer">(13) 97814-1244</a>
          {" · "}
          <a href="mailto:contato@neuromargareth.com.br">contato@neuromargareth.com.br</a>
        </span>
      </footer>

      <nav className="mobile-nav" aria-label="Navegação principal">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
