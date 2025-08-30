import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import './App.css';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #f8f9fa;
`;

const Layout = styled.div`
  display: flex;
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 200px;
  padding-top: 80px;
`;

function App() {
  return (
    <Router>
      <AppContainer>
        <Header />
        <Layout>
          <Sidebar />
          <MainContent>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/portfolio" element={<Portfolio />} />
            </Routes>
          </MainContent>
        </Layout>
      </AppContainer>
    </Router>
  );
}

export default App;
