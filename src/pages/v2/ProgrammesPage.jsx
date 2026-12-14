import MainLayout from "../../layouts/MainLayout";
import PageMeta from "../../components/v2/PageMeta";
import Section from "../../layouts/Section";
import Button from "../../components/v2/Button";
import PageHero from "../../components/v2/PageHero";
import CtaBanner from "../../components/v2/CtaBanner";
import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { socials } from "../../data/v2/contact";

// share image for this page (see PageMeta)
const programmesImage = {
  url: "https://www.cilc.ca/images/v2/programmes.jpg",
  width: 880,
  height: 660,
  alt: "Cultural artefacts spread across a table in a classroom",
};

const currentProgramme = {
  title: "Festivals of Light",
  dates: "October 15, 2026–January 28, 2027",
  flyerImage: "/images/v2/programmes/2026-festivals-of-light.jpg",
  flyerPdf: "/flyer/2026-festivals-of-light.pdf",
};

const previousProgrammes = [
  {
    tag: "Travelling programme",
    title: "Water is Life",
    text: "A travelling programme created with help from our 2024 interns.",
    image: "/images/v2/programmes/wonders-of-water-2025-thumb.jpg",
    flyer: "/flyer/The Wonders Of Water 2025 Updated.pdf",
  },
  {
    tag: "Travelling programme",
    title: "Festivals of Light 2025",
    text: "Light, gift-giving and gatherings of family and friends, celebrated through crafts and activities.",
    image: "/images/v2/programmes/festivals-of-light-2025-thumb.jpg",
    flyer: "/flyer/2025_Final FOL Flyer.pdf",
  },
  {
    tag: "Travelling programme",
    title: "Festivals of Light 2024",
    text: "Light, gift-giving and gatherings of family and friends, celebrated through crafts and activities.",
    image: "/images/v2/programmes/festivals-of-light-2024-thumb.jpg",
    flyer: "/flyer/2024FOLFlyer-Final.pdf",
  },
];

const ProgrammesPage = () => {
  return (
    <MainLayout>
      <PageMeta
        title="Programmes"
        description="Explore the CILC's current and past programmes: hands-on, artefact-based cultural learning for school classes and groups in Hamilton, Ontario."
        image={programmesImage}
      />
      <PageHero label="Explore our programmes" title="Our programmes">
        Discover what's on this season. Explore our current programme and get
        in touch to plan a visit for your group.
      </PageHero>
      <Section
        className="bg-pale-sage"
        contentBoundaryClassName="lg:pt-20 lg:pb-18"
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
          <img
            src={currentProgramme.flyerImage}
            alt={`${currentProgramme.title} programme flyer`}
            loading="eager"
            decoding="async"
            className="w-full lg:w-[560px] h-auto shrink-0 rounded-[20px] shadow-lg"
          />
          <div className="flex flex-col gap-[18px]">
            <span className="w-fit rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-royal-purple">
              Current programme
            </span>
            <h2 className="text-royal-purple text-[40px] leading-12 lg:text-[56px] lg:leading-16 text-left">
              {currentProgramme.title}
            </h2>
            <span className="text-deep-teal text-[17px] font-semibold">
              {currentProgramme.dates}
            </span>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              <Link to="/v2/contact?message=festivals-of-light#contact">
                <Button size="lg" className="w-full text-warm-white">
                  Book Now
                </Button>
              </Link>
              <a href={currentProgramme.flyerPdf} download>
                <Button
                  variant="outlinePurple"
                  size="lg"
                  className="flex w-full items-center justify-center gap-2 px-7"
                >
                  Download flyer <FiArrowDown size={18} strokeWidth={2} />
                </Button>
              </a>
            </div>
            <div className="mt-2.5 flex flex-col gap-3.5 border-t border-[#c3d1be] pt-7">
              <h3 className="text-royal-purple text-[26px] lg:text-[30px] font-normal">
                How programmes work
              </h3>
              <p className="text-forest-olive text-base leading-[26px]">
                Our programmes use artefacts, everyday objects and interactive
                artistic activities to help children explore cultures and find
                connections among them. They can be booked for school classes
                and other groups.
              </p>
              <Link
                to="/v2/contact?message=inquire-program#contact"
                className="w-fit text-royal-purple text-[15px] font-semibold hover:opacity-80"
              >
                Inquire about a programme{" "}
                <FiArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="inline-block"
                />
              </Link>
            </div>
          </div>
        </div>
      </Section>
      <Section className="bg-warm-white" contentBoundaryClassName="lg:py-18">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
              Follow along
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[40px] lg:leading-12 text-left">
              Stay in the loop
            </h2>
          </div>
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
            <div className="flex w-full lg:w-[400px] shrink-0 flex-col overflow-hidden rounded-2xl bg-white">
              <div className="flex items-center gap-2.5 px-4 py-3.5">
                <div className="size-9 rounded-full bg-lavender-mist" />
                <span className="text-royal-purple text-sm font-semibold">
                  {socials[0].handle}
                </span>
              </div>
              {/* Placeholder until the latest Instagram post is wired in */}
              <div className="flex aspect-square w-full items-center justify-center bg-lavender-mist">
                <span className="text-[13px] text-royal-purple/60">
                  Latest Instagram post
                </span>
              </div>
              <div className="flex flex-col gap-1.5 px-4 pt-4 pb-[18px]">
                <p className="text-forest-olive text-sm">
                  Follow {socials[0].handle} for our latest posts.
                </p>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <h3 className="text-royal-purple text-[26px] font-normal">
                Social Media
              </h3>
              <p className="text-forest-olive text-[15px]">
                Follow CILC for programme updates, behind-the-scenes moments
                and flyer releases.
              </p>
              <div className="flex flex-col gap-3 pt-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-xl bg-white px-6 py-[18px] hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-1 flex-col gap-0.5">
                      <span className="text-royal-purple text-base font-semibold">
                        {social.name}
                      </span>
                      <span className="text-forest-olive text-sm">
                        {social.handle}
                      </span>
                    </div>
                    <FiArrowUpRight
                      size={18}
                      strokeWidth={2}
                      className="text-royal-purple"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section className="bg-white" contentBoundaryClassName="lg:py-18">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
              Look back
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[40px] lg:leading-12 text-left">
              Previous programmes
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {previousProgrammes.map((programme) => (
              <PreviousProgramme key={programme.title} {...programme} />
            ))}
          </div>
        </div>
      </Section>
      <CtaBanner
        title="Planning a visit for your group?"
        text="Get in touch to inquire about a programme."
        buttonLabel="Inquire about a programme"
        to="/v2/contact?message=inquire-program#contact"
      />
    </MainLayout>
  );
};

const PreviousProgramme = ({ tag, title, text, image, flyer }) => {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-warm-white p-6 lg:flex-row lg:items-center lg:gap-8 lg:px-8 lg:py-7">
      {image ? (
        <img
          src={image}
          alt={`${title} flyer`}
          loading="lazy"
          decoding="async"
          className="h-40 w-full lg:h-[132px] lg:w-[220px] shrink-0 rounded-xl object-cover object-top"
        />
      ) : (
        <div className="flex h-40 w-full lg:h-[132px] lg:w-[220px] shrink-0 items-center justify-center rounded-xl bg-lavender-mist">
          <span className="text-[13px] text-royal-purple/60">
            Programme image
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col items-start gap-2">
        <span className="flex h-9 items-center rounded-full bg-lavender-mist px-4 text-xs font-semibold text-royal-purple">
          {tag}
        </span>
        <h3 className="text-royal-purple text-[26px] font-normal">{title}</h3>
        <p className="text-forest-olive text-[15px] leading-[23px]">{text}</p>
      </div>
      {flyer && (
        <a href={flyer} download className="shrink-0">
          <Button
            variant="outlinePurple"
            className="flex w-full items-center justify-center gap-2 rounded-[10px] px-[22px]"
          >
            Download flyer <FiArrowDown size={16} strokeWidth={2} />
          </Button>
        </a>
      )}
    </div>
  );
};

export default ProgrammesPage;
