import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Marketing from "../components/Marketing.jsx";
import Journey from "../components/Journey.jsx";
import Decision from "../components/Decision.jsx";
import Platform from "../components/Platform.jsx";
import Solution from "../components/Solution.jsx";
import WhyUs from "../components/WhyUs.jsx";
import BetterMarketing from "../components/BetterMarketing.jsx";
import GrowthHub from "../components/GrowthHub.jsx";
import Footer from "../components/Footer.jsx";

function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marketing />
      <Journey />
      <Decision />
      <Platform />
      <Solution />
      <WhyUs />
      <BetterMarketing />
      <GrowthHub />
      <Footer />
    </div>
  );
}

export default Home;