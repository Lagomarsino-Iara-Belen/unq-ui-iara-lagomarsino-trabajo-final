import { BrowserRouter, Routes, Route } from 'react-router';
import Game from './components/pages/game/game';
import Home from './components/pages/home/home';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/jugar" element={ <Game/> } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
