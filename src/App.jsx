import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Accueil from "./pages/Accueil.jsx";
import DetailRestaurant from "./pages/DetailRestaurant.jsx";
import Reserver from "./pages/Reserver.jsx";
import Merci from "./pages/Merci.jsx";
import MesFavoris from "./pages/MesFavoris.jsx";
import APropos from "./pages/APropos.jsx";
import PageIntrouvable from "./pages/PageIntrouvable.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="restaurant/:id" element={<DetailRestaurant />} />
        <Route path="reserver" element={<Reserver />} />
        <Route path="merci" element={<Merci />} />
        <Route path="favoris" element={<MesFavoris />} />
        <Route path="a-propos" element={<APropos />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  );
}
