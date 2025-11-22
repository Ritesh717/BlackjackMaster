import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './layouts/MainLayout';
import { Home } from './pages/Home';

import { PracticeSetup } from './pages/PracticeSetup';

import { GameTable } from './pages/GameTable';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice" element={<PracticeSetup />} />
          <Route path="/game" element={<GameTable />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
