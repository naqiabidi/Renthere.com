'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { CreditCard, Landmark, Plus, Trash2, ShieldCheck, DollarSign } from 'lucide-react';

interface CardItem {
  id: string;
  brand: string;
  last4: string;
  expMonth: string;
  expYear: string;
  name: string;
}

const MOCK_CARDS: CardItem[] = [
  {
    id: 'card-1',
    brand: 'Visa Signature',
    last4: '4321',
    expMonth: '12',
    expYear: '2028',
    name: 'Rahul Sharma',
  },
  {
    id: 'card-2',
    brand: 'Mastercard World',
    last4: '8888',
    expMonth: '06',
    expYear: '2030',
    name: 'Rahul Sharma',
  },
];

export default function PaymentSettings() {
  const [cards, setCards] = useState<CardItem[]>(MOCK_CARDS);
  const [upi, setUpi] = useState('rahulsharma@okaxis');
  const [bankAccount, setBankAccount] = useState('HDFC Bank ••••••9876');

  const handleDeleteCard = (id: string, brand: string, last4: string) => {
    setCards((prev) => prev.filter((item) => item.id !== id));
    toast.error(`Removed payment method: ${brand} ending in ${last4}`);
  };

  const handleAddCard = () => {
    toast.success('Stripe Secure Element loaded!', {
      description: 'You can securely type card details in Stripe checkout.',
    });
  };

  const handleUpdateUpi = () => {
    toast.success('UPI ID updated successfully!', {
      description: `Default checkout UPI set to ${upi}`,
    });
  };

  const handleUpdateBank = () => {
    toast.success('Bank account payouts verified!', {
      description: 'Lender earnings will be dispatched to this account.',
    });
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* 1. Saved Cards Section */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-6">
        <div className="pb-4 border-b border-gray-100 dark:border-gray-850 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <CreditCard className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
              Saved Credit & Debit Cards
            </h3>
            <p className="text-[11px] text-gray-455 mt-0.5">Manage credit card gateways for fast bookings checkout</p>
          </div>
          
          <button
            onClick={handleAddCard}
            className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-655 dark:bg-blue-950/20 dark:text-blue-400 dark:hover:bg-blue-950/40 text-xs font-bold transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span>Link Card</span>
          </button>
        </div>

        {/* Card Display Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl border border-gray-150 p-5 bg-gradient-to-br from-gray-50/50 via-white to-white dark:from-gray-900 dark:to-gray-950 dark:border-gray-800 flex flex-col justify-between h-36 relative overflow-hidden group shadow-xs hover:border-gray-250 transition-colors"
            >
              {/* Card visual details */}
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
                    {card.brand}
                  </span>
                  <span className="text-sm font-extrabold text-gray-900 dark:text-white block pt-1.5">
                    •••• •••• •••• {card.last4}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteCard(card.id, card.brand, card.last4)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-500 dark:border-gray-800 dark:hover:bg-red-950/20 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                  title="Remove Card"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Bottom Row */}
              <div className="flex justify-between items-end border-t border-gray-100 dark:border-gray-850 pt-2.5">
                <div>
                  <span className="text-[8px] font-bold text-gray-450 uppercase tracking-widest block">Cardholder</span>
                  <span className="text-[10px] font-bold text-gray-850 dark:text-white block">{card.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-[8px] font-bold text-gray-450 uppercase tracking-widest block">Expires</span>
                  <span className="text-[10px] font-bold text-gray-850 dark:text-white block">
                    {card.expMonth}/{card.expYear.substring(2)}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* 2. Payouts Bank Account Section (Lender specific) */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-6">
        <div className="pb-4 border-b border-gray-100 dark:border-gray-850 text-left">
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Landmark className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
            Lender Payout Accounts
          </h3>
          <p className="text-[11px] text-gray-455 mt-0.5">Where your peer-to-peer appliance rental payouts are dispatched</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 items-start">
          
          {/* Bank Account info */}
          <div className="space-y-4 p-5 rounded-2xl bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
                Primary Account
              </span>
              <span className="inline-flex items-center gap-0.5 text-[8px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">
                <ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" />
                Active
              </span>
            </div>
            
            <input
              type="text"
              value={bankAccount}
              onChange={(e) => setBankAccount(e.target.value)}
              className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-bold focus:outline-none"
            />
            <button
              onClick={handleUpdateBank}
              className="h-8 px-3 rounded-lg border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 text-[10px] font-black transition-all active:scale-95 cursor-pointer"
            >
              Update Bank Account
            </button>
          </div>

          {/* UPI Account info */}
          <div className="space-y-4 p-5 rounded-2xl bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
              Default UPI ID
            </span>
            <input
              type="text"
              value={upi}
              onChange={(e) => setUpi(e.target.value)}
              className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-bold focus:outline-none"
            />
            <button
              onClick={handleUpdateUpi}
              className="h-8 px-3 rounded-lg border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 text-[10px] font-black transition-all active:scale-95 cursor-pointer"
            >
              Update UPI ID
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
