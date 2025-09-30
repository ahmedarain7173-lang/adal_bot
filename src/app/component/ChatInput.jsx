import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";



export default function ChatInput({ onSendMessage, disabled = false }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="sticky bottom-0 bg-background border-t border-border p-4">
      <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
        <div className="flex-1">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask me anything..."
            className="min-h-[60px] resize-none text-base"
            disabled={disabled}
            data-testid="input-message"
          />
        </div>
        <Button 
          type="submit" 
          size="icon"
          disabled={!message.trim() || disabled}
          className="h-[60px] w-[60px] flex-shrink-0"
          data-testid="button-send"
        >
          <Send className="w-5 h-5" />
        </Button>
      </form>
      <p className="text-xs text-muted-foreground text-center mt-2 max-w-4xl mx-auto">
        Press Enter to send, Shift+Enter for new line
      </p>
    </div>
  );
}