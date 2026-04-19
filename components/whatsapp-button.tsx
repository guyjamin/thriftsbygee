'use client';

import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  message?: string;
  productName?: string;
  className?: string;
}

export function WhatsAppButton({
  message,
  productName,
  className = '',
}: WhatsAppButtonProps) {
  const phone = '254746720693';
  const defaultMessage = productName
    ? `Hi, I'm interested in ${productName}. Is it still available?`
    : "Hi, I'm interested in your products. Can you help me?";

  const finalMessage = message || defaultMessage;
  const encodedMessage = encodeURIComponent(finalMessage);
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

  return (
    <button
      type="button"
      onClick={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')}
      className={className}
    >
      <MessageCircle className="w-5 h-5" />
    </button>
  );
}

export function WhatsAppFloatingButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <WhatsAppButton
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
      />
    </div>
  );
}
