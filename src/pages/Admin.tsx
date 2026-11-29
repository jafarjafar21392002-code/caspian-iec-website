import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Newspaper, Users, Settings, LogOut, Plus,
  Edit, Trash2, Save, X, ChevronDown, ChevronUp, Eye
} from 'lucide-react';
import { AppContext, NewsItem, BoardMember, SiteSettings } from '../App';

type Tab = 'dashboard' | 'news' | 'members' | 'settings';

export default function Admin() {
  const { news, setNews, boardMembers, setBoardMembers, isAdmin, setIsAdmin, siteSettings, setSiteSettings } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  if (!isAdmin) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = () => {
    setIsAdmin(false);
    navigate('/');
  };

  const tabs = [
    { id: 'dashboard' as Tab, label: 'داشبورد', icon: LayoutDashboard },
    { id: 'news' as Tab, label: 'مدیریت اخبار', icon: Newspaper },
    { id: 'members' as Tab, label: 'اعضای هیات مدیره', icon: Users },
    { id: 'settings' as Tab, label: 'تنظیمات سایت', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-primary-dark text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold">ک</span>
            </div>
            {sidebarOpen && <span className="font-bold text-sm">پنل مدیریت</span>}
          </div>
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-white/70 hover:bg-primary/50 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm">{tab.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-2 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-300 hover:bg-red-500/20 transition-all"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">خروج</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            {sidebarOpen ? <ChevronDown className="w-5 h-5 rotate-90" /> : <ChevronUp className="w-5 h-5 rotate-90" />}
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">خوش آمدید، مدیر سیستم</span>
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-primary" />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'dashboard' && <Dashboard news={news} boardMembers={boardMembers} />}
          {activeTab === 'news' && <NewsManagement news={news} setNews={setNews} />}
          {activeTab === 'members' && <MembersManagement members={boardMembers} setMembers={setBoardMembers} />}
          {activeTab === 'settings' && <SettingsPanel settings={siteSettings} setSettings={setSiteSettings} />}
        </div>
      </main>
    </div>
  );
}

// Dashboard Component
function Dashboard({ news, boardMembers }: { news: NewsItem[], boardMembers: BoardMember[] }) {
  const stats = [
    { label: 'تعداد اخبار', value: news.length, color: 'bg-blue-500' },
    { label: 'اعضای هیات مدیره', value: boardMembers.length, color: 'bg-green-500' },
    { label: 'بازدید امروز', value: '۱۲۴', color: 'bg-purple-500' },
    { label: 'واحدهای صنعتی', value: '۱۵۰+', color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">داشبورد</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
            <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">آخرین اخبار</h3>
          <div className="space-y-3">
            {news.slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800 line-clamp-1">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">اعضای هیات مدیره</h3>
          <div className="space-y-3">
            {boardMembers.map((member) => (
              <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{member.name}</p>
                  <p className="text-xs text-primary">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// News Management Component
function NewsManagement({ news, setNews }: { news: NewsItem[], setNews: React.Dispatch<React.SetStateAction<NewsItem[]>> }) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', image: '', date: '', category: 'اخبار' });

  const handleAdd = () => {
    const newItem: NewsItem = {
      id: Date.now(),
      title: formData.title,
      content: formData.content,
      image: formData.image || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
      date: formData.date || '۱۴۰۳/۰۶/۲۰',
      category: formData.category
    };
    setNews([...news, newItem]);
    setFormData({ title: '', content: '', image: '', date: '', category: 'اخبار' });
    setShowForm(false);
  };

  const handleEdit = (item: NewsItem) => {
    setEditingId(item.id);
    setFormData({ title: item.title, content: item.content, image: item.image, date: item.date, category: item.category });
    setShowForm(true);
  };

  const handleUpdate = () => {
    setNews(news.map(item => item.id === editingId ? { ...item, ...formData } : item));
    setEditingId(null);
    setShowForm(false);
    setFormData({ title: '', content: '', image: '', date: '', category: 'اخبار' });
  };

  const handleDelete = (id: number) => {
    if (confirm('آیا از حذف این خبر اطمینان دارید؟')) {
      setNews(news.filter(item => item.id !== id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">مدیریت اخبار</h2>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); setFormData({ title: '', content: '', image: '', date: '', category: 'اخبار' }); }}
          className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          افزودن خبر جدید
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6 border border-primary/20">
          <h3 className="font-bold text-gray-800 mb-4">{editingId ? 'ویرایش خبر' : 'افزودن خبر جدید'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="عنوان خبر"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="تاریخ (مثال: ۱۴۰۳/۰۶/۲۰)"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="لینک تصویر"
              value={formData.image}
              onChange={(e) => setFormData({...formData, image: e.target.value})}
              className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="اخبار">اخبار</option>
              <option value="رویدادها">رویدادها</option>
              <option value="آموزش">آموزش</option>
            </select>
            <textarea
              placeholder="متن خبر"
              rows={3}
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              className="md:col-span-2 p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary resize-none"
            />
          </div>
          <div className="flex gap-2 mt-4">
            <button
              onClick={editingId ? handleUpdate : handleAdd}
              className="bg-secondary hover:bg-secondary-dark text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              {editingId ? 'بروزرسانی' : 'ذخیره'}
            </button>
            <button
              onClick={() => { setShowForm(false); setEditingId(null); }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <X className="w-4 h-4" />
              انصراف
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-right p-4 text-sm font-medium text-gray-600">عنوان</th>
              <th className="text-right p-4 text-sm font-medium text-gray-600">دسته‌بندی</th>
              <th className="text-right p-4 text-sm font-medium text-gray-600">تاریخ</th>
              <th className="text-center p-4 text-sm font-medium text-gray-600">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {news.map((item) => (
              <tr key={item.id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <span className="text-sm font-medium text-gray-800 line-clamp-1">{item.title}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{item.category}</span>
                </td>
                <td className="p-4 text-sm text-gray-600">{item.date}</td>
                <td className="p-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Members Management Component
function MembersManagement({ members, setMembers }: { members: BoardMember[], setMembers: React.Dispatch<React.SetStateAction<BoardMember[]>> }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', role: '', image: '' });

  const handleAdd = () => {
    const newMember: BoardMember = {
      id: Date.now(),
      name: formData.name,
      role: formData.role,
      image: formData.image
    };
    setMembers([...members, newMember]);
    setFormData({ name: '', role: '', image: '' });
    setShowForm(false);
  };

  const handleEdit = (member: BoardMember) => {
    setEditingId(member.id);
    setFormData({ name: member.name, role: member.role, image: member.image });
    setShowForm(true);
  };

  const handleUpdate = () => {
    setMembers(members.map(m => m.id === editingId ? { ...m, ...formData } : m));
    setEditingId(null);
    setShowForm(false);
    setFormData({ name: '', role: '', image: '' });
  };

  const handleDelete = (id: number) => {
    if (confirm('آیا از حذف این عضو اطمینان دارید؟')) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">اعضای هیات مدیره</h2>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); setFormData({ name: '', role: '', image: '' }); }}
          className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          افزودن عضو
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6 border border-primary/20">
          <h3 className="font-bold text-gray-800 mb-4">{editingId ? 'ویرایش عضو' : 'افزودن عضو جدید'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="نام و نام خانوادگی"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="سمت"
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="لینک تصویر (اختیاری)"
              value={formData.image}
              onChange={(e) => setFormData({...formData, image: e.target.value})}
              className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex gap-2 mt-4">
            <button
              onClick={editingId ? handleUpdate : handleAdd}
              className="bg-secondary hover:bg-secondary-dark text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              {editingId ? 'بروزرسانی' : 'ذخیره'}
            </button>
            <button
              onClick={() => { setShowForm(false); setEditingId(null); }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <X className="w-4 h-4" />
              انصراف
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map((member) => (
          <div key={member.id} className="bg-white rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Users className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{member.name}</h3>
              <p className="text-sm text-primary">{member.role}</p>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => handleEdit(member)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(member.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Settings Panel Component
function SettingsPanel({ settings, setSettings }: { settings: SiteSettings, setSettings: React.Dispatch<React.SetStateAction<SiteSettings>> }) {
  const [formData, setFormData] = useState<SiteSettings>(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">تنظیمات سایت</h2>

      {saved && (
        <div className="bg-secondary/10 text-secondary p-4 rounded-xl mb-6 text-center font-medium">
          ✓ تنظیمات با موفقیت ذخیره شد
        </div>
      )}

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">نام سایت</label>
            <input
              type="text"
              value={formData.siteName}
              onChange={(e) => setFormData({...formData, siteName: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">توضیحات سایت</label>
            <input
              type="text"
              value={formData.siteDescription}
              onChange={(e) => setFormData({...formData, siteDescription: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">آدرس</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">تلفن</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ایمیل</label>
            <input
              type="text"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">شماره‌های اضطراری</label>
            <input
              type="text"
              value={formData.emergencyNumbers}
              onChange={(e) => setFormData({...formData, emergencyNumbers: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        <button
          onClick={handleSave}
          className="mt-6 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Save className="w-5 h-5" />
          ذخیره تنظیمات
        </button>
      </div>
    </div>
  );
}
