import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Nav from './components/Nav'
import HomePage from './pages/HomePage'
import ArticlesPage from './pages/ArticlesPage'
import VideosPage from './pages/VideosPage'
import LabPage from './pages/LabPage'
import BriefPage from './pages/BriefPage'
import ShopPage from './pages/ShopPage'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/PersonalSite">
        <Nav />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/lab" element={<LabPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/brief" element={<BriefPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
