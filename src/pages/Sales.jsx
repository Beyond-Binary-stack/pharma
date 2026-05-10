import React, { useState } from 'react';
import { 
  Plus, 
  ShoppingCart, 
  Search, 
  Trash2,
  CheckCircle2,
  Calculator
} from 'lucide-react';
import { Card, Badge, Button } from '../components/common';
import { mockMedicines, mockSales } from '../data/mockData';

export default function Sales() {
  const [sales, setSales] = useState(mockSales);
  const [selectedMedicine, setSelectedMedicine] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [successMessage, setSuccessMessage] = useState(false);

  const handleRecordSale = (e) => {
    e.preventDefault();
    if (!selectedMedicine || quantity <= 0) return;

    const med = mockMedicines.find(m => m.id === selectedMedicine);
    if (!med) return;

    const newSale = {
      id: `S${sales.length + 1}`,
      medicineName: med.name,
      quantity: parseInt(quantity),
      totalPrice: med.price * quantity,
      date: new Date().toISOString()
    };

    setSales([newSale, ...sales]);
    setSuccessMessage(true);
    setSelectedMedicine('');
    setQuantity(1);

    setTimeout(() => setSuccessMessage(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Sales Terminal</h1>
          <p className="text-slate-500 mt-1">Record new sales and view transaction history.</p>
        </div>
        {successMessage && (
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <CheckCircle2 size={18} />
            <span className="text-sm font-bold">Sale recorded successfully!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Record Sale Form */}
        <Card title="Record New Sale" icon={<Plus size={20} />} className="h-fit">
          <form onSubmit={handleRecordSale} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Select Medicine</label>
              <select 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-slate-800 cursor-pointer"
                value={selectedMedicine}
                onChange={(e) => setSelectedMedicine(e.target.value)}
                required
              >
                <option value="">Choose a medicine...</option>
                {mockMedicines.filter(m => m.quantity > 0).map(med => (
                  <option key={med.id} value={med.id}>{med.name} (${med.price}/unit)</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Quantity</label>
              <input 
                type="number" 
                min="1"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-slate-800"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Subtotal</span>
                <span className="text-slate-800 font-bold">
                  ${selectedMedicine ? (mockMedicines.find(m => m.id === selectedMedicine).price * quantity).toFixed(2) : '0.00'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Tax (0%)</span>
                <span className="text-slate-800 font-bold">$0.00</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between">
                <span className="text-slate-800 font-bold">Total</span>
                <span className="text-primary-600 font-extrabold text-lg">
                  ${selectedMedicine ? (mockMedicines.find(m => m.id === selectedMedicine).price * quantity).toFixed(2) : '0.00'}
                </span>
              </div>
            </div>

            <Button type="submit" className="w-full py-3">
              <ShoppingCart size={18} /> Complete Transaction
            </Button>
          </form>
        </Card>

        {/* Recent Sales Table */}
        <Card title="Transaction History" icon={<Calculator size={20} />} className="lg:col-span-2 !p-0 overflow-hidden border-none shadow-premium">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-50">
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Medicine</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Qty</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {sales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4 text-sm font-bold text-slate-400">{sale.id}</td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-700">{sale.medicineName}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-bold">{sale.quantity}</td>
                    <td className="px-6 py-4 text-sm text-primary-600 font-bold">${sale.totalPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                      {new Date(sale.date).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
