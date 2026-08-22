import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Process from "./components/Process";
import ConsultationForm from "./components/ConsultationForm";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#f7f5f1] text-[#282522]">
      <Header />

      <main>
        <Hero />
        <Benefits />
        <Process />
        <ConsultationForm />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}

export default App;