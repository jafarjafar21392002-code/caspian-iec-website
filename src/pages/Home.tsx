import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSlider from '../components/HeroSlider';
import NewsSection from '../components/NewsSection';
import QuickAccess from '../components/QuickAccess';
import Industries from '../components/Industries';
import BoardMembers from '../components/BoardMembers';
import Facilities from '../components/Facilities';
import AboutSection from '../components/AboutSection';
import AnnouncementBar from '../components/AnnouncementBar';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <AnnouncementBar />
      <HeroSlider />
      <QuickAccess />
      <NewsSection />
      <Industries />
      <BoardMembers />
      <Facilities />
      <AboutSection />
      <Footer />
    </div>
  );
}
