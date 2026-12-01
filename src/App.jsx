import { BrowserRouter, Routes, Route } from 'react-router';
import Game from './components/pages/game/game';
import Home from './components/pages/home/home';
import GameOver from './components/pages/gameOver/gameOver';
import { GameProvider } from './context/GameContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <BrowserRouter>
      <GameProvider>
        <ToastContainer />
        <Routes>
          <Route path="/" element={ <Home/> } />
          <Route path="/jugar" element={ <Game/> } />
          <Route path="/fin-del-juego" element={ <GameOver/> } />
        </Routes>
      </GameProvider>
    </BrowserRouter>
  );
}

export default App;
