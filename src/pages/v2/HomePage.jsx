import ContentBoundary from "../../layouts/ContentBoundary";
import MainLayout from "../../layouts/MainLayout";

const HomePage = () => {
  return (
    <MainLayout>
      <div className="">
        <ContentBoundary mode="section" className="bg-pale-sage">
          <div className="">Understanding the world begins with curiosity.</div>
        </ContentBoundary>
        <ContentBoundary mode="section" className="bg-warm-white">
          <div className="">Current programme</div>
        </ContentBoundary>
        <ContentBoundary mode="section" className="bg-warm-white">
          <div className="">Every discovery opens a new perspective.</div>
        </ContentBoundary>
        <ContentBoundary mode="section" className="bg-buttercream">
          <div className="">Acknowledging the land we share.</div>
        </ContentBoundary>
      </div>
    </MainLayout>
  );
};

export default HomePage;
