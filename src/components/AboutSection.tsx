import { Link } from 'react-router-dom';

export default function AboutSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">
              کاسپین نگین شهرک‌های صنعتی استان قزوین
            </h2>
            <div className="w-16 h-1 bg-accent mb-6 rounded-full" />
            <p className="text-gray-700 leading-8 text-justify">
              استقرار واحدهای تولیدی-صنعتی در شهرک‌های صنعتی دارای مزیت‌های مهمی است که از جمله آن می‌توان به آماده بودن زیرساخت‌ها، مستثنی بودن از قانون شهرداری‌ها، معافیت‌های مالیاتی، کاهش هزینه‌های سرمایه‌ای به دلیل استفاده از خدمات مشترک سازماندهی شده، امکان دریافت تسهیلات بانکی و غیره اشاره کرد.
            </p>
            <p className="text-gray-700 leading-8 text-justify mt-4">
              در این میان موقعیت قرارگیری شهرک‌های صنعتی نیز بسیار حائز اهمیت می‌باشد؛ شهرک صنعتی کاسپین قزوین که در کیلومتر ۳۰ آزادراه قزوین - تهران در شهرستان آبیک واقع شده است، دارای موقعیت استراتژیک خوبی است.
            </p>
            <Link
              to="/about"
              className="inline-block mt-6 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-medium transition-all"
            >
              مطالعه بیشتر
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop"
              alt="درباره شهرک"
              className="rounded-xl shadow-xl"
            />
            <div className="absolute -bottom-4 -left-4 bg-accent text-white p-4 rounded-xl shadow-lg">
              <div className="text-xl font-bold">+۱۵ سال</div>
              <div className="text-sm opacity-90">تجربه موفق</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
