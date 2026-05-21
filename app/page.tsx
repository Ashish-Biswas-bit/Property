import Header from '@/components/Header';
import HeroSearch from '@/components/HeroSearch';
import BrowseProperties from '@/components/BrowseProperties';
import ExploreTools from '@/components/ExploreTools';
import TrendingProjects from '@/components/TrendingProjects';
import TitaniumAgencies from '@/components/TitaniumAgencies';
import CommunityPortal from '@/components/CommunityPortal';
import PopularLocations from '@/components/PopularLocations';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSearch />
      <BrowseProperties />
      <ExploreTools />
      <TrendingProjects />
      <TitaniumAgencies />
      <CommunityPortal />
      <PopularLocations />
      <Footer />
    </main>
  );
}
