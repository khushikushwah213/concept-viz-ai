

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Visualize from './pages/Visualize';
import TextToImage from './pages/TextToImage';
import TextToVideo from './pages/TextToVideo';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="visualize" element={<Visualize />} />
          <Route path="text-to-image" element={<TextToImage />} />
          <Route path="text-to-video" element={<TextToVideo />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
