// src/App.jsx
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Pages Import
import Home from './pages/Home';

// Landing Pages Import (Path screenshot ke hisaab se hai)
import LandingOne from './components/landingPage/LandingOne';
import LandingTwo from './components/landingPage/LandingTwo';
import LandingThree from './components/landingPage/landingThree'; // Casing check karlena
import LandingFour from './components/landingPage/landingFour';
import LandingFive from './components/landingPage/landingFive';
import Navigation from './components/Navigation';
import LandingSix from './components/landingPage/landingSix';
import LandingSeven from './components/landingPage/LandingSeven';
import LandingEight from './components/landingPage/landingEight';
import LandingNine from './components/landingPage/landingNine';
import LandingTen from './components/landingPage/LandingTen';
import ButtonsDemo from './components/buttons/ButtonsDemo';
import CardsDemo from './components/cards/CardsDemo';
import InputsDemo from './components/inputs/InputsDemo';
import LayoutsDemo from './components/layout/LayoutsDemo';
import TextDemo from './components/Text/TextDemo';


import ChartsDemo from './components/chart/ChartsDemo';
import GridsDemo from './components/grid/GridsDemo';
import LandingEleven from './components/landingPage/LandingEleven';
import BackgroundsDemo from './components/background/BackgroundsDemo';
import OverlaysDemo from './components/overlays/OverlaysDemo';
import MediaDemo from './components/media/MediaDemo';
import NavigationDemo from './components/navigation/NavigationDemo';
import DataDisplayDemo from './components/media/DataDisplayDemo';
import FormsDemo from './components/forms/FormsDemo';
import TablesDemo from './components/tables/TablesDemo';
import LoadersDemo from './components/loaders/LoadersDemo';
import MarketingDemo from './components/marketing/MarketingDemo';
import EcommerceDemo from './components/ecommers/EcommerceDemo';
import SocialDemo from './components/social/SocialDemo';
import SocialIconsDemo from './components/icons/SocialIconsDemo';
import AuthDemo from './components/auth/AuthDemo';
import AuthFormsDemo from './components/auth/AuthFormsDemo';
import WidgetsDemo from './components/widgets/WidgetsDemo';
import FootersDemo from './components/footers/FootersDemo';
import StatusDemo from './components/status/StatusDemo';
import MediaPlayersDemo from './components/media/MediaPlayersDemo';
import OnboardingDemo from './components/onboarding/OnboardingDemo';
import FileManagerDemo from './components/files/FileManagerDemo';
import DatePickersDemo from './components/dateTime/DatePickersDemo';
import AiChatDemo from './components/ai/AiChatDemo';
import SlidersDemo from './components/sliders/SlidersDemo';
import MarqueeDemo from './components/marquee/MarqueeDemo';
import BackgroundsDemo2 from './components/background/BackgroundsDemo2';
import CursorDemo from './components/cursor/CursorDemo';
import ScrollDemo from './components/scroll/ScrollDemo';
import KanbanDemo from './components/kanban/KanbanDemo';
import HeroSectionsDemo from './components/heros/HeroSectionsDemo';
import DashboardOne from './pages/dashboards/DashboardOne';
import DashboardTwo from './pages/dashboards/DashboardTwo';
import DashboardThree from './pages/dashboards/DashboardThree';
import DashboardFour from './pages/dashboards/DashboardFour';
import DashboardFive from './pages/dashboards/DashboardFive';
import DashboardSix from './pages/dashboards/DashboardSix';
import DashboardSeven from './pages/dashboards/DashboardSeven';
import DashboardEight from './pages/dashboards/DashboardEight';
import DashboardNine from './pages/dashboards/DashboardNine';
import DashboardTen from './pages/dashboards/DashboardTen';
import DashboardEleven from './pages/dashboards/DashboardEleven';
import DashboardTwelve from './pages/dashboards/DashboardTwelve';
import DashboardThirteen from './pages/dashboards/DashboardThirteen';
import DashboardFourteen from './pages/dashboards/DashboardFourteen';
import DashboardFifteen from './pages/dashboards/DashboardFifteen';
import GlobDdemos from './pages/GlobDdemos';
import InvoiceTemplate from './components/invoice_template/template1';
import InvoiceTemplate2 from './components/invoice_template/template2';
import InvoiceTemplateModern from './components/invoice_template/InvoiceTemplateModern';

// Floating Navigation Button (Back to Home)

function App() {
  const location = useLocation();

  return (
    <>
      <Routes>
        {/* Main Home Page */}
        <Route path="/" element={<Home />} />

        {/* Individual Landing Pages */}
        <Route path="/landing1" element={<LandingOne />} />
        <Route path="/landing2" element={<LandingTwo />} />
        <Route path="/landing3" element={<LandingThree />} />
        <Route path="/landing4" element={<LandingFour />} />
        <Route path="/landing5" element={<LandingFive />} />
        <Route path="/landing6" element={<LandingSix />} />
        <Route path="/landing7" element={<LandingSeven />} />
        <Route path="/landing8" element={<LandingEight />} />
        <Route path="/landing9" element={<LandingNine />} />
        <Route path="/landing10" element={<LandingTen />} />
        <Route path="/landing11" element={<LandingEleven />} />

        <Route path="/components/buttons" element={<ButtonsDemo />} />
        <Route path="/components/cards" element={<CardsDemo />} />
        <Route path="/components/inputs" element={<InputsDemo />} />
        <Route path="/components/layouts" element={<LayoutsDemo />} />
        <Route path="/components/text" element={<TextDemo />} />
        <Route path="/components/charts" element={<ChartsDemo />} />
        <Route path="/components/grids" element={<GridsDemo />} />
        <Route path="/components/backgrounds" element={<BackgroundsDemo />} />
        <Route path="/components/overlays" element={<OverlaysDemo />} />
        <Route path="/components/media" element={<MediaDemo />} />
        <Route path="/components/media-player" element={<MediaPlayersDemo />} />
        <Route path="/components/navigation" element={<NavigationDemo />} />
        <Route path="/components/data-display" element={<DataDisplayDemo />} />
        <Route path="/components/forms" element={<FormsDemo />} />
        <Route path="/components/tables" element={<TablesDemo />} />
        <Route path="/components/loaders" element={<LoadersDemo />} />
        <Route path="/components/marketing" element={<MarketingDemo />} />
        <Route path="/components/ecommerce" element={<EcommerceDemo />} />
        <Route path="/components/social" element={<SocialDemo />} />
        <Route path="/components/social-icons" element={<SocialIconsDemo />} />
        <Route path="/components/auth" element={<AuthDemo />} />
        <Route path="/components/auth-forms" element={<AuthFormsDemo />} />
        <Route path="/components/widgets" element={<WidgetsDemo />} />
        <Route path="/components/footers" element={<FootersDemo />} />
        <Route path="/components/status" element={<StatusDemo />} />
        <Route path="/components/onboarding" element={<OnboardingDemo />} />
        <Route path="/components/files" element={<FileManagerDemo />} />
        <Route path="/components/dates" element={<DatePickersDemo />} />
        <Route path="/components/ai" element={<AiChatDemo />} />
        <Route path="/components/sliders" element={<SlidersDemo />} />
        <Route path="/components/marquees" element={<MarqueeDemo />} />
        <Route path="/components/backgrounds-01" element={<BackgroundsDemo2 />} />
        <Route path="/components/cursor" element={<CursorDemo />} />
        <Route path="/components/scroll" element={<ScrollDemo />} />
        <Route path="/components/kanban" element={<KanbanDemo />} />
        <Route path="/components/heros" element={<HeroSectionsDemo />} />

        <Route path="/dashboards/saas" element={<DashboardOne />} />
        <Route path="/dashboards/fintech" element={<DashboardTwo />} />
        <Route path="/dashboards/ai" element={<DashboardThree />} />
        <Route path="/dashboards/kanban" element={<DashboardFour />} />
        <Route path="/dashboards/ecommerce" element={<DashboardFive />} />
        <Route path="/dashboards/devops" element={<DashboardSix />} />
        <Route path="/dashboards/cms" element={<DashboardSeven />} />
        <Route path="/dashboards/smart-home" element={<DashboardEight />} />
        <Route path="/dashboards/crm" element={<DashboardNine />} />
        <Route path="/dashboards/lms" element={<DashboardTen />} />
        <Route path="/dashboards/health" element={<DashboardEleven />} />
        <Route path="/dashboards/social" element={<DashboardTwelve />} />
        <Route path="/dashboards/music" element={<DashboardThirteen />} />
        <Route path="/dashboards/components" element={<DashboardFourteen />} />
        <Route path="/dashboards/fifteen" element={<DashboardFifteen />} />
        <Route  path="/pages/globddemos" element={<GlobDdemos />} />


        <Route path="/invoice/one" element={<InvoiceTemplate  />} />
        <Route path="/invoice/two" element={<InvoiceTemplate2 />} />
        <Route path="/invoice/modern" element={<InvoiceTemplateModern />} />











      </Routes>

      {/* Agar hum Home page par nahi hain, to Back button dikhayein */}
      {location.pathname !== '/' && <Navigation />}
    </>
  );
}

export default App;