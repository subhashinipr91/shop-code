import { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const quickReplies = [
  'What products do you offer?',
  'How can I place an order?',
  'What is Siddha medicine?',
  'Do you ship internationally?',
];

const botResponses: Record<string, string> = {
  'what products do you offer?': 'We offer a wide range of authentic Siddha and herbal formulations including:\n\n• Capsules - Easy-to-consume herbal formulations\n• Thailam (Herbal Oils) - Traditional oils for external use\n• Tablets & Powders - Daily wellness support\n• Syrups & Liquids - Fast-absorbing formulations\n\nYou can browse our full collection in the Shop section!',
  'how can i place an order?': 'Placing an order is simple:\n\n1. Browse our products in the Shop\n2. Add items to your cart\n3. Proceed to checkout\n4. Enter your shipping details\n5. Complete payment\n\nYou\'ll receive an order confirmation email once your order is placed.',
  'what is siddha medicine?': 'Siddha medicine is one of the oldest traditional medicine systems, originating in South India. It focuses on:\n\n• Balance of body, mind, and spirit\n• Natural healing using herbs and minerals\n• Long-term health rather than temporary relief\n• Prevention and holistic wellness\n\nAt Crescent Siddha Pharma, we follow authentic Siddha principles in all our formulations.',
  'do you ship internationally?': 'Currently, we primarily serve customers across India. We\'re working on expanding our delivery to international markets. Please contact us at info@crescentsiddhalife.com for specific inquiries about international shipping.',
  'default': 'Thank you for your message! Our team will get back to you soon. For immediate assistance, you can:\n\n• Call us: +91-XXXXXXXXXX\n• Email: info@crescentsiddhalife.com\n\nIs there anything specific about our products or services I can help you with?',
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome to Crescent Siddha Pharma! 🌿\n\nHow can I help you today with your wellness journey?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase().trim();
    
    for (const [key, response] of Object.entries(botResponses)) {
      if (key !== 'default' && lowerMessage.includes(key.replace('?', ''))) {
        return response;
      }
    }
    
    if (lowerMessage.includes('product') || lowerMessage.includes('offer') || lowerMessage.includes('sell')) {
      return botResponses['what products do you offer?'];
    }
    if (lowerMessage.includes('order') || lowerMessage.includes('buy') || lowerMessage.includes('purchase')) {
      return botResponses['how can i place an order?'];
    }
    if (lowerMessage.includes('siddha') || lowerMessage.includes('traditional') || lowerMessage.includes('ayurved')) {
      return botResponses['what is siddha medicine?'];
    }
    if (lowerMessage.includes('ship') || lowerMessage.includes('deliver') || lowerMessage.includes('international')) {
      return botResponses['do you ship internationally?'];
    }
    
    return botResponses['default'];
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot typing
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(text),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105',
          isOpen && 'hidden'
        )}
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[500px] max-h-[calc(100vh-100px)] bg-background border border-border rounded-lg shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Crescent Support</h3>
                <p className="text-xs text-primary-foreground/70">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-primary-foreground/20 rounded transition-colors"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex gap-2',
                  message.isBot ? 'justify-start' : 'justify-end'
                )}
              >
                {message.isBot && (
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={cn(
                    'max-w-[80%] px-4 py-2 rounded-lg text-sm whitespace-pre-line',
                    message.isBot
                      ? 'bg-secondary text-foreground'
                      : 'bg-primary text-primary-foreground'
                  )}
                >
                  {message.text}
                </div>
                {!message.isBot && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <User className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      onClick={() => handleQuickReply(reply)}
                      className="px-3 py-1.5 text-xs border border-border rounded-full hover:bg-secondary transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-background"
              />
              <Button type="submit" size="icon" disabled={!inputValue.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}