import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Download,
  Pill
} from 'lucide-react';
import { Card, Badge, Button, Modal } from '../components/common';
import { mockMedicines, categories } from '../data/mockData';

export default function Medicines() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [medicines, setMedicines] = useState(mockMedicines);
  const [editingMedicine, setEditingMedicine] = useState(null);

  const filteredMedicines = medicines.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusVariant = (status) => {
    switch (status) {
      case 'In Stock': return 'success';
      case 'Low Stock': return 'warning';
      case 'Expiring Soon': return 'warning';
      case 'Expired': return 'danger';
      default: return 'default';
    }
  };

  const handleOpenModal = (medicine = null) => {
    setEditingMedicine(medicine);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingMedicine(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-500 mt-1">Manage and track your medicine stock efficiently.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md">
            <Download size={18} /> Export
          </Button>
          <Button onClick={() => handleOpenModal()} className="!px-6">
            <Plus size={18} /> Add Medicine
          </Button>
        </div>
      </div>

      <Card className="!p-0 border-none shadow-premium overflow-visible">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by medicine name..." 
              className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 w-full transition-all text-slate-800 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 w-full md:w-auto">
              <Filter size={16} className="text-slate-400" />
              <select 
                className="bg-transparent border-none text-sm focus:ring-0 text-slate-600 font-medium outline-none cursor-pointer"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Medicine</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Expiry Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredMedicines.map((med) => (
                <tr key={med.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                        <Pill size={20} />
                      </div>
                      <span className="font-semibold text-slate-700">{med.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium">{med.category}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-bold">{med.quantity}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-bold">${med.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                    {new Date(med.expiryDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={getStatusVariant(med.status)}>{med.status}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenModal(med)}
                        className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-50 flex items-center justify-between">
          <p className="text-sm text-slate-500 font-medium">
            Showing <span className="text-slate-800 font-bold">{filteredMedicines.length}</span> of {medicines.length} medicines
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg disabled:opacity-30" disabled>
              <ChevronLeft size={20} />
            </button>
            <button className="px-3 py-1 bg-primary-600 text-white rounded-lg text-sm font-bold shadow-md shadow-primary-100">1</button>
            <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg disabled:opacity-30" disabled>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        title={editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}
        footer={
          <>
            <Button variant="ghost" onClick={handleCloseModal}>Cancel</Button>
            <Button onClick={handleCloseModal}>{editingMedicine ? 'Update Medicine' : 'Add Medicine'}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Medicine Name</label>
              <input 
                type="text" 
                defaultValue={editingMedicine?.name || ''}
                placeholder="e.g. Amoxicillin 500mg" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Category</label>
              <select 
                defaultValue={editingMedicine?.category || ''}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-slate-800"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Price ($)</label>
              <input 
                type="number" 
                defaultValue={editingMedicine?.price || ''}
                placeholder="0.00" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Initial Quantity</label>
              <input 
                type="number" 
                defaultValue={editingMedicine?.quantity || ''}
                placeholder="0" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">Expiry Date</label>
              <input 
                type="date" 
                defaultValue={editingMedicine?.expiryDate ? new Date(editingMedicine.expiryDate).toISOString().split('T')[0] : ''}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none text-slate-800"
              />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
