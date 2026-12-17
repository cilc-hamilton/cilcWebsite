import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ScrollToTop from "./components/v2/ScrollToTop";

// V2 home page ships in the main bundle so it renders as soon as possible;
// the other v2 pages load when visited
import HomePage from "./pages/v2/HomePage.jsx";
const AboutPage = lazy(() => import("./pages/v2/AboutPage.jsx"));
const ProgrammesPage = lazy(() => import("./pages/v2/ProgrammesPage.jsx"));
const ResourcesPage = lazy(() => import("./pages/v2/ResourcesPage.jsx"));
const GetInvolvedPage = lazy(() => import("./pages/v2/GetInvolvedPage.jsx"));
const ContactPage = lazy(() => import("./pages/v2/ContactPage.jsx"));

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
  return (
    <>
      <Router>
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
