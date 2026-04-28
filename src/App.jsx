import './App.css';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Hero />
      <Bio />
      <Skills />
      <Education />
      <Footer />
    </div>
  );
}

export default App;