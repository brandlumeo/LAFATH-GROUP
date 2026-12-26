import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Preeloder from './components/Preeloder'
import About from './pages/About'
import BusinessDetail from './pages/BusinessDetail'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Home from './pages/Home'
import News from './pages/News'

function App() {
  return (
    <div className="flex min-h-screen min-h-dvh flex-col bg-white font-sans text-navy-900">
      <Preeloder />
      <Header />
      <main className="flex-1 bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/businesses/:slug" element={<BusinessDetail />} />
          <Route path="/news" element={<News />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
