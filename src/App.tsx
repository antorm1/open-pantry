import React, { useState } from 'react';
import { Wheat, Package, Users, Calendar, ShoppingCart, AlertTriangle, CheckCircle2, Clock, Plus, TrendingUp, Heart, MapPin, BarChart3, Settings, Download, Upload } from 'lucide-react';

type FoodCategory = 'grains' | 'protein' | 'vegetables' | 'fruits' | 'dairy' | 'canned' | 'beverages' | 'snacks';
type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  quantity: number;
  unit: string;
  status: InventoryStatus;
  expiryDate: string;
  addedDate: string;
  addedBy: string;
  allergens?: string[];
  nutritionalInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

interface Donation {
  id: string;
  donor: {
    name: string;
    type: 'individual' | 'business' | 'organization';
    contact: string;
  };
  items: { name: string; quantity: number; unit: string; category: FoodCategory }[];
  date: string;
  notes?: string;
  status: 'received' | 'distributed' | 'expired';
  acknowledgedBy?: string;
}

interface FamilyProfile {
  id: string;
  householdName: string;
  members: number;
  children: number;
  dietaryRestrictions: string[];
  visitHistory: { date: string; itemsPicked: string[]; volunteer: string }[];
  contact: string;
  registeredDate: string;
  visitCount: number;
}

interface DistributionEvent {
  id: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  registeredFamilies: number;
  volunteersAssigned: number;
  itemsAvailable: string[];
  status: 'upcoming' | 'ongoing' | 'completed';
}

const SAMPLE_INVENTORY: FoodItem[] = [
  {
    id: 'INV-001',
    name: 'Maize Flour',
    category: 'grains',
    quantity: 45,
    unit: 'kg',
    status: 'in_stock',
    expiryDate: '2026-12-01',
    addedDate: '2026-05-10',
    addedBy: 'Mary W.',
    nutritionalInfo: { calories: 364, protein: 8, carbs: 76, fat: 3.5 }
  },
  {
    id: 'INV-002',
    name: 'Rice',
    category: 'grains',
    quantity: 8,
    unit: 'kg',
    status: 'in_stock',
    expiryDate: '2027-03-15',
    addedDate: '2026-04-20',
    addedBy: 'John D.',
    nutritionalInfo: { calories: 360, protein: 7, carbs: 80, fat: 0.7 }
  },
  {
    id: 'INV-003',
    name: 'Canned Beans',
    category: 'canned',
    quantity: 12,
    unit: 'cans',
    status: 'in_stock',
    expiryDate: '2027-06-01',
    addedDate: '2026-05-01',
    addedBy: 'Grace M.',
    allergens: [],
    nutritionalInfo: { calories: 127, protein: 9, carbs: 23, fat: 0.5 }
  },
  {
    id: 'INV-004',
    name: 'Cooking Oil',
    category: 'snacks',
    quantity: 3,
    unit: 'liters',
    status: 'low_stock',
    expiryDate: '2026-09-30',
    addedDate: '2026-03-15',
    addedBy: 'Peter N.',
    nutritionalInfo: { calories: 884, protein: 0, carbs: 0, fat: 100 }
  },
  {
    id: 'INV-005',
    name: 'Milk Powder',
    category: 'dairy',
    quantity: 2,
    unit: 'kg',
    status: 'low_stock',
    expiryDate: '2026-08-15',
    addedDate: '2026-02-20',
    addedBy: 'Sarah K.',
    allergens: ['dairy'],
    nutritionalInfo: { calories: 496, protein: 27, carbs: 38, fat: 26 }
  },
  {
    id: 'INV-006',
    name: 'Tomato Paste',
    category: 'vegetables',
    quantity: 0,
    unit: 'tins',
    status: 'out_of_stock',
    expiryDate: '2027-01-01',
    addedDate: '2026-01-10',
    addedBy: 'James O.'
  }
];

const SAMPLE_DONATIONS: Donation[] = [
  {
    id: 'DON-001',
    donor: {
      name: 'Safaricom PLC',
      type: 'business',
      contact: 'donations@safaricom.co.ke'
    },
    items: [
      { name: 'Rice', quantity: 20, unit: 'kg', category: 'grains' },
      { name: 'Maize Flour', quantity: 10, unit: 'kg', category: 'grains' },
      { name: 'Cooking Oil', quantity: 5, unit: 'liters', category: 'canned' }
    ],
    date: '2026-06-10',
    notes: 'Monthly corporate donation for community food program',
    status: 'received',
    acknowledgedBy: 'Mary W.'
  },
  {
    id: 'DON-002',
    donor: {
      name: 'Jane Smith',
      type: 'individual',
      contact: '+254700000100'
    },
    items: [
      { name: 'Canned Vegetables', quantity: 8, unit: 'cans', category: 'canned' }
    ],
    date: '2026-06-12',
    status: 'received',
    acknowledgedBy: 'John D.'
  },
  {
    id: 'DON-003',
    donor: {
      name: 'Kibera Community Church',
      type: 'organization',
      contact: 'info@kiberachurch.org'
    },
    items: [
      { name: 'Beans', quantity: 25, unit: 'kg', category: 'protein' },
      { name: 'Maize', quantity: 30, unit: 'kg', category: 'grains' }
    ],
    date: '2026-06-14',
    notes: 'Harvest donation from church community garden',
    status: 'received',
    acknowledgedBy: 'Grace M.'
  }
];

const SAMPLE_FAMILIES: FamilyProfile[] = [
  {
    id: 'FAM-001',
    householdName: 'Kamau Family',
    members: 4,
    children: 2,
    dietaryRestrictions: [],
    visitHistory: [
      { date: '2026-05-20', itemsPicked: ['Rice', 'Beans', 'Cooking Oil'], volunteer: 'Mary W.' },
      { date: '2026-05-06', itemsPicked: ['Maize Flour', 'Canned Beans'], volunteer: 'John D.' }
    ],
    contact: '+254700000200',
    registeredDate: '2026-01-15',
    visitCount: 6
  },
  {
    id: 'FAM-002',
    householdName: 'Wanjiku Family',
    members: 3,
    children: 1,
    dietaryRestrictions: ['gluten-free'],
    visitHistory: [
      { date: '2026-05-18', itemsPicked: ['Rice', 'Canned Fish'], volunteer: 'Grace M.' },
      { date: '2026-05-04', itemsPicked: ['Maize Flour', 'Beans'], volunteer: 'Sarah K.' }
    ],
    contact: '+254700000300',
    registeredDate: '2026-02-01',
    visitCount: 5
  },
  {
    id: 'FAM-003',
    householdName: 'Ochieng Family',
    members: 5,
    children: 3,
    dietaryRestrictions: [],
    visitHistory: [
      { date: '2026-05-15', itemsPicked: ['Rice', 'Cooking Oil', 'Canned Beans'], volunteer: 'Peter N.' }
    ],
    contact: '+254700000400',
    registeredDate: '2026-03-10',
    visitCount: 4
  }
];

const SAMPLE_EVENTS: DistributionEvent[] = [
  {
    id: 'EVT-001',
    date: '2026-06-20',
    time: '09:00',
    location: 'Kibera Community Center',
    capacity: 50,
    registeredFamilies: 32,
    volunteersAssigned: 8,
    itemsAvailable: ['Rice', 'Maize Flour', 'Beans', 'Cooking Oil', 'Canned Food'],
    status: 'upcoming'
  },
  {
    id: 'EVT-002',
    date: '2026-06-27',
    time: '10:00',
    location: 'Kibera Community Center',
    capacity: 50,
    registeredFamilies: 28,
    volunteersAssigned: 6,
    itemsAvailable: ['Rice', 'Canned Food', 'Vegetables'],
    status: 'upcoming'
  },
  {
    id: 'EVT-003',
    date: '2026-06-13',
    time: '09:00',
    location: 'Kibera Community Center',
    capacity: 50,
    registeredFamilies: 45,
    volunteersAssigned: 10,
    itemsAvailable: ['Rice', 'Maize Flour', 'Cooking Oil'],
    status: 'completed'
  }
];

const CATEGORY_ICONS: Record<FoodCategory, string> = {
  grains: '🌾',
  protein: '🥩',
  vegetables: '🥦',
  fruits: '🍎',
  dairy: '🥛',
  canned: '🥫',
  beverages: '🥤',
  snacks: '🍿'
};

const CATEGORY_COLORS: Record<FoodCategory, string> = {
  grains: 'bg-amber-100 text-amber-800',
  protein: 'bg-red-100 text-red-800',
  vegetables: 'bg-green-100 text-green-800',
  fruits: 'bg-pink-100 text-pink-800',
  dairy: 'bg-blue-100 text-blue-800',
  canned: 'bg-purple-100 text-purple-800',
  beverages: 'bg-cyan-100 text-cyan-800',
  snacks: 'bg-orange-100 text-orange-800'
};

export default function OpenPantry() {
  const [view, setView] = useState<'inventory' | 'donations' | 'families' | 'events' | 'dashboard' | 'reports'>('dashboard');
  const [inventory, setInventory] = useState<FoodItem[]>(SAMPLE_INVENTORY);
  const [donations, setDonations] = useState<Donation[]>(SAMPLE_DONATIONS);
  const [families, setFamilies] = useState<FamilyProfile[]>(SAMPLE_FAMILIES);
  const [events, setEvents] = useState<DistributionEvent[]>(SAMPLE_EVENTS);
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const [selectedFamily, setSelectedFamily] = useState<FamilyProfile | null>(null);
  const [showItemForm, setShowItemForm] = useState(false);
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [showFamilyForm, setShowFamilyForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState<FoodCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newItem, setNewItem] = useState<Partial<FoodItem>>({
    name: '',
    category: 'grains',
    quantity: 0,
    unit: 'kg',
    expiryDate: '',
    addedBy: 'Staff'
  });
  const [newDonation, setNewDonation] = useState<Partial<Donation>>({
    donor: { name: '', type: 'individual', contact: '' },
    items: [],
    notes: ''
  });

  const totalItems = inventory.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockCount = inventory.filter(i => i.status === 'low_stock').length;
  const outOfStockCount = inventory.filter(i => i.status === 'out_of_stock').length;
  const totalFamilies = families.length;
  const upcomingEvents = events.filter(e => e.status === 'upcoming').length;
  const totalDonations = donations.length;

  const filteredInventory = inventory.filter(item => {
    if (filterCategory !== 'all' && item.category !== filterCategory) return false;
    if (!searchQuery) return true;
    return item.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const submitItem = () => {
    if (!newItem.name || !newItem.category) return;
    const item: FoodItem = {
      id: `INV-${String(inventory.length + 1).padStart(3, '0')}`,
      name: newItem.name || '',
      category: (newItem.category as FoodCategory) || 'grains',
      quantity: newItem.quantity || 0,
      unit: newItem.unit || 'kg',
      status: (newItem.quantity || 0) > 5 ? 'in_stock' : (newItem.quantity || 0) > 0 ? 'low_stock' : 'out_of_stock',
      expiryDate: newItem.expiryDate || '',
      addedDate: new Date().toISOString().split('T')[0],
      addedBy: newItem.addedBy?.toString() || 'Staff'
    };
    setInventory([item, ...inventory]);
    setShowItemForm(false);
    setNewItem({ name: '', category: 'grains', quantity: 0, unit: 'kg', expiryDate: '', addedBy: 'Staff' });
  };

  const submitDonation = () => {
    if (!newDonation.donor?.name) return;
    const donation: Donation = {
      id: `DON-${String(donations.length + 1).padStart(3, '0')}`,
      donor: newDonation.donor as Donation['donor'],
      items: newDonation.items || [],
      date: new Date().toISOString().split('T')[0],
      notes: newDonation.notes || '',
      status: 'received',
      acknowledgedBy: 'You'
    };
    setDonations([donation, ...donations]);
    setShowDonationForm(false);
  };

  const registerFamily = () => {
    alert('Family registration submitted! They can now access pantry services.');
    setShowFamilyForm(false);
  };

  const distributeItem = (itemId: string) => {
    setInventory(prev => prev.map(item => {
      if (item.id === itemId && item.quantity > 0) {
        return { ...item, quantity: Math.max(0, item.quantity - 1) };
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-2 rounded-xl">
                <Wheat className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">OpenPantry</h1>
                <p className="text-sm text-gray-500">Community Food Pantry Management</p>
              </div>
            </div>
            <nav className="flex gap-2">
              <button onClick={() => setView('dashboard')} className={`px-3 py-2 rounded-lg font-medium transition ${view === 'dashboard' ? 'bg-amber-100 text-amber-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <BarChart3 className="w-4 h-4 inline mr-1" />
                Dashboard
              </button>
              <button onClick={() => setView('inventory')} className={`px-3 py-2 rounded-lg font-medium transition ${view === 'inventory' ? 'bg-amber-100 text-amber-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Package className="w-4 h-4 inline mr-1" />
                Inventory
              </button>
              <button onClick={() => setView('donations')} className={`px-3 py-2 rounded-lg font-medium transition ${view === 'donations' ? 'bg-amber-100 text-amber-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Heart className="w-4 h-4 inline mr-1" />
                Donations
              </button>
              <button onClick={() => setView('families')} className={`px-3 py-2 rounded-lg font-medium transition ${view === 'families' ? 'bg-amber-100 text-amber-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Users className="w-4 h-4 inline mr-1" />
                Families
              </button>
              <button onClick={() => setView('events')} className={`px-3 py-2 rounded-lg font-medium transition ${view === 'events' ? 'bg-amber-100 text-amber-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Calendar className="w-4 h-4 inline mr-1" />
                Events
              </button>
            </nav>
          </div>
        </div>
      </header>

      {view === 'dashboard' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Pantry Dashboard</h2>
            <p className="text-gray-600">Kibera Community Food Pantry • Thank you for your service</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <Package className="w-8 h-8 text-blue-600" />
                <span className="text-sm text-gray-500">Items</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{totalItems.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Total Units in Stock</div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
                <span className="text-sm text-gray-500">Alerts</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{lowStockCount + outOfStockCount}</div>
              <div className="text-sm text-gray-600">Items Needing Attention</div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <Users className="w-8 h-8 text-green-600" />
                <span className="text-sm text-gray-500">Active</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{totalFamilies}</div>
              <div className="text-sm text-gray-600">Registered Families</div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <Calendar className="w-8 h-8 text-purple-600" />
                <span className="text-sm text-gray-500">Next</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{upcomingEvents}</div>
              <div className="text-sm text-gray-600">Upcoming Distribution</div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Recent Activity</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
            </div>
            <div className="space-y-3">
              {donations.slice(0, 3).map(donation => (
                <div key={donation.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="font-medium text-gray-800">{donation.donor.name}</p>
                      <p className="text-sm text-gray-500">{donation.items.length} items donated</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{donation.date}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {view === 'inventory' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Food Inventory</h2>
              <p className="text-gray-600">{inventory.length} items tracked</p>
            </div>
            <button
              onClick={() => setShowItemForm(true)}
              className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition"
            >
              <Plus className="w-5 h-5" />
              Add Item
            </button>
          </div>

          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search inventory..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value as FoodCategory | 'all')}
              className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {Object.entries(CATEGORY_ICONS).map(([key, icon]) => (
                <option key={key} value={key}>{icon} {key}</option>
              ))}
            </select>
          </div>

          {showItemForm && (
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 mb-6">
              <h3 className="text-lg font-bold mb-4">Add Inventory Item</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Item Name</label>
                  <input
                    type="text"
                    value={newItem.name}
                    onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Enter item name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={newItem.category}
                    onChange={e => setNewItem({ ...newItem, category: e.target.value as FoodCategory })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    {Object.keys(CATEGORY_ICONS).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Quantity</label>
                  <input
                    type="number"
                    value={newItem.quantity}
                    onChange={e => setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Unit</label>
                  <select
                    value={newItem.unit}
                    onChange={e => setNewItem({ ...newItem, unit: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option>kg</option>
                    <option>liters</option>
                    <option>cans</option>
                    <option>packets</option>
                    <option>pieces</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={newItem.expiryDate}
                    onChange={e => setNewItem({ ...newItem, expiryDate: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={submitItem} disabled={!newItem.name} className="flex-1 bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700 disabled:bg-gray-300">
                  Add to Inventory
                </button>
                <button onClick={() => setShowItemForm(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {filteredInventory.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`bg-white rounded-xl shadow-sm border p-4 cursor-pointer hover:shadow-md transition ${
                  item.status === 'out_of_stock' ? 'border-red-200' :
                  item.status === 'low_stock' ? 'border-yellow-200' :
                  'border-gray-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-3xl">{CATEGORY_ICONS[item.category]}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-800">{item.name}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${CATEGORY_COLORS[item.category]}`}>
                          {item.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Qty: <strong className="text-gray-800">{item.quantity} {item.unit}</strong></span>
                        <span>Expires: {new Date(item.expiryDate).toLocaleDateString()}</span>
                        <span>Added: {item.addedDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {item.status === 'out_of_stock' && <AlertTriangle className="w-5 h-5 text-red-500" />}
                    {item.status === 'low_stock' && <AlertTriangle className="w-5 h-5 text-yellow-500" />}
                    {item.status === 'in_stock' && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {view === 'families' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Registered Families</h2>
              <p className="text-gray-600">{families.length} families registered</p>
            </div>
            <button
              onClick={() => setShowFamilyForm(true)}
              className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition"
            >
              <Plus className="w-5 h-5" />
              Register Family
            </button>
          </div>

          {showFamilyForm && (
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 mb-6">
              <h3 className="text-lg font-bold mb-4">Register New Family</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Household Name</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-lg" placeholder="e.g., Kamau Family" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Contact</label>
                  <input type="tel" className="w-full px-3 py-2 border rounded-lg" placeholder="+254700000000" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Total Members</label>
                  <input type="number" className="w-full px-3 py-2 border rounded-lg" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Children</label>
                  <input type="number" className="w-full px-3 py-2 border rounded-lg" placeholder="0" />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={registerFamily} className="flex-1 bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700">
                  Register Family
                </button>
                <button onClick={() => setShowFamilyForm(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {families.map(family => (
              <div
                key={family.id}
                onClick={() => setSelectedFamily(family)}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-amber-100 text-amber-700 p-3 rounded-lg">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{family.householdName}</h3>
                      <p className="text-sm text-gray-500">{family.members} members ({family.children} children)</p>
                      <p className="text-xs text-gray-400">Registered: {family.registeredDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-700">{family.visitCount} visits</p>
                    <p className="text-xs text-gray-500">Last: {family.visitHistory[0]?.date || 'Never'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {view === 'events' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Distribution Events</h2>
              <p className="text-gray-600">Manage and track food distribution events</p>
            </div>
            <button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition">
              <Plus className="w-5 h-5" />
              Create Event
            </button>
          </div>

          <div className="space-y-4">
            {events.map(event => (
              <div key={event.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-800">{event.location}</h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                        event.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                        event.status === 'ongoing' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {event.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 flex items-center gap-4">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {event.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {event.time}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <span>👨‍👩‍👧‍👦 {event.registeredFamilies}/{event.capacity} families</span>
                  <span>👥 {event.volunteersAssigned} volunteers</span>
                  <span>📦 {event.itemsAvailable.length} item types</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedItem(null)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{CATEGORY_ICONS[selectedItem.category]}</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedItem.name}</h3>
                  <span className="text-xs text-gray-500">{selectedItem.id}</span>
                </div>
              </div>
              <button onClick={() => setSelectedItem(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Quantity</span>
                <span className="font-bold text-lg {selectedItem.quantity < 5 ? 'text-red-600' : 'text-green-600'}">{selectedItem.quantity} {selectedItem.unit}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Category</span>
                <span className={`px-2 py-1 rounded text-xs ${CATEGORY_COLORS[selectedItem.category]}`}>{selectedItem.category}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Expiry Date</span>
                <span className="font-medium">{new Date(selectedItem.expiryDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Added By</span>
                <span className="font-medium">{selectedItem.addedBy}</span>
              </div>
              {selectedItem.allergens && selectedItem.allergens.length > 0 && (
                <div className="py-2">
                  <span className="text-sm text-red-600 font-medium">⚠ Allergens: {selectedItem.allergens.join(', ')}</span>
                </div>
              )}
              {selectedItem.nutritionalInfo && (
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Nutrition (per serving)</p>
                  <div className="flex gap-3 text-xs">
                    <span>Calories: {selectedItem.nutritionalInfo.calories}</span>
                    <span>Protein: {selectedItem.nutritionalInfo.protein}g</span>
                    <span>Carbs: {selectedItem.nutritionalInfo.carbs}g</span>
                    <span>Fat: {selectedItem.nutritionalInfo.fat}g</span>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => { distributeItem(selectedItem.id); setSelectedItem(null); }}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Distribute 1 Unit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
