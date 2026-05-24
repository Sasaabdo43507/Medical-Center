import React from 'react';

export type PaymentMethod = 'Card' | 'Fawry' | 'VodafoneCash' | 'Cash';

interface Props {
  onSelect: (method: PaymentMethod) => void;
}

const PaymentSelection: React.FC<Props> = ({ onSelect }) => {
  const [selected, setSelected] = React.useState<PaymentMethod | null>(null);

  const methods: { id: PaymentMethod; name: string; icon: string; desc: string }[] = [
    { id: 'Card', name: 'Credit Card', icon: '💳', desc: 'Secure payment via Stripe/Paymob' },
    { id: 'Fawry', name: 'Fawry Pay', icon: '⚡', desc: 'Pay via any Fawry outlet in Egypt' },
    { id: 'VodafoneCash', name: 'Vodafone Cash', icon: '📱', desc: 'Pay instantly via Vodafone Cash mobile wallet' },
    { id: 'Cash', name: 'Cash at Clinic', icon: '💵', desc: 'Pay manually when you arrive for check-up' }
  ];

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50 space-y-8">
      <h2 className="text-2xl font-black text-gray-900">Select Payment Method</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {methods.map(m => (
          <button 
            key={m.id}
            onClick={() => { setSelected(m.id); onSelect(m.id); }}
            className={`p-6 rounded-3xl border-2 text-left flex items-center gap-6 transition-all ${
              selected === m.id ? 'border-blue-600 bg-blue-50 shadow-xl' : 'border-gray-100 hover:border-blue-200'
            }`}
          >
            <div className="text-3xl bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm">{m.icon}</div>
            <div className="flex-1">
              <h3 className="font-black text-gray-900">{m.name}</h3>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">{m.desc}</p>
            </div>
            {selected === m.id && <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px]">✓</div>}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaymentSelection;
