import { Outlet } from "react-router";
import EnTete from "./EnTete.jsx";
import PiedDePage from "./PiedDePage.jsx";

export default function Layout() {
  return (
    <div className="page">
      <EnTete />
      <main className="contenu">
        <Outlet />
      </main>
      <PiedDePage />
    </div>
  );
}
