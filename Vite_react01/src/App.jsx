import CaptainAmerica from "./components/CaptainAmerica";
import Card from "./components/Card";
import Header from "./components/Header";
import Hulk from "./components/Hulk";
import IronMan from "./components/IronMan";
import SpiderMan from "./components/SpiderMan";
import Thor from "./components/Thor";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="card-container">
        <IronMan />
        <Thor />
        <Hulk />
        <CaptainAmerica />
        <SpiderMan />
      </div>
    </div>
  );
}
export default App;
