import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Treatments from "./components/Treatments";
import Approach from "./components/Approach";
import Clinic from "./components/Clinic";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#f7f5f1] text-[#282522]">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Treatments />
        <Approach />
        <Clinic />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;