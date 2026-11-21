import ContentBoundary from "../../layouts/ContentBoundary";

const Navbar = () => {
  return (
    <div className="bg-warm-white w-full sticky top-0 z-50">
      <ContentBoundary>
        <ContentBoundary mode="section" className="py-4">
          navbar
        </ContentBoundary>
      </ContentBoundary>
    </div>
  );
};

export default Navbar;
