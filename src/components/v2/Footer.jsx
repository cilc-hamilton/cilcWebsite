import ContentBoundary from "../../layouts/ContentBoundary";

const Footer = () => {
  return (
    <div className="bg-royal-purple w-full h-16 text-warm-white">
      <ContentBoundary>
        <ContentBoundary mode="section" className="py-4">
          footer
        </ContentBoundary>
      </ContentBoundary>
    </div>
  );
};

export default Footer;
