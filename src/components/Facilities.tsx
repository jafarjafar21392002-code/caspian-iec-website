import { Droplets, Zap, Flame, Phone, Building, Flame as Fire, Trees, Store, Warehouse, Camera } from 'lucide-react';

const facilities = [
  { icon: Droplets, label: 'آب - شبکه فاضلاب - تصفیه خانه فاضلاب' },
  { icon: Zap, label: 'برق - پست اصلی برق' },
  { icon: Flame, label: 'گاز' },
  { icon: Phone, label: 'تلفن - فیبر نوری' },
  { icon: Building, label: 'ساختمان خدمات فناوری و کسب و کار - بانک' },
  { icon: Fire, label: 'ایستگاه آتش‌نشانی - ایستگاه‌های پمپاژ' },
  { icon: Trees, label: 'فضای سبز - روشنایی معابر' },
  { icon: Store, label: 'مجتمع کارگاهی - مجتمع تجاری' },
  { icon: Warehouse, label: 'انبار - باسکول' },
  { icon: Camera, label: 'کنترل ورود و خروج - دوربین مدار بسته' },
];

export default function Facilities() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary">امکانات شهرک</h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 card-hover"
            >
              <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-medium text-gray-700">{item.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
