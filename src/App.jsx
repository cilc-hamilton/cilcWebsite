import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/v2/ScrollToTop";
import Home from "./pages/index.jsx";
import About from "./pages/about.jsx";
import Contact from "./pages/contact.jsx";
import Donate from "./pages/donate.jsx";
import Resources from "./pages/resources.jsx";
import Joinus from "./pages/joinus.jsx";
import Programmes from "./pages/programmes.jsx";
import Member from "./pages/membership.jsx";
import Support from "./pages/supporters.jsx";
import Volunteer from "./pages/volunteer.jsx";
import Team from "./pages/team.jsx";
import Org from "./pages/org.jsx";
import Books from "./pages/book.jsx";
import Newsletters from "./pages/newsletters.jsx";
import Videos from "./pages/videos.jsx";

// V2 Pages
import HomePage from "./pages/v2/HomePage.jsx";
import AboutPage from "./pages/v2/AboutPage.jsx";
import ProgrammesPage from "./pages/v2/ProgrammesPage.jsx";
import ResourcesPage from "./pages/v2/ResourcesPage.jsx";
import GetInvolvedPage from "./pages/v2/GetInvolvedPage.jsx";
import ContactPage from "./pages/v2/ContactPage.jsx";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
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
      </Router>
    </>
  );
}

export default App;
