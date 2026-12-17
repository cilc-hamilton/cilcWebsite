import MainLayout from "../../layouts/MainLayout";
import PageMeta from "../../components/v2/PageMeta";
import Section from "../../layouts/Section";
import Button from "../../components/v2/Button";
import YoutubeEmbed from "../../components/v2/YoutubeEmbed";
import { useState } from "react";
import { cn } from "cn";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { BiPalette } from "react-icons/bi";
import { BiChat } from "react-icons/bi";

const HomePage = () => {
  const [text, setText] = useState("vision");

  return (
    <MainLayout>
      <PageMeta
        description="The Children's International Learning Centre (CILC) is a Hamilton charity helping children explore the world's cultures through hands-on programmes."
      />
      <div>
        <div className="shadow-2xl">
          <picture>
            {/* Mobile image */}
            <source
              media="(max-width: 768px)"
              srcSet="/images/v2/classroom-mobile.jpg"
            />

            {/* Desktop image */}
            <img
              src="/images/v2/classroom-desktop.jpg"
              alt="Hero banner. Programme being presented to a class of small children."
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-60 lg:h-130 object-cover"
            />
          </picture>
        </div>
        <Section className="bg-pale-sage">
          <div className="flex h-full flex-col lg:flex-row lg:gap-0">
            <div className="flex flex-col gap-5 lg:max-w-[560px] flex-1">
              <span className="text-royal-purple text-xs">
                CHARITY BN # 13042 1456 RR0001
              </span>
              <h1 className="text-royal-purple text-[32px] leading-10 lg:text-[46px] lg:leading-12">
                Understanding the world begins with curiosity.
              </h1>
              <p className="text-forest-olive text-sm lg:text-base">
                CILC is a Hamilton-based, non-profit charitable
                organization. We promote respect for diversity and awareness of
                our world community through guided discovery and interactive
                artistic programmes.
              </p>
            </div>
            <div className="h-full py-8 lg:p-12">
              <div className="flex border-l border-b lg:border-b-0 h-full w-full border-deep-teal"></div>
            </div>
            <div className="flex flex-col lg:pl-6 w-full gap-6 flex-1">
              <div className="flex gap-4  lg:justify-start">
                <Button
                  variant={
                    text === "vision" ? "outlineTabSelected" : "outlineTab"
                  }
                  onClick={() => setText("vision")}
                >
                  OUR VISION
                </Button>
                <Button
                  variant={
                    text === "mission" ? "outlineTabSelected" : "outlineTab"
                  }
                  onClick={() => setText("mission")}
                >
                  OUR MISSION
                </Button>
              </div>
              <div className="lg:min-h-[160px]">
                <span
                  className={cn(
                    "text-[24px] leading-8 lg:text-[32px] lg:leading-10 text-deep-teal font-lora hidden animate-fade-in",
                    text == "vision" && "block",
                  )}
                >
                  "A world of care and respect for all people and our
                  environment."
                </span>
                <span
                  className={cn(
                    "text-[24px] leading-8 lg:text-[32px] lg:leading-10 text-deep-teal font-lora hidden animate-fade-in",
                    text == "mission" && "block",
                  )}
                >
                  "Promote respect for diversity and awareness of our world
                  community through guided discovery and interactive artistic
                  programmes."
                </span>
              </div>
            </div>
          </div>
        </Section>
        <Section className="bg-warm-white">
          <div className="flex flex-col gap-5 w-full">
            <span className="text-royal-purple text-xs">
              EXPLORE OUR PROGRAMMES
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[46px] lg:leading-12 text-left">
              Current programme
            </h2>
            <p className="text-forest-olive text-sm lg:text-base">
              Discover what's on this season. Explore our current programme and
              get in touch to plan a visit for your group.
            </p>
            <div className="flex px-6 py-8 lg:p-8 bg-royal-purple rounded-xl gap-6 lg:gap-10 items-center shadow-lg flex-col lg:flex-row">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="text-pale-lime text-xs">
                    CURRENT PROGRAMME
                  </span>
                  <h3 className="text-[32px] leading-10 lg:text-[46px] lg:leading-12 text-warm-white font-normal">
                    Festivals of Light
                  </h3>
                  <span className="text-pale-lime text-lg lg:text-xl">
                    October 15, 2026–January 28, 2027
                  </span>
                </div>
                <p className="text-warm-white text-sm lg:text-base">
                  Discover how light, gift-giving and gatherings of family and
                  friends bring people together. Explore these connections
                  through related crafts and activities.
                </p>
                <span className="text-warm-white text-sm">
                  60 and 90 minute formats
                </span>
                <Link to="/v2/contact?message=festivals-of-light#contact" className="w-fit">
                  <Button
                    variant="primaryLime"
                    className="flex gap-2 items-center w-fit"
                  >
                    Book Now <FiArrowUpRight size={18} strokeWidth={2} />
                  </Button>
                </Link>
              </div>
              {/* zoomed in on the table, like the Figma crop */}
              <div className="overflow-hidden rounded-xl w-full lg:w-[440px] shrink-0 aspect-[440/360]">
                <img
                  src="/images/v2/programmes.jpg"
                  alt="artifacts spread across a table in a classroom"
                  className="size-full object-cover scale-[1.35] origin-[60%_30%]"
                  width={440}
                  height={360}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </Section>
        <Section className="bg-warm-white" contentBoundaryClassName="pt-4">
          <div className="flex h-full gap-6 lg:gap-20 flex-col lg:flex-row">
            <div className="flex flex-col gap-5 lg:max-w-[560px]">
              <span className="text-royal-purple text-xs">
                LEARNING THROUGH DOING
              </span>
              <h2 className="text-royal-purple text-left text-[32px] leading-10 lg:text-[46px] lg:leading-12">
                Every discovery opens a new perspective.
              </h2>
              <YoutubeEmbed
                id="G7Bl3Z35kTM"
                title="Support the Children's International Learning Centre"
              />
            </div>
            <div className="flex flex-col">
              <div className="pt-10 pb-6 flex gap-5 border-b border-warm-stone">
                <div className="rounded-full bg-lavender-mist h-11 min-w-11 flex items-center justify-center">
                  <FiEye
                    size={22}
                    strokeWidth={2}
                    className="text-royal-purple"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-royal-purple text-2xl font-normal">
                    Discover with curiosity
                  </h3>
                  <p className="text-forest-olive text-sm lg:text-base">
                    Guided discovery invites children to ask questions and
                    explore the world beyond their own experience.
                  </p>
                </div>
              </div>
              <div className="pt-10 pb-6 flex gap-5 border-b border-warm-stone">
                <div className="rounded-full bg-lavender-mist h-11 min-w-11 flex items-center justify-center">
                  <BiPalette size={22} className="text-royal-purple" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-royal-purple text-2xl font-normal">
                    Create with your hands
                  </h3>
                  <p className="text-forest-olive text-sm lg:text-base">
                    Interactive artistic activities make room for imagination,
                    participation and new ways of understanding.
                  </p>
                </div>
              </div>
              <div className="pt-10 pb-6 flex gap-5">
                <div className="rounded-full bg-lavender-mist h-11 min-w-11 flex items-center justify-center">
                  <BiChat size={22} className="text-royal-purple" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-royal-purple text-2xl font-normal">
                    Connect with one another
                  </h3>
                  <p className="text-forest-olive text-sm lg:text-base">
                    Explore diversity with care, noticing both the differences
                    and the connections in our world community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>
        <Section className="bg-buttercream">
          <div className="flex h-full gap-6 lg:gap-20 flex-col lg:flex-row">
            <div className="flex flex-col gap-5 lg:min-w-[420px]">
              <span className="text-royal-purple text-xs">
                WITH CARE AND RESPECT
              </span>
              <h2 className="text-royal-purple max-w-[350px] lg:max-w-none text-[32px] leading-10 lg:text-[46px] lg:leading-12 text-left">
                Acknowledging the land we share.
              </h2>
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-forest-olive text-sm lg:text-base">
                The City of Hamilton and CILC are on the traditional territory
                of the Erie, Neutral, Huron-Wendat, Haudenosaunee and
                Mississauga Nations.
              </p>
              <p className="text-forest-olive text-sm lg:text-base">
                This land is covered by the Dish with One Spoon Wampum Belt, an
                agreement between the Haudenosaunee and Anishinaabek to share
                and care for the resources around the Great Lakes. It is also
                covered by the Between the Lakes Purchase of 1792, between the
                Crown and the Mississaugas of the Credit First Nation.
              </p>
              <a
                href="https://nctr.ca/"
                className="text-royal-purple underline hover:opacity-80 font-semibold"
              >
                National Centre for Truth and Reconciliation&nbsp;
                <FiArrowUpRight
                  size={18}
                  strokeWidth={2}
                  className="inline-block"
                />
              </a>
            </div>
          </div>
        </Section>
      </div>
    </MainLayout>
  );
};

export default HomePage;
