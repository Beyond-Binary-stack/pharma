import React from 'react';
import { 
  Pill, 
  DollarSign, 
  AlertTriangle, 
  Clock, 
  XCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart
} from 'lucide-react';
import { Card, Badge } from '../components/common';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { mockMedicines, mockSales } from '../data/mockData';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 5000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const StatCard = ({ title, value, icon, trend, trendValue, colorClass }) => (
  <Card className="!p-0 border-none shadow-premium">
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${colorClass}`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {trendValue}
          </div>
        )}
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <h4 className="text-2xl font-bold text-slate-800 mt-1">{value}</h4>
      </div>
    </div>
    <div className={`h-1.5 w-full ${colorClass.split(' ')[0]}`}></div>
  </Card>
);

export default function Dashboard() {
  const totalStockValue = mockMedicines.reduce((acc, med) => acc + (med.quantity * med.price), 0);
  const lowStock = mockMedicines.filter(med => med.status === 'Low Stock').length;
  const expiringSoon = mockMedicines.filter(med => med.status === 'Expiring Soon').length;
  const expired = mockMedicines.filter(med => med.status === 'Expired').length;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1">Welcome back, Omer. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="info" className="!py-1.5 !px-4">Live Updates</Badge>
          <span className="text-sm text-slate-400 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard 
          title="Total Medicines" 
          value={mockMedicines.length} 
          icon={<Pill className="text-secondary-600" size={24} />} 
          trend="up" 
          trendValue="+12%" 
          colorClass="bg-secondary-50"
        />
        <StatCard 
          title="Stock Value" 
          value={`$${totalStockValue.toLocaleString()}`} 
          icon={<DollarSign className="text-primary-600" size={24} />} 
          trend="up" 
          trendValue="+5.4%" 
          colorClass="bg-primary-50"
        />
        <StatCard 
          title="Low Stock" 
          value={lowStock} 
          icon={<AlertTriangle className="text-amber-600" size={24} />} 
          colorClass="bg-amber-50"
        />
        <StatCard 
          title="Expiring Soon" 
          value={expiringSoon} 
          icon={<Clock className="text-orange-600" size={24} />} 
          colorClass="bg-orange-50"
        />
        <StatCard 
          title="Expired" 
          value={expired} 
          icon={<XCircle className="text-rose-600" size={24} />} 
          colorClass="bg-rose-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2" title="Sales Performance" icon={<TrendingUp size={20} />}>
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '12px'}}
                  cursor={{stroke: '#22c55e', strokeWidth: 2}}
                />
                <Area type="monotone" dataKey="sales" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Recent Activity" subtitle="Latest transactions and stock updates">
          <div className="space-y-6 mt-4">
            {mockSales.map((sale, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                  <ShoppingCart size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{sale.medicineName}</p>
                  <p className="text-xs text-slate-500">{new Date(sale.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800">-${sale.totalPrice.toFixed(2)}</p>
                  <p className="text-[10px] font-bold text-emerald-500 uppercase">Sale</p>
                </div>
              </div>
            ))}
            <button className="w-full py-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
              View All Activity
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
