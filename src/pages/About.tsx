import Header from '../components/Header';
import Footer from '../components/Footer';
import { useContext } from 'react';
import { AppContext } from '../App';

export default function About() {
  const { siteSettings } = useContext(AppContext);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-3xl font-bold">معرفی شهرک</h1>
        <p className="mt-2 opacity-80">{siteSettings.siteDescription}</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">درباره شهرک صنعتی کاسپین</h2>
            <p className="text-gray-700 leading-8 text-justify">
              استقرار واحدهای تولیدی-صنعتی در شهرک های صنعتی دارای مزیت های مهمی است که از جمله آن می‌توان به آماده بودن زیرساخت‌ها، مستثنی بودن از قانون شهرداری‌ها، معافیت‌های مالیاتی، کاهش هزینه‌های سرمایه‌ای به دلیل استفاده از خدمات مشترک سازماندهی شده، امکان دریافت تسهیلات بانکی و غیره اشاره کرد.
            </p>
            <p className="text-gray-700 leading-8 text-justify mt-4">
              در این میان موقعیت قرارگیری شهرک‌های صنعتی نیز بسیار حائز اهمیت می‌باشد؛ شهرک صنعتی کاسپین قزوین که در کیلومتر ۳۰ آزادراه قزوین - تهران در شهرستان آبیک واقع شده است، دارای موقعیت استراتژیک خوبی است که در جذب سرمایه‌گذار به ویژه سرمایه‌گذاران خارجی بسیار موثر بوده و مورد استقبال قرار گرفته است.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-primary/5 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-primary">+۱۵۰</div>
                <div className="text-sm text-gray-600 mt-1">واحد صنعتی</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-primary">+۵۰۰۰</div>
                <div className="text-sm text-gray-600 mt-1">اشتغال‌زایی</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-primary">۲۵۰</div>
                <div className="text-sm text-gray-600 mt-1">هکتار مساحت</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-primary">۸</div>
                <div className="text-sm text-gray-600 mt-1">نوع صنعت</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop"
              alt="شهرک صنعتی کاسپین"
              className="rounded-xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold">از سال ۱۳۸۵</div>
              <div className="text-sm opacity-90">فعالیت مستمر</div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
