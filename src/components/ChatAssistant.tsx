import { useState, useEffect } from "react";
import { HeadphonesIcon, X } from "lucide-react";
import assistantImage from "@/assets/assistant-avatar.jpg";

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setShowMessage(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Message Bubble */}
      <div
        className={`mb-4 p-4 bg-card rounded-2xl shadow-elegant border border-border max-w-xs transition-all duration-300 ${
          showMessage && !isOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setShowMessage(false)}
          className="absolute top-2 right-2 p-1 hover:bg-muted rounded-full transition-colors"
        >
          <X className="w-3 h-3 text-muted-foreground" />
        </button>
        <p className="text-sm font-medium text-foreground pr-4">
          Olá! Sou <strong className="text-primary">Med</strong>, sua Assistente Virtual da APROFAR. Como posso ajudar você hoje?
        </p>
      </div>

      {/* Chat Button */}
      <button
        onClick={toggleChat}
        className="w-16 h-16 rounded-full bg-primary shadow-primary hover:shadow-lg transition-all flex items-center justify-center border-4 border-card overflow-hidden relative group"
      >
        <img
          src={assistantImage}
          alt="Assistente Virtual Med"
          className="w-full h-full object-cover scale-150 grayscale group-hover:grayscale-0 transition-all duration-300"
        />
        <div className="absolute inset-0 bg-primary/40 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <HeadphonesIcon className="w-6 h-6 text-primary-foreground" />
        </div>
        
        {/* Pulse animation */}
        <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></span>
      </button>

      {/* Chat Window (simplified) */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 bg-card rounded-2xl shadow-elegant border border-border overflow-hidden">
          <div className="bg-primary p-4 flex items-center gap-3">
            <img
              src={assistantImage}
              alt="Med"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-bold text-primary-foreground">Med</p>
              <p className="text-xs text-primary-foreground/70">Assistente Virtual</p>
            </div>
            <button
              onClick={toggleChat}
              className="ml-auto p-1 hover:bg-primary-foreground/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>
          <div className="p-4 h-64 flex items-center justify-center">
            <p className="text-muted-foreground text-sm text-center">
              Em breve você poderá conversar comigo aqui! 💬
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
