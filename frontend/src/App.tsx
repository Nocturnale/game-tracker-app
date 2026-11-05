import { BrowserRouter, Route, Routes } from "react-router"
import Homepage from "./pages/Homepage"
import Header from "./components/layout/Header"
import GameCreatePage from "./pages/GameCreatePage"
import GameDetailPage from "./pages/GameDetailPage"
import GameEditPage from "./pages/GameEditPage"


function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/games/new" element={<GameCreatePage />} />
        <Route path="/games/:id" element={<GameDetailPage />} />
        <Route path="/games/:id/edit" element={<GameEditPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
