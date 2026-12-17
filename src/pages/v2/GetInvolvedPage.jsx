import MainLayout from "../../layouts/MainLayout";
import PageMeta from "../../components/v2/PageMeta";
import Section from "../../layouts/Section";
import Button from "../../components/v2/Button";
import PageHero from "../../components/v2/PageHero";
import CtaBanner from "../../components/v2/CtaBanner";
import DonationCard from "../../components/v2/DonationCard";
import { useState } from "react";
import { cn } from "cn";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMinus, FiPlus } from "react-icons/fi";

// share image for this page (see PageMeta)
const shareImage = {
  url: "https://www.cilc.ca/images/v2/join.jpg",
  width: 1800,
  height: 1350,
  alt: "A CILC volunteer pointing to a place on a globe with children at an outdoor event",
};

const involvementCards = [
  {
    label: "Volunteer",
    title: "Become a Volunteer",
    text: "Volunteers are at the heart of the CILC. It all began in 1970 as a volunteer project of UNICEF and is still supported by volunteers today.",
    buttonLabel: "Ask about volunteering",
    to: "/v2/contact?message=volunteer#contact",
    color: "bg-pale-lime",
  },
  {
    label: "Membership",
    title: "Become a member",
    text: "Be part of the community supporting the CILC and its mission. Members help make our programmes possible.",
    buttonLabel: "Explore membership",
    to: "/v2/contact?message=membership#contact",
    color: "bg-buttercream",
  },
];

// `wide` supporters span two columns on desktop
const supporters = [
  {
    name: "Government of Canada",
    logo: "/images/sponsors/canada.png",
    href: "https://www.canada.ca",
    wide: true,
  },
  {
    name: "CMIM",
    logo: "/images/sponsors/cmim.png",
    href: "https://www.multiculturalmuseums.com",
  },
  {
    name: "City of Hamilton",
    logo: "/images/sponsors/hamilton.png",
    href: "https://www.hamilton.ca",
  },
  {
    name: "Hamilton Community Foundation",
    logo: "/images/sponsors/hcf.png",
    href: "https://www.hamiltoncommunityfoundation.ca",
  },
  {
    name: "Hamilton Youth Steel Orchestra",
    logo: "/images/sponsors/hyso.png",
    href: "https://www.hyso.ca",
  },
  { name: "Patrick J McNally Foundation" },
  { name: "The Guenther Foundation" },
];

const participantGroups = [
  {
    title: "Hamilton-Wentworth and Hamilton-Wentworth Catholic DSB",
    unit: "schools",
    names: [
      "A.M. Cunningham Elementary School",
      "Beverly Central Elementary School",
      "Collegiate Avenue Elementary School",
      "Cootes Paradise Elementary School",
      "Dr. Edgar Davey Elementary School",
      "Dundana Elementary School",
      "Earl Kitchener Elementary School",
      "École élémentaire Michaëlle Jean Elementary School",
      "Gatestone Elementary School",
      "Guy B. Brown Elementary School",
      "Highview Elementary School",
      "Hillcrest Elementary School",
      "Holy Name of Jesus Catholic Elementary School",
      "Huntington Park Elementary School",
      "Janet Lee Elementary School",
      "Lake Avenue Elementary School",
      "Mary Hopkins Elementary School",
      "Millgrove Elementary School",
      "Norwood Park Elementary School",
      "Queen Mary Elementary School",
      "Queen Victoria Elementary School",
      "Richard Beasley Elementary School",
      "Spencer Valley Elementary School",
      "St. Joachim Catholic Elementary School",
      "St. Patrick Catholic Elementary School",
      "Tapleytown Elementary School",
      "Tiffany Hill Elementary School",
      "Viscount Montgomery Elementary School",
      "Westwood Elementary School",
      "Yorkview Elementary School",
    ],
  },
  {
    title: "Halton and Halton Catholic DSB",
    unit: "schools",
    names: [
      "Anne J. MacArthur Public School",
      "Boyne Public School",
      "Brookdale Public School",
      "Bruce T. Lindley Public School",
      "Charles R Beaudoin Public School",
      "Glenview Public School",
      "Kings Road Public School",
      "P.L. Robertson Public School",
      "Pine Grove Public School",
      "St. Elizabeth Seton Catholic Elementary School",
      "St. Peter Catholic Elementary School",
    ],
  },
  {
    title: "Other visitors",
    unit: "groups",
    names: [
      "2nd Mount Albion Sparks Group - Girl Guides of Canada",
      "2nd Mount Hope Brownies Unit - Girl Guides of Canada",
      "65th Sparks, Brownies and Guides - Girl Guides of Canada",
      "66th Hamilton Brownies - Girl Guides of Canada",
      "6th Dundas Cubs Group - Scouts Canada",
      "Beasley Community Centre (Wesley Urban Ministries)",
      "Child Ventures Early Learning Academy",
      "Clark Boulevard Public School (Peel DSB)",
      "Colin MacDonald Community School",
      "Dr. Edgar Davey After School Program (YMCA)",
      "Immigrant Working Centre",
      "Jamesville Children's Centre (Day Care)",
      "Little Peoples Day Care",
      "Lynwood-Charlton Centre",
      "Paramount Family Centre (Day Care)",
      "Queen Victoria Child Care (YMCA)",
      "St. Peter's Day Care",
      "Strathcona SAGE Program",
      "Tapawingo Daycare",
    ],
  },
];

const GetInvolvedPage = () => {
  return (
    <MainLayout>
      <PageMeta
        title="Get involved"
        description="Donate, volunteer or become a member of the Children's International Learning Centre, and meet the supporters who make our programmes possible."
        image={shareImage}
      />
      <PageHero label="Join us" title="Get involved">
        Give, volunteer, become a member or stand with us as a supporter. There
        is a way for everyone to help.
      </PageHero>
      <Section className="bg-lavender-mist" contentBoundaryClassName="lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex flex-1 flex-col gap-5">
            <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
              Donate
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[46px] lg:leading-[54px] text-left">
              Help curious minds go further
            </h2>
            <p className="text-forest-olive text-sm lg:text-base">
              The CILC is a non-profit organization, established in 1970.
              Donations are one of the ways we keep our programmes running,
              alongside memberships, grants, admissions and the time given by
              volunteers.
            </p>
            <span className="text-deep-teal text-sm font-semibold">
              Registered charity BN # 13042 1456 RR0001
            </span>
          </div>
          <DonationCard
            title="Make a donation"
            className="w-full lg:w-[480px] shrink-0"
          />
        </div>
      </Section>
      <Section className="bg-white" contentBoundaryClassName="lg:py-18">
        {/* desktop: intro and stacked cards on the left, tall photo on the right;
            mobile: intro, photo, then the cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-8">
          <div className="flex flex-col gap-3 lg:col-start-1 lg:row-start-1">
            <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
              Get involved
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[40px] lg:leading-12 text-left">
              Join the CILC community
            </h2>
            <p className="text-forest-olive text-sm lg:text-base">
              The CILC is supported by volunteers, memberships, donations,
              grants and admissions. There are many ways to help carry this work
              forward, and two of the best are to volunteer or become a member.
            </p>
          </div>
          {/* the frame stretches to the full height of the left column */}
          <div className="relative h-64 overflow-hidden rounded-[20px] sm:h-80 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-auto">
            <img
              src="/images/v2/join.jpg"
              alt="A CILC member pointing to a place on a globe with children at an outdoor event"
              width={1800}
              height={1350}
              loading="lazy"
              decoding="async"
              className="v2-img absolute inset-0 size-full object-cover object-[62%_45%]"
            />
          </div>
          <div className="flex flex-col gap-5 lg:col-start-1 lg:row-start-2">
            {involvementCards.map((card) => (
              <InvolvementCard key={card.label} {...card} />
            ))}
          </div>
        </div>
      </Section>
      <Section className="bg-pale-sage" contentBoundaryClassName="lg:py-20">
        <div className="flex flex-col gap-10">
          <SectionHeadingRow label="With thanks" title="Our supporters">
            The CILC would like to thank the following partners and sponsors for
            their generous support.
          </SectionHeadingRow>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supporters.map((supporter) => (
              <SupporterCard key={supporter.name} {...supporter} />
            ))}
          </div>
        </div>
      </Section>
      <Section className="bg-warm-white" contentBoundaryClassName="lg:py-20">
        <div className="flex flex-col gap-10">
          <SectionHeadingRow
            label="Thank you to our visitors"
            title="Past participants"
          >
            The CILC would also like to thank visitors from these schools,
            groups and community organizations.
          </SectionHeadingRow>
          <div className="flex flex-col gap-4">
            {participantGroups.map((group, i) => (
              <ParticipantAccordion
                key={group.title}
                defaultOpen={i === 0}
                {...group}
              />
            ))}
          </div>
        </div>
      </Section>
      <CtaBanner
        title="Not sure where to start?"
        text="Tell us a little about yourself and we'll point you to the right way to take part."
        buttonLabel="Get in touch"
        to="/v2/contact?message=get-involved#contact"
      />
    </MainLayout>
  );
};

// supporters with a website link out and lift on hover; the rest are plain cards
const SupporterCard = ({ name, logo, href, wide }) => {
  const className = cn(
    "flex flex-col gap-4 rounded-2xl bg-white p-7",
    wide && "sm:col-span-2",
    !logo && "justify-center",
  );

  const content = (
    <>
      <h3 className="flex items-start justify-between gap-3 text-royal-purple text-xl font-normal">
        {name}
        {href && (
          <FiArrowUpRight
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
            className="mt-1 shrink-0 opacity-50 transition group-hover:opacity-100 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        )}
      </h3>
      {logo && (
        <>
          <div className="h-px w-full bg-warm-stone" />
          <img
            src={logo}
            alt={`${name} logo`}
            loading="lazy"
            decoding="async"
            className="h-[120px] w-full object-contain"
          />
        </>
      )}
    </>
  );

  if (!href) return <div className={className}>{content}</div>;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} (opens in a new tab)`}
      className={cn(
        className,
        "group ring-1 ring-transparent transition duration-200 hover:shadow-lg hover:ring-royal-purple/30 motion-safe:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-purple",
      )}
    >
      {content}
    </a>
  );
};

const SectionHeadingRow = ({ label, title, children }) => {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
      <div className="flex flex-col gap-3">
        <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
          {label}
        </span>
        <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[46px] lg:leading-12 text-left">
          {title}
        </h2>
      </div>
      <p className="text-forest-olive lg:max-w-[440px] text-sm lg:text-base">
        {children}
      </p>
    </div>
  );
};

const InvolvementCard = ({
  label,
  title,
  text,
  buttonLabel,
  to,
  href,
  color,
}) => {
  const button = (
    <Button
      size="lg"
      className="flex w-full sm:w-fit items-center justify-center gap-2 text-warm-white"
    >
      {buttonLabel} <FiArrowUpRight size={18} strokeWidth={2} />
    </Button>
  );

  return (
    <div
      className={cn("flex flex-col gap-4 rounded-[20px] p-8 lg:p-10", color)}
    >
      <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
        {label}
      </span>
      <h3 className="text-royal-purple text-[30px] lg:text-[36px] font-normal">
        {title}
      </h3>
      <p className="text-forest-olive text-sm lg:text-base">{text}</p>
      <div className="mt-2">
        {to ? (
          <Link to={to}>{button}</Link>
        ) : (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {button}
          </a>
        )}
      </div>
    </div>
  );
};

const ParticipantAccordion = ({ title, unit, names, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#e6e0d3] bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 bg-transparent px-6 py-5 text-left cursor-pointer lg:gap-6 lg:px-8 lg:py-6"
      >
        <span className="flex-1 font-lora text-royal-purple text-xl lg:text-2xl">
          {title}
        </span>
        <span className="hidden sm:block text-deep-teal text-sm font-semibold whitespace-nowrap">
          {names.length} {unit}
        </span>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-royal-purple text-royal-purple">
          {isOpen ? (
            <FiMinus size={18} strokeWidth={2} />
          ) : (
            <FiPlus size={18} strokeWidth={2} />
          )}
        </span>
      </button>
      {isOpen && (
        <div className="flex flex-col gap-6 px-6 pb-8 lg:px-8 animate-fade-in">
          <div className="h-px w-full bg-[#e6e0d3]" />
          <ul className="grid grid-cols-1 gap-x-7 sm:grid-cols-2 lg:grid-cols-3 list-none">
            {names.map((name) => (
              <li
                key={name}
                className="border-b border-[#e6e0d3] py-2.5 text-forest-olive text-[15px] leading-[22px]"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default GetInvolvedPage;
