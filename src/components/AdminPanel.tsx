import { useState, useRef } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'shop' | 'ranks' | 'users'>('shop');
  
  // Ranks state
  const [newRankData, setNewRankData] = useState({
    name: '',
    displayName: '',
    color: '#8B5CF6',
    price: 0,
    emoji: '👑'
  });
  const [giveRankData, setGiveRankData] = useState({
    userEmail: '',
    rankName: ''
  });

  // Shop state
  const [newItemData, setNewItemData] = useState({
    name: '',
    type: 'AVATAR' as 'AVATAR' | 'THEME',
    price: 0,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Users state
  const [addCoinsData, setAddCoinsData] = useState({
    userEmail: '',
    amount: 100,
  });

  // Queries
  const shopItems = useQuery(api.shop.list);
  const ranks = useQuery(api.ranks.list);
  
  // Mutations
  const createRank = useMutation(api.ranks.createRank);
  const deleteRank = useMutation(api.ranks.deleteRank);
  const giveRankToUser = useMutation(api.ranks.giveRankToUser);
  const deleteShopItem = useMutation(api.shop.deleteItem);
  const generateUploadUrl = useMutation(api.shop.generateUploadUrl);
  const addItem = useMutation(api.shop.addItem);
  const addCoinsToUser = useMutation(api.admin.addCoinsToUser);

  if (!isOpen) return null;

  // Handlers
  const handleCreateRank = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createRank(newRankData);
      toast.success('Rank created successfully!');
      setNewRankData({ name: '', displayName: '', color: '#8B5CF6', price: 0, emoji: '👑' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create rank');
    }
  };

  const handleDeleteRank = async (rankId: string) => {
    try {
      await deleteRank({ rankId: rankId as any });
      toast.success('Rank deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete rank');
    }
  };

  const handleGiveRank = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await giveRankToUser(giveRankData);
      toast.success('Rank given to user successfully!');
      setGiveRankData({ userEmail: '', rankName: '' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to give rank');
    }
  };

  const handleCreateShopItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      toast.error("Please select an image.");
      return;
    }
    try {
      const postUrl = await generateUploadUrl();
      const result = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": imageFile.type },
        body: imageFile,
      });
      const { storageId } = await result.json();
      await addItem({ ...newItemData, storageId });
      toast.success("Shop item created successfully!");
      setNewItemData({ name: '', type: 'AVATAR', price: 0 });
      setImageFile(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = '';
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create shop item");
    }
  };

  const handleAddCoins = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addCoinsToUser(addCoinsData);
      toast.success(`Added ${addCoinsData.amount} coins to ${addCoinsData.userEmail}`);
      setAddCoinsData({ userEmail: '', amount: 100 });
    } catch (error: any) {
      toast.error(error.message || "Failed to add coins");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-bg-dark rounded-3xl p-4 sm:p-6 max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">⚙️ Admin Panel</h2>
          <button onClick={onClose} className="text-2xl hover:bg-primary/10 rounded-full p-2 transition-colors">✕</button>
        </div>

        <div className="flex space-x-2 mb-6">
          {['shop', 'ranks', 'users'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-2xl font-semibold transition-all capitalize ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-primary to-secondary text-white'
                  : 'bg-primary/10 hover:bg-primary/20'
              }`}
            >
              {tab === 'shop' ? '🛒' : tab === 'ranks' ? '👑' : '👥'} {tab}
            </button>
          ))}
        </div>

        {activeTab === 'shop' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-4">Create New Shop Item</h3>
              <form onSubmit={handleCreateShopItem} className="bg-primary/10 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <input type="text" value={newItemData.name} onChange={(e) => setNewItemData({...newItemData, name: e.target.value})} placeholder="Item Name" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <input type="number" value={newItemData.price} onChange={(e) => setNewItemData({...newItemData, price: parseInt(e.target.value) || 0})} placeholder="Price" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <select value={newItemData.type} onChange={(e) => setNewItemData({...newItemData, type: e.target.value as any})} className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required>
                  <option value="AVATAR">Avatar</option>
                  <option value="THEME">Theme</option>
                </select>
                <input type="file" accept="image/*" ref={imageInputRef} onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="w-full p-2 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-xl hover:bg-primary-hover transition-colors font-semibold md:col-span-2 lg:col-span-4">Create Item</button>
              </form>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Existing Shop Items</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {shopItems?.map((item) => (
                  <div key={item._id} className="bg-white/50 dark:bg-bg-dark/50 rounded-2xl p-4">
                    {item.url && <img src={item.url} alt={item.name} className="w-full h-32 object-cover rounded-lg mb-3" />}
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-sm text-primary">🪙 {item.price}</div>
                    <div className="text-xs text-text-dark/60 dark:text-text-light/60 mb-3">{item.type}</div>
                    <button onClick={() => deleteShopItem({ id: item._id })} className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors w-full">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ranks' && (
          <div className="space-y-6">
            <div className="bg-primary/10 rounded-2xl p-4">
              <h3 className="text-xl font-bold mb-4">Create New Rank</h3>
              <form onSubmit={handleCreateRank} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" value={newRankData.name} onChange={(e) => setNewRankData({...newRankData, name: e.target.value})} placeholder="Rank Name (ID)" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <input type="text" value={newRankData.displayName} onChange={(e) => setNewRankData({...newRankData, displayName: e.target.value})} placeholder="Display Name" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <input type="color" value={newRankData.color} onChange={(e) => setNewRankData({...newRankData, color: e.target.value})} className="w-full h-12 rounded-xl border border-primary/20" />
                <input type="number" value={newRankData.price} onChange={(e) => setNewRankData({...newRankData, price: parseInt(e.target.value) || 0})} placeholder="Price" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <input type="text" value={newRankData.emoji} onChange={(e) => setNewRankData({...newRankData, emoji: e.target.value})} placeholder="Emoji" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" />
                <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-xl hover:bg-primary-hover transition-colors font-semibold">Create Rank</button>
              </form>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Existing Ranks</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ranks?.map((rank) => (
                  <div key={rank._id} className="bg-white/50 dark:bg-bg-dark/50 rounded-2xl p-4 text-center">
                    <div className="text-3xl mb-2">{rank.emoji}</div>
                    <div className="font-bold text-lg" style={{ color: rank.color }}>{rank.displayName}</div>
                    <div className="text-sm text-text-dark/60 dark:text-text-light/60">ID: {rank.name}</div>
                    <div className="text-primary font-bold mb-3">🪙 {rank.price}</div>
                    <button onClick={() => handleDeleteRank(rank._id)} className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors w-full">Delete Rank</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="bg-secondary/10 rounded-2xl p-4">
              <h3 className="text-xl font-bold mb-4">Give Rank to User</h3>
              <form onSubmit={handleGiveRank} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input type="email" value={giveRankData.userEmail} onChange={(e) => setGiveRankData({...giveRankData, userEmail: e.target.value})} placeholder="user@example.com" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <select value={giveRankData.rankName} onChange={(e) => setGiveRankData({...giveRankData, rankName: e.target.value})} className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required>
                  <option value="">Select Rank</option>
                  {ranks?.map((rank) => <option key={rank._id} value={rank.name}>{rank.displayName}</option>)}
                </select>
                <button type="submit" className="w-full bg-secondary text-white py-3 px-4 rounded-xl hover:bg-secondary/80 transition-colors font-semibold">Give Rank</button>
              </form>
            </div>
            <div className="bg-primary/10 rounded-2xl p-4">
              <h3 className="text-xl font-bold mb-4">Add Coins to User</h3>
              <form onSubmit={handleAddCoins} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input type="email" value={addCoinsData.userEmail} onChange={(e) => setAddCoinsData({...addCoinsData, userEmail: e.target.value})} placeholder="user@example.com" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <input type="number" value={addCoinsData.amount} onChange={(e) => setAddCoinsData({...addCoinsData, amount: parseInt(e.target.value) || 0})} placeholder="Amount" className="w-full p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20" required />
                <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-xl hover:bg-primary-hover transition-colors font-semibold">Add Coins</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
