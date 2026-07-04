import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "./components/Layout";
import SplashScreen from "./pages/SplashScreen";
import Onboarding from "./pages/Onboarding";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import SmartAssistant from "./pages/SmartAssistant";
import FeedCalculator from "./pages/FeedCalculator";
import Marketplace from "./pages/Marketplace";
import FarmRecords from "./pages/FarmRecords";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assistant" element={<SmartAssistant />} />
          <Route path="/calculator" element={<FeedCalculator />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/records" element={<FarmRecords />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
  );
}
export default App;
