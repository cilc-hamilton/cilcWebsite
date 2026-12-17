import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import ScrollToTop from "./components/v2/ScrollToTop";

// V2 home page ships in the main bundle so it renders as soon as possible;
// the other v2 pages load when visited
import HomePage from "./pages/v2/HomePage.jsx";
const v2PageLoaders = {
  about: () => import("./pages/v2/AboutPage.jsx"),
  programmes: () => import("./pages/v2/ProgrammesPage.jsx"),
  resources: () => import("./pages/v2/ResourcesPage.jsx"),
  getInvolved: () => import("./pages/v2/GetInvolvedPage.jsx"),
  contact: () => import("./pages/v2/ContactPage.jsx"),
};
const AboutPage = lazy(v2PageLoaders.about);
const ProgrammesPage = lazy(v2PageLoaders.programmes);
const ResourcesPage = lazy(v2PageLoaders.resources);
const GetInvolvedPage = lazy(v2PageLoaders.getInvolved);
const ContactPage = lazy(v2PageLoaders.contact);

// Once the first page has loaded and the browser is idle, fetch the other v2
// pages in the background so clicking through the navbar is instant
const preloadV2Pages = () => {
  const preload = () => Object.values(v2PageLoaders).forEach((load) => load());
  if ("requestIdleCallback" in window) requestIdleCallback(preload);
  else setTimeout(preload, 2000);
};

// Old (v1) pages load only when visited, so the v2 pages don't download them
const Home = lazy(() => import("./pages/index.jsx"));
const About = lazy(() => import("./pages/about.jsx"));
const Contact = lazy(() => import("./pages/contact.jsx"));
const Donate = lazy(() => import("./pages/donate.jsx"));
const Resources = lazy(() => import("./pages/resources.jsx"));
const Joinus = lazy(() => import("./pages/joinus.jsx"));
const Programmes = lazy(() => import("./pages/programmes.jsx"));
const Member = lazy(() => import("./pages/membership.jsx"));
const Support = lazy(() => import("./pages/supporters.jsx"));
const Volunteer = lazy(() => import("./pages/volunteer.jsx"));
const Team = lazy(() => import("./pages/team.jsx"));
const Org = lazy(() => import("./pages/org.jsx"));
const Books = lazy(() => import("./pages/book.jsx"));
const Newsletters = lazy(() => import("./pages/newsletters.jsx"));
const Videos = lazy(() => import("./pages/videos.jsx"));

function App() {
  useEffect(() => {
    if (document.readyState === "complete") preloadV2Pages();
    else window.addEventListener("load", preloadV2Pages, { once: true });
  }, []);

  return (
    <>
      {/* v7_startTransition keeps the current page on screen while the next
          page's code downloads, instead of flashing the blank fallback */}
      <Router future={{ v7_startTransition: true }}>
        <ScrollToTop />
        {/* the fallback only shows while a page's code downloads */}
        <Suspense fallback={null}>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/team" element={<Team />} />
          <Route path="/about/organization" element={<Org />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/book-nook" element={<Books />} />
          <Route path="/resources/past-newsletters" element={<Newsletters />} />
          <Route path="/resources/videos" element={<Videos />} />
          <Route path="/join-us" element={<Joinus />} />
          <Route path="/join-us/volunteer" element={<Volunteer />} />
          <Route path="/join-us/become-a-member" element={<Member />} />
          <Route path="/join-us/supporters" element={<Support />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/v2" element={<HomePage />} />
          <Route path="/v2/about" element={<AboutPage />} />
          <Route path="/v2/programmes" element={<ProgrammesPage />} />
          <Route path="/v2/resources" element={<ResourcesPage />} />
          <Route path="/v2/get-involved" element={<GetInvolvedPage />} />
          <Route path="/v2/contact" element={<ContactPage />} />
        </Routes>
        </Suspense>
      </Router>
    </>
  );
}

export default App;
