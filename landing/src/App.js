import Projects from "./components/Projects";
import Clients from "./components/Clients";
import ContactForm from "./components/ContactForm";
import Newsletter from "./components/Newsletter";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Projects />
      <hr />
      <Clients />
      <hr />
      <ContactForm />
      <hr />
      <Newsletter />
    </div>
  );
}

export default App;
