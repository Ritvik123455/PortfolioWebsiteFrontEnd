import NotFound from './pages/NotFound';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './AppLayout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Experimentals from './pages/Experimentals';
import SlackArchives from './pages/SlackArchives';
import ReferFriend from './pages/ReferFriend';
import GiftSubscription from './pages/GiftSubscription';
import Account from './pages/Account';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/experimentals" element={<Experimentals />} />
          <Route path="/slack-archives" element={<SlackArchives />} />
          <Route path="/refer-friend" element={<ReferFriend />} />
          <Route path="/gift-subscription" element={<GiftSubscription />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  </React.StrictMode>
);
