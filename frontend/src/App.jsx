import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router";
import Splash from "./componenets/SplaceScreen.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import HomeLayout from "./layouts/HomeLayout.jsx";
import Placeholder from "./pages/Placeholder.jsx";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) return <Splash />;

  return (
    <Routes>
      <Route path="/login" element={<AuthPage key="login" mode="login" />} />
      <Route path="/signup" element={<AuthPage key="signup" mode="signup" />} />
      <Route path="*" element={<Navigate to="/login" replace />} />

      <Route path="/dashboard" element={<HomeLayout />}>
        <Route index element={<Placeholder text="Overview" />} />
        <Route path="credit-notes" element={<Placeholder text="No credit notes yet" />} />
        <Route path="debit-notes" element={<Placeholder text="No debit notes yet" />} />
        <Route path="parties" element={<Placeholder text="No parties yet" />} />
        <Route path="products" element={<Placeholder text="No products yet" />} />
        <Route path="company" element={<Placeholder text="Company profile" />} />
        <Route path="settings" element={<Placeholder text="Settings" />} />
      </Route>
    </Routes>
  );
}