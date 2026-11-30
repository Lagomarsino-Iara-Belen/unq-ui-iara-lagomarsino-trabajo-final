import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './components/pages/home/home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/jugar" element={<h1>Palabras Encadenadas</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
