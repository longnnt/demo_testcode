import "./App.css";
import { Container } from "./layout/Container/Container";
import { FooterLayout } from "./layout/Footer/Footer";
import { Header } from "./layout/Header/Header";

function App() {
  return (
    <div className="App">
      <Header />
      <Container />
      <FooterLayout />
    </div>
  );
}

export default App;
