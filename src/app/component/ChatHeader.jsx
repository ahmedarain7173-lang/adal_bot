import { Scale } from "lucide-react";

export default function ChatHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border px-6 py-4">
      <div className="flex items-center gap-3">
        <Scale className="w-6 h-6" style={{ color: '#d4af37' }} />
        <h1 className="text-xl font-semibold text-foreground" data-testid="text-app-title">
          Adal Chat
        </h1>
      </div>
    </header>
  );
}