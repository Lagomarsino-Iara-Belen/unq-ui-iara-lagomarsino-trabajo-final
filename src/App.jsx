import { BrowserRouter, Routes, Route } from 'react-router';
import Game from './components/pages/game/game';
import Home from './components/pages/home/home';
import GameOver from './components/pages/gameOver/gameOver';
import Leaderboard from './components/pages/leaderboard/leaderboard';
import { GameProvider } from './context/GameContext';
import { RUTAS } from './constants/rutas';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <BrowserRouter>
      <GameProvider>
        <ToastContainer />
        <Routes>
          <Route path={RUTAS.INICIO} element={ <Home/> } />
          <Route path={RUTAS.JUGAR} element={ <Game/> } />
          <Route path={RUTAS.FIN_DEL_JUEGO} element={ <GameOver/> } />
          <Route path={RUTAS.CLASIFICACION} element={ <Leaderboard/> } />
          <Route path="*" element={ <Home/> } />
        </Routes>
      </GameProvider>
    </BrowserRouter>
  );
}

export default App;
