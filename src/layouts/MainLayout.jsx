import Navbar from "../components/v2/Navbar";
import Footer from "../components/v2/Footer";
import ContentBoundary from "./ContentBoundary";

const MainLayout = ({ children }) => {
  return (
    <div className="grid grid-rows-[auto_1fr_auto] h-screen w-screen ">
      <Navbar />
      <ContentBoundary className="xl:border-x xl:border-gray-200 shadow-2xl">
        <div className="flex flex-col">{children}</div>
      </ContentBoundary>
      <Footer />
    </div>
  );
};

export default MainLayout;
