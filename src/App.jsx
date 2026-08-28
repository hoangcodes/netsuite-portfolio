import { Routes, Route } from 'react-router-dom'
import Container from '@/components/layout/Container.jsx'
import Header from '@/components/layout/Header.jsx'
import Footer from '@/components/layout/Footer.jsx'
import Home from '@/pages/Home.jsx'
import Recognition from '@/pages/Recognition.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <Header />
      <main>
        <Container>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recognition" element={<Recognition />} />
          </Routes>
        </Container>
      </main>
      <Footer />
    </div>
  )
}
