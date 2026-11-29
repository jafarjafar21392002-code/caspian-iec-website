import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, createContext } from 'react';
import Home from './pages/Home';
import News from './pages/News';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';

export interface NewsItem {
  id: number;
  title: string;
  content: string;
  image: string;
  date: string;
  category: string;
}

export interface BoardMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

interface AppContextType {
  news: NewsItem[];
  setNews: React.Dispatch<React.SetStateAction<NewsItem[]>>;
  boardMembers: BoardMember[];
  setBoardMembers: React.Dispatch<React.SetStateAction<BoardMember[]>>;
  isAdmin: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
  siteSettings: SiteSettings;
  setSiteSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  address: string;
  phone: string;
  email: string;
  emergencyNumbers: string;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

const initialNews: NewsItem[] = [
  {
    id: 1,
    title: 'بازدید و افتتاح دو تعاونی موفق در شهرستان آبیک همزمان با هفته تعاون',
    content: 'همزمان با هفته تعاون، دو شرکت تعاونی موفق و فعال در حوزه‌های دامپروری و صنایع شیمیایی در شهرستان آبیک با حضور جمعی از مسئولان استانی و شهرستانی مورد بازدید و افتتاح قرار گرفتند.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop',
    date: '۱۴۰۳/۰۶/۱۵',
    category: 'اخبار'
  },
  {
    id: 2,
    title: 'بازدید سرکنسول ایران در کازان روسیه از نمایشگاه دائمی محصولات',
    content: 'بصرایی، سرکنسول جمهوری اسلامی ایران در کازان روسیه، به همراه دکتر صفی‌خانی معاون هماهنگی امور اقتصادی استانداری قزوین، از نمایشگاه دائمی محصولات و توانمندی‌های صنایع کوچک قزوین بازدید کردند.',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&h=250&fit=crop',
    date: '۱۴۰۳/۰۶/۱۰',
    category: 'رویدادها'
  },
  {
    id: 3,
    title: 'افتتاح دفتر کلینیک کسب‌وکار استان/ گامی بلند برای جهش تولید',
    content: 'در آستانه روز ملی حمایت از صنایع کوچک، دفتر کلینیک کسب‌وکار استان قزوین با هدف عارضه‌یابی تخصصی، رفع موانع تولید و شتاب‌دهی به رشد واحدهای صنعتی افتتاح شد.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
    date: '۱۴۰۳/۰۶/۰۵',
    category: 'اخبار'
  },
  {
    id: 4,
    title: 'برگزاری دوره آموزشی مدیریت انرژی در واحدهای صنعتی',
    content: 'دوره آموزشی مدیریت انرژی ویژه مدیران و مسئولین فنی واحدهای صنعتی مستقر در شهرک صنعتی کاسپین برگزار شد.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop',
    date: '۱۴۰۳/۰۵/۲۸',
    category: 'آموزش'
  }
];

const initialBoardMembers: BoardMember[] = [
  { id: 1, name: 'مهدی عبدیان', role: 'رئیس هیات مدیره', image: '' },
  { id: 2, name: 'خسرو مرادی', role: 'نایب رئیس هیات مدیره', image: '' },
  { id: 3, name: 'محسن رضایی', role: 'مدیرعامل', image: '' },
  { id: 4, name: 'فرشید مافی', role: 'عضو هیات مدیره', image: '' },
  { id: 5, name: 'محسن سیاهکالی مرادی', role: 'عضو هیات مدیره', image: '' },
];

const initialSettings: SiteSettings = {
  siteName: 'شهرک صنعتی کاسپین',
  siteDescription: 'نگین شهرک‌های صنعتی استان قزوین',
  address: 'کیلومتر ۳۰ آزادراه قزوین - تهران، شهرستان آبیک',
  phone: '۰۲۸-۳۳۵۵۰۰۰۰',
  email: 'info@caspianiec.ir',
  emergencyNumbers: 'آتش‌نشانی: ۱۲۵ | اورژانس: ۱۱۵ | پلیس: ۱۱۰'
};

export default function App() {
  const [news, setNews] = useState<NewsItem[]>(initialNews);
  const [boardMembers, setBoardMembers] = useState<BoardMember[]>(initialBoardMembers);
  const [isAdmin, setIsAdmin] = useState(false);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(initialSettings);

  return (
    <AppContext.Provider value={{
      news, setNews,
      boardMembers, setBoardMembers,
      isAdmin, setIsAdmin,
      siteSettings, setSiteSettings
    }}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Routes>
      </Router>
    </AppContext.Provider>
  );
}
