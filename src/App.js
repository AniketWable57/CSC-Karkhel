
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ServicesTabs from './components/ServicesTabs';
import ObjectivesAndMission from './components/ObjectivesAndMission';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
     <Navbar/>
    <Hero/>
<ServicesTabs/>
<ObjectivesAndMission/>
<Contact/>

     <Footer/>
    </div>
  );
}

export default App;
