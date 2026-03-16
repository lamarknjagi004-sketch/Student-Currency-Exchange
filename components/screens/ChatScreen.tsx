'use client';

import { useState } from 'react';
import { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Send, CheckCircle2, Clock, Loader2 } from 'lucide-react';

interface ChatScreenProps {
  offer?: any;
}

export default function ChatScreen({ offer }: ChatScreenProps) {
  const { navigateTo } = useAppNavigation();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', text: 'Hi! Interested in your USD exchange offer. Can we confirm the rate?', timestamp: '2:15 PM' },
    { id: 2, sender: 'you', text: 'Sure! I can do 1 USD = 0.95 EUR. Does that work for you?', timestamp: '2:18 PM' },
    { id: 3, sender: 'other', text: 'Perfect! I can send the funds today via bank transfer. What\'s your account details?', timestamp: '2:22 PM' },
    { id: 4, sender: 'you', text: 'Great! Let\'s finalize - I\'ll share my details in a separate secure message. For now, let\'s confirm the checklist below.', timestamp: '2:25 PM' },
  ]);

  const [currentStep, setCurrentStep] = useState<'agreement' | 'exchange' | 'complete'>('agreement');

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'you',
        text: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setMessage('');
    }
  };

  const [isCompleting, setIsCompleting] = useState(false);

  const handleCompleteExchange = async () => {
    setIsCompleting(true);
    try {
      const res = await fetch(`/api/offers/${offer.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'COMPLETED' }),
      });

      if (res.ok) {
        navigateTo('transaction-complete', { offer });
      } else {
        alert("Failed to mark exchange as complete");
      }
    } catch (e) {
      alert("An unexpected error occurred finalizing the exchange");
    } finally {
      setIsCompleting(false);
    }
  };

  if (!offer) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No exchange selected</p>
          <Button 
            onClick={() => navigateTo('home')}
            className="mt-4"
          >
            Back to Offers
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4 justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigateTo('offer-detail', { offer })}
              className="p-0 h-auto"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-semibold text-foreground">{offer.user.name}</h1>
              <p className="text-xs text-muted-foreground">
                {offer.amount} {offer.offering} → {(offer.amount * offer.rate).toFixed(0)} {offer.requesting}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-foreground">
            ★ {offer.user.rating}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        {/* Progress Steps */}
        <div className="bg-secondary/50 border-b border-border px-4 py-4 grid grid-cols-3 gap-4">
          {[
            { key: 'agreement', label: 'Agree Terms', icon: CheckCircle2 },
            { key: 'exchange', label: 'Exchange Funds', icon: Clock },
            { key: 'complete', label: 'Complete', icon: CheckCircle2 },
          ].map((step) => (
            <div 
              key={step.key}
              className="flex items-center gap-2"
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep === step.key || (currentStep === 'exchange' && step.key === 'agreement') || (currentStep === 'complete')
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {currentStep === step.key ? '●' : '○'}
              </div>
              <span className={`text-xs font-medium ${
                currentStep === step.key 
                  ? 'text-foreground' 
                  : 'text-muted-foreground'
              }`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex ${msg.sender === 'you' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                msg.sender === 'you'
                  ? 'bg-accent text-accent-foreground rounded-br-none'
                  : 'bg-secondary text-foreground rounded-bl-none'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${
                  msg.sender === 'you'
                    ? 'text-accent-foreground/70'
                    : 'text-muted-foreground'
                }`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Checklist */}
        <div className="px-4 py-6 bg-secondary/50 border-t border-border">
          <Card className="p-4 space-y-3 mb-4">
            <h3 className="font-semibold text-foreground text-sm">Exchange Checklist</h3>
            {[
              { completed: true, text: 'Agreed on exchange rate and amount' },
              { completed: true, text: 'Payment method confirmed' },
              { completed: false, text: 'Partner A sends funds' },
              { completed: false, text: 'Partner B confirms receipt' },
              { completed: false, text: 'Partner B sends funds' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                  item.completed
                    ? 'bg-accent border-accent'
                    : 'border-muted-foreground'
                }`}>
                  {item.completed && <CheckCircle2 className="w-4 h-4 text-accent-foreground" />}
                </div>
                <span className={`text-sm ${
                  item.completed
                    ? 'text-muted-foreground line-through'
                    : 'text-foreground'
                }`}>
                  {item.text}
                </span>
              </div>
            ))}
          </Card>

          {/* Action Buttons */}
          {currentStep === 'agreement' && (
            <div className="flex gap-3">
              <Button 
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => navigateTo('offer-detail', { offer })}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={() => setCurrentStep('exchange')}
              >
                Start Exchange
              </Button>
            </div>
          )}

          {currentStep === 'exchange' && (
            <div className="space-y-3">
              <div className="bg-background rounded-lg p-4 space-y-3 border border-border">
                <p className="text-sm font-medium text-foreground">Proceed with your exchange:</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">You send:</span>
                    <span className="font-semibold text-foreground">{(offer.amount * offer.rate).toFixed(2)} {offer.requesting}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">You receive:</span>
                    <span className="font-semibold text-accent">{offer.amount} {offer.offering}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Method:</span>
                    <span className="font-semibold text-foreground">{offer.method}</span>
                  </div>
                </div>
              </div>
              <Button 
                className="w-full"
                onClick={() => setCurrentStep('complete')}
              >
                Confirm Funds Sent & Received
              </Button>
            </div>
          )}

          {currentStep === 'complete' && (
            <Button 
              className="w-full"
              onClick={handleCompleteExchange}
              disabled={isCompleting}
            >
              {isCompleting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {isCompleting ? "Completing..." : "Mark Exchange Complete"}
            </Button>
          )}
        </div>

        {/* Message Input */}
        <div className="px-4 py-4 border-t border-border bg-card flex gap-2">
          <Input
            placeholder="Send a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="h-10"
          />
          <Button 
            size="sm"
            onClick={handleSendMessage}
            className="px-4 gap-2"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </Button>
        </div>
      </main>
    </div>
  );
}
