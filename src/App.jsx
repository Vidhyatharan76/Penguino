import './App.css'
import Navbar from "./components/Navbar/navbar.jsx"
import Home from "./components/Home/home.jsx"
import Flavors from "./components/Flavors/flavors.jsx"
import About from "./components/About/about.jsx"
import Footer from "./components/Footer/footer.jsx"

function App() {
  return (
    <main id ="top">
       <Navbar/>
       <Home/>
       <Flavors/>
       <About/>
       <Footer/>
    </main>
  )
}

export default App
