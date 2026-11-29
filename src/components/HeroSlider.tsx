import { useState, useEffect } from 'react';

const slides = [
  {
    title: 'شهرک صنعتی کاسپین',
    subtitle: 'نگین شهرک‌های صنعتی استان قزوین',
    description: 'موقعیت استراتژیک در کیلومتر ۳۰ آزادراه قزوین - تهران',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1200&h=500&fit=crop'
  },
  {
    title: 'زیرساخت‌های کامل',
    subtitle: 'آب، برق، گاز، فیبر نوری',
    description: 'تمامی امکانات رفاهی و صنعتی در یک مکان',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=500&fit=crop'
  },
  {
    title: 'فرصت سرمایه‌گذاری',
    subtitle: 'معافیت‌های مالیاتی و تسهیلات ویژه',
    description: 'بستر مناسب برای رشد و توسعه کسب‌وکار شما',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=500&fit=crop'
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[400px] md:h-[500px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-primary/80 to-primary/40" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-6xl mx-auto px-4 w-full">
              <div className="max-w-lg text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-3">{slide.title}</h2>
                <p className="text-xl md:text-2xl font-medium mb-2 text-accent">{slide.subtitle}</p>
                <p className="text-lg opacity-90">{slide.description}</p>
                <button className="mt-6 bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-xl font-medium transition-all hover:scale-105">
                  اطلاعات بیشتر
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === current ? 'bg-accent w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
