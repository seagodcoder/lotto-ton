import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { BalancePage } from '@/pages/BalancePage'
import { TicketsPage } from '@/pages/TicketsPage'
import { NewsPage } from '@/pages/NewsPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { BetPage } from '@/pages/BetPage'
import { JackpotPage } from '@/pages/JackpotPage'
import { WinPage } from '@/pages/WinPage'
import { RoutersPage } from '@/pages/RoutersPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { RouteEffects } from '@/components/layout/RouteEffects'

function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/balance" element={<BalancePage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/bet" element={<BetPage />} />
          <Route path="/jackpot" element={<JackpotPage />} />
          <Route path="/win" element={<WinPage />} />
          <Route path="/routers" element={<RoutersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
