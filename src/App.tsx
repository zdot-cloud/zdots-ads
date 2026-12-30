import { Navbar } from "./components/Navbar";
import { ContactDesk } from "./components/ContactDesk";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar />
      <main className="flex-1">
        <ContactDesk />
      </main>
      <Footer />
    </div>
  );
}

export default App;
