import { Scale } from "lucide-react";

export default function WelcomeMessage() {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-md text-center space-y-8">
        <div className="space-y-6">
          <div className="flex items-center justify-center mx-auto">
            <Scale 
              className="w-16 h-16 animate-bob-y" 
              style={{ color: '#d4af37' }}
            />
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-foreground" data-testid="text-welcome-title">
              Ask anything to get started
            </h2>
            <p className="text-muted-foreground" data-testid="text-welcome-subtitle">
              I'm here to help with any questions you might have.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}import { Scale } from "lucide-react";

export default function WelcomeMessage() {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-md text-center space-y-8">
        <div className="space-y-6">
          <div className="flex items-center justify-center mx-auto">
            <Scale 
              className="w-16 h-16 animate-bob-y" 
              style={{ color: '#d4af37' }}
            />
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-foreground" data-testid="text-welcome-title">
              Ask anything to get started
            </h2>
            <p className="text-muted-foreground" data-testid="text-welcome-subtitle">
              I'm here to help with any questions you might have.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}