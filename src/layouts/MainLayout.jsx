import Navbar from "../components/v2/Navbar";
import MobileNavbar from "../components/v2/MobileNavbar";
import Footer from "../components/v2/Footer";
import ContentBoundary from "./ContentBoundary";
import { useEffect } from "react";
import { getCurrentLanguage, loadGoogleTranslate } from "../utils/googleTranslate";

const MainLayout = ({ children }) => {
  // visitors who already picked a language get the page translated on load;
  // English visitors don't load Google Translate until they open the picker
  useEffect(() => {
    if (getCurrentLanguage() !== "en") loadGoogleTranslate();
  }, []);

  return (
    <div className="grid grid-rows-[auto_1fr_auto] min-h-screen w-screen">
      {/* focus target for the footer's "Back to top" button */}
      <div
        id="page-top"
        tabIndex={-1}
        className="absolute top-0 outline-none"
      />
      <Navbar />
      <ContentBoundary className="xl:border-x xl:border-gray-200 shadow-2xl">
        <div className="flex flex-col">{children}</div>
      </ContentBoundary>
      <Footer />
      <MobileNavbar />
    </div>
  );
};

export default MainLayout;
