import React from 'react';
import { Card, Badge, Button } from '../components/common';
import { BarChart3, Download, Calendar, FileText } from 'lucide-react';

export default function Reports() {
  const reports = [
    { title: 'Inventory Summary', date: 'Oct 2023', type: 'PDF' },
    { title: 'Sales Analysis Q3', date: 'Sep 2023', type: 'Excel' },
    { title: 'Expiry Forecast', date: 'Nov 2023', type: 'PDF' },
    { title: 'Supplier Performance', date: 'Aug 2023', type: 'PDF' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics & Reports</h1>
          <p className="text-slate-500 mt-1">Generate and export detailed business insights.</p>
        </div>
        <Button className="!px-6">
          <Calendar size={18} /> Schedule Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-secondary-50 text-secondary-600 rounded-2xl flex items-center justify-center mb-2">
            <BarChart3 size={24} />
          </div>
          <h3 className="font-bold text-slate-800">Sales Growth</h3>
          <p className="text-2xl font-extrabold text-secondary-600">+24.5%</p>
          <Badge variant="info">Monthly</Badge>
        </Card>
        <Card className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-2">
            <FileText size={24} />
          </div>
          <h3 className="font-bold text-slate-800">Total Orders</h3>
          <p className="text-2xl font-extrabold text-primary-600">1,284</p>
          <Badge variant="success">Active</Badge>
        </Card>
      </div>

      <Card title="Available Reports" icon={<Download size={20} />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {reports.map((report, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-primary-100 hover:bg-primary-50/30 transition-all group">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-primary-600 shadow-sm">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-700">{report.title}</h4>
                  <p className="text-xs text-slate-400 font-medium">{report.date} • {report.type}</p>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm">
                <Download size={18} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <div className="bg-gradient-to-br from-primary-600 to-secondary-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-primary-200/50">
        <div className="relative z-10 max-w-md">
          <h2 className="text-2xl font-bold mb-2">Need custom insights?</h2>
          <p className="text-primary-50/80 mb-6 font-medium">Our AI-powered analytics engine can generate custom reports based on your specific needs.</p>
          <Button variant="secondary" className="!bg-white !text-primary-700 !border-none hover:!bg-primary-50">
            Contact Support
          </Button>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <BarChart3 size={200} />
        </div>
      </div>
    </div>
  );
}
