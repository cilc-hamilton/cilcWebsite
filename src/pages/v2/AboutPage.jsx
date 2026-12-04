import MainLayout from "../../layouts/MainLayout";
import Section from "../../layouts/Section";
import { useState } from "react";
import { cn } from "cn";
import { FiArrowUpRight, FiAward, FiChevronDown, FiX } from "react-icons/fi";

const timeline = [
  {
    year: "1970",
    title: "A single room, a big idea",
    text: "Founded in Hamilton on October 24 to help celebrate the 25th anniversary of the United Nations. Volunteers set up temporary displays in schools and libraries.",
  },
  {
    year: "1972",
    title: "Classes come to visit",
    text: "The Director of Education for Hamilton Public Schools approved class visits. School classes and community groups began coming to our permanent space at the MacNab St. YWCA.",
  },
  {
    year: "1988",
    title: "Becoming our own charity",
    text: "We incorporated as The Children's International Learning Centre (Hamilton) and received a charity registration number.",
  },
  {
    year: "1990",
    title: "A suite of our own",
    text: "A free-standing not-for-profit with its own Board of Directors, we were working from our own suite at 100 James St. S.",
  },
  {
    year: "2001–2020",
    title: "A home on King William Street",
    text: "For two decades, children and families explored cultures through our collection at 189 King William St.",
  },
  {
    year: "2017",
    title: "A clearer purpose",
    text: "We created a vision statement, updated our mission statement and introduced the globe logo we use today.",
  },
  {
    year: "2020",
    title: "Fifty years, celebrated online",
    text: "We marked our 50th anniversary with a virtual Golden Anniversary celebration.",
  },
  {
    year: "2022",
    title: "Discovery on the road",
    text: "We piloted our travelling Festivals of Light programme.",
  },
  {
    year: "2023",
    title: "Planning what's next",
    text: "We began planning future travelling and virtual programmes.",
  },
];

const recognitions = [
  {
    year: "2008",
    text: "Award of Excellence in Financial Reporting Transparency",
  },
  {
    year: "2013",
    text: "Outstanding Community based Organization • Hamilton Wentworth Occasional Teachers",
  },
  {
    year: "2016",
    text: "Governance Hall of Fame Award • Capacity Canada and Cowan Foundation",
  },
  {
    year: "2018",
    text: "Bronze, CHCH Business Excellence • Charitable/Non-Profit",
  },
  {
    year: "2019",
    text: "Platinum Best Learning Centre • Hamilton Spectator Readers' Choice",
  },
];

const members = [
  {
    name: "Lana Lowe",
    initials: "LL",
    role: "Executive Director",
    joined: "Hired 1997",
    color: "bg-pale-lime",
  },
  {
    name: "Eleanor Chithalen",
    initials: "EC",
    role: "Consultant",
    joined: "Involved since 1970",
    color: "bg-lavender-mist",
    bio: [
      "Eleanor Chithalen has been involved with the Children's International Learning Centre since its inception in 1970. Eleanor began work as a teaching volunteer at the CILC, in the basement of the YWCA in downtown Hamilton, in 1980.",
      "In 1988, when The Children's International Learning Centre was incorporated, Eleanor became the first president of its Board of Directors, a post she held until Sheila's retirement in 1994. Eleanor became the “Director of Programmes” (Sheila's chosen title) and in 1997 was able to hire the faithful and indefatigable Lana Lowe as our Executive Director.",
      "Eleanor oversaw the purchase and renovation of the building at 189 King William Street (CILC location from 2001-2020). She has served in many capacities in the organisation and is still active on the Programme Committee and is a programme facilitator.",
    ],
  },
  {
    name: "Gracia Abboud",
    image: "/images/v2/team/gracia_abboud.jpg",
    role: "Board member · Co-chair, Volunteer Committee",
    joined: "Joined October 2018",
    color: "bg-[#c8e6c9]",
    bio: [
      "Gracia has been an active member of the CILC since October of 2018 when she first moved to Hamilton. At the CILC, Gracia has engaged within various roles from display designer, to programme facilitator, to currently co-chair of the Volunteer Committee.",
      "Besides her role at the CILC, Gracia is a recent graduate from the Masters of Global Health at McMaster University.",
    ],
  },
  {
    name: "Mellissa Adoma",
    initials: "MA",
    role: "Board member · Programme Committee",
    joined: "Joined 2024",
    color: "bg-[#fde8c8]",
    bio: [
      "Mellissa is a child and youth worker and a student at Sheridan College, pursuing a degree in social and community development. She is passionate about working with children and aspires to be a teacher, guidance counsellor and youth mentor. She hopes to impact the younger generation both academically and socially.",
      "Mellissa joined CILC in 2024 when she did her internship with the organization. She assisted in creating the Water is Life traveling programme, member of the programme committee and hopes to be more active in educating young people about the importance of diversity.",
    ],
  },
  {
    name: "Simran Chugh",
    image: "/images/v2/team/simran_chugh.jpg",
    role: "Board member",
    joined: "Joined: to confirm",
    color: "bg-[#b2dfdb]",
    bio: [
      "Simran is passionate about her involvement with the CILC because of the highlight on diversity and the focus on molding young minds to understand how we are all similar in more ways than we are different. She hopes to have an impact on the community through her time and work with the CILC.",
      "In her free time, Simran is an avid reader, passionate about baking, and loves catching up with friends over coffee or dinner! Professionally, she works with P&G in sales.",
    ],
  },
  {
    name: "Sanjum Hunjam",
    image: "/images/v2/team/sanjum_hunjan.jpg",
    role: "Board member",
    joined: "Involved since 2019",
    color: "bg-[#f8bbd9]",
    bio: [
      "Final-year medical student at McMaster University and graduate of the Biomedical Discovery & Commercialization undergraduate programme.",
      "Has been involved with the CILC since 2019. A passionate and engaged member of the community who actively contributes to promoting diversity and equity within all domains of Hamilton and area.",
    ],
  },
  {
    name: "Gemma Patey",
    image: "/images/v2/team/gemma_patey.jpg",
    role: "Board member",
    joined: "Joined: to confirm",
    color: "bg-[#dcedc8]",
    bio: [
      "Gemma is a MSc candidate in International Development and Humanitarian Emergencies at the London School of Economics. She has spent time working in politics and organizing, with the belief that curiosity and empathy are the skills most needed in our communities for people of all ages.",
      "Gemma is invested in building a more equitable, community-focused future for youth and young people, which aligns perfectly with the mission of the CILC.",
    ],
  },
  {
    name: "Andre Preclaro",
    image: "/images/v2/team/andre_preclaro.jpg",
    role: "Board member",
    joined: "Volunteer since 2023",
    color: "bg-[#b3e5fc]",
    bio: [
      "Andre has lived in four different countries across three continents, and is now currently pursuing a master's degree in Public Administration at Dalhousie University. From that point, Andre hopes to work in government or at an NGO where he can bring intersectional, inclusive perspectives when workshopping policies.",
      "Andre has been at the CILC since 2023 and is honoured to volunteer with such compassionate, motivated, hard-working people and to learn about their perspectives.",
      "“Not everything that is faced can be changed, but nothing can be changed until it is faced.” ― James Baldwin",
    ],
  },
  {
    name: "Sahanah Thirukumar",
    image: "/images/v2/team/sahanah_thirukumar.jpg",
    role: "Board member · Co-chair, Communications Action Team",
    joined: "Volunteering fall 2018 · Board 2020",
    color: "bg-buttercream",
    bio: [
      "Sahanah has been a CILC volunteer since the fall of 2018, became a member of the Board of Directors in 2020 and currently co-chairs the Communications Action Team. She aims to truly dedicate her skills and efforts to the CILC's benevolent objectives and commit to promoting diversity, equity and inclusivity in our communities.",
      "Sahanah is pursuing her MSc in Pathology and Laboratory Medicine at Western University and spends her free time baking, writing and practicing Bharathanatyam.",
    ],
  },
  {
    name: "Jason Townsend",
    image: "/images/v2/team/jason_townsend.jpg",
    role: "Treasurer",
    joined: "Volunteer 2019 · Board 2023",
    color: "bg-[#d7ccc8]",
    bio: [
      "Jason first volunteered with the CILC in 2019, and was elected to the organization's Board of Directors in 2023. He currently serves as Treasurer and is a member of the Finance Committee and Fundraising Committee. He previously served on the Strategy & Visioning Committee in 2020.",
      "Jason works in investment banking at BMO, and holds a Bachelor of Commerce from McMaster University. He is passionate about the empowerment of children and senior citizens.",
    ],
  },
  {
    name: "Riya Trivedi",
    initials: "RT",
    role: "Board member",
    joined: "Committees August 2023 · Board August 2024",
    color: "bg-[#e1bee7]",
    bio: [
      "Riya joined the CILC By-Laws and Policy Committee and Strategy Planning and Vision Committee in August 2023 and later joined the Board of Directors in August 2024. She is passionate about community engagement, promoting equity and diversity, and loves to work with children!",
      "Outside of her role with the CILC, she is a third-year medical student at McMaster University and eager to train as a Family Physician.",
    ],
  },
];

// number of timeline entries shown on mobile before "Read more"
const MOBILE_TIMELINE_COUNT = 4;

const AboutPage = () => {
  const [isTimelineEnd, setIsTimelineEnd] = useState(false);
  const [isTimelineExpanded, setIsTimelineExpanded] = useState(false);

  const handleTimelineScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    setIsTimelineEnd(scrollTop + clientHeight >= scrollHeight - 8);
  };

  return (
    <MainLayout>
      <section className="bg-lavender-mist flex flex-col lg:flex-row">
        <img
          src="/images/v2/team/sheila_davies.jpg"
          alt="Sheila Davies, founder of CILC"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-80 lg:w-[383px] lg:h-auto lg:min-h-115 object-cover shrink-0"
        />
        <div className="flex flex-col justify-center gap-5 px-6 py-12 lg:pl-25 lg:pr-20 lg:py-16">
          <h1 className="text-royal-purple text-[32px] leading-10 lg:text-[46px] lg:leading-12 text-left">
            Founded in 1970
          </h1>
          <p className="text-forest-olive text-base">
            The late Sheila Davies founded CILC in October 1970, with the
            enthusiastic support of her husband, Dr. Doug Davies, to celebrate
            the United Nations' 25th anniversary. She believed that
            understanding people around the world could help children develop
            empathy.
          </p>
          <p className="text-forest-olive text-base">
            Sheila gathered dolls, clothes, artwork, batiks, shoes and household
            objects from over 100 countries. These objects offered children a
            way to discover people's lives, celebrate differences and recognise
            what we share.
          </p>
          <p className="text-forest-olive text-sm">
            Doug died in 2008 and Sheila in 2017. Their commitment to a more
            caring world remains part of CILC's story.
          </p>
        </div>
      </section>
      <Section
        className="bg-warm-white"
        contentBoundaryClassName="lg:pt-20 lg:pb-24"
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-24">
          <div className="flex flex-col gap-5 lg:max-w-[500px] shrink-0">
            <span className="text-royal-purple text-xs">
              OUR STORY, THROUGH THE YEARS
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[46px] lg:leading-12 text-left">
              Always growing. Always connecting.
            </h2>
            <p className="text-forest-olive text-base">
              From a single room and a few borrowed displays to artefacts from
              over 92 countries, a look at how the CILC has grown.
            </p>
          </div>
          <div className="relative flex-1">
            <div
              onScroll={handleTimelineScroll}
              className="lg:h-[470px] lg:overflow-y-auto lg:pr-7 scrollbar-purple"
            >
              <div className="relative">
                <div className="absolute left-[7px] top-3.5 bottom-0 w-0.5 bg-soft-lavender" />
                <ol className="relative flex flex-col gap-8 lg:gap-9 list-none">
                  {timeline.map((entry, i) => (
                    <TimelineEntry
                      key={entry.year}
                      className={cn(
                        i >= MOBILE_TIMELINE_COUNT &&
                          !isTimelineExpanded &&
                          "hidden lg:flex",
                      )}
                      {...entry}
                    />
                  ))}
                </ol>
                {!isTimelineExpanded && (
                  <div className="lg:hidden absolute bottom-0 left-0 right-0 h-40 pointer-events-none bg-linear-to-b from-warm-white/0 via-warm-white/80 to-warm-white/95" />
                )}
              </div>
            </div>
            {!isTimelineExpanded && (
              <button
                onClick={() => setIsTimelineExpanded(true)}
                className="lg:hidden flex w-full mt-8 items-center justify-center gap-1 bg-transparent p-0 text-sm font-semibold text-royal-purple cursor-pointer hover:opacity-80"
              >
                Read more <FiChevronDown size={16} strokeWidth={2.5} />
              </button>
            )}
            <div
              className={cn(
                "hidden lg:block absolute bottom-0 left-0 right-4 h-40 pointer-events-none bg-linear-to-b from-warm-white/0 via-warm-white/80 to-warm-white/95 transition-opacity duration-300",
                isTimelineEnd && "opacity-0",
              )}
            />
          </div>
        </div>
      </Section>
      <Section className="bg-buttercream">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex gap-2 items-center">
              <FiAward
                size={20}
                strokeWidth={1.5}
                className="text-royal-purple"
              />
              <span className="text-royal-purple text-xs">
                COMMUNITY RECOGNITION
              </span>
            </div>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[40px] lg:leading-12 text-left">
              Celebrating years of community impact
            </h2>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:gap-20">
            <div className="flex flex-col gap-4 lg:w-[400px] shrink-0">
              <a
                href="https://capacitycanada.ca/hamilton-agency-wins-award-for-board-turnaround/"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 w-fit"
              >
                <figure className="flex flex-col gap-2">
                  <img
                    src="/images/v2/cilc_award.jpg"
                    alt="CILC board members receiving the Governance Hall of Fame award"
                    width={800}
                    height={518}
                    loading="lazy"
                    decoding="async"
                    className="w-full lg:w-[400px] h-auto rounded-xl shadow-lg group-hover:opacity-90"
                  />
                  <figcaption className="text-forest-olive text-xs leading-5 group-hover:underline">
                    The CILC receiving a Governance Hall of Fame award from
                    Capacity Canada and the Cowan Foundation.&nbsp;
                    <FiArrowUpRight
                      size={14}
                      strokeWidth={2}
                      className="inline-block"
                    />
                  </figcaption>
                </figure>
              </a>
            </div>
            <ul className="flex flex-col flex-1 list-none">
              {recognitions.map((recognition) => (
                <li
                  key={recognition.year}
                  className="flex gap-5 lg:gap-7 py-3.5 border-b border-warm-stone text-sm lg:text-[15px] leading-[1.6]"
                >
                  <span className="text-royal-purple font-semibold w-12 shrink-0">
                    {recognition.year}
                  </span>
                  <span className="text-forest-olive">{recognition.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section
        className="bg-warm-white"
        contentBoundaryClassName="lg:pt-18 lg:pb-20"
      >
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <span className="text-royal-purple text-xs">
              THE PEOPLE BEHIND CILC
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[46px] lg:leading-12 text-left">
              Our Team
            </h2>
            <p className="text-forest-olive text-base">
              Every member of our team contributes unique experiences and a
              shared commitment to making a difference.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member) => (
              <MemberCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </Section>
    </MainLayout>
  );
};

const TimelineEntry = ({ year, title, text, className }) => {
  return (
    <li className={cn("flex gap-5 lg:gap-7 animate-fade-in", className)}>
      <div className="relative mt-1.5 size-4 min-w-4 rounded-full bg-royal-purple" />
      <div className="flex flex-col gap-2">
        <span className="text-deep-teal text-[13px] font-semibold tracking-[1.4px]">
          {year}
        </span>
        <h3 className="text-royal-purple text-xl lg:text-[26px] font-normal">
          {title}
        </h3>
        <p className="text-forest-olive text-sm lg:text-base leading-6 lg:leading-[25px]">
          {text}
        </p>
      </div>
    </li>
  );
};

const MemberCard = ({ name, initials, image, role, joined, color, bio }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex flex-col h-[390px] rounded-xl border border-light-stone overflow-hidden">
      <div
        className={cn(
          "flex h-[226px] shrink-0 items-center justify-center",
          color,
        )}
      >
        {image ? (
          <img
            src={image}
            alt={`Headshot of ${name}`}
            className="size-[216px] rounded-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex size-[216px] items-center justify-center rounded-full bg-warm-white font-lora text-[30px] text-royal-purple">
            {initials}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 bg-white px-6 pt-[18px] pb-6">
        <h3 className="text-royal-purple text-[22px] leading-[1.2] font-normal">
          {name}
        </h3>
        <span className="text-deep-teal text-[13px] font-semibold">{role}</span>
        <span className="text-leaf-green text-xs">{joined}</span>
        {bio && (
          <button
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            className="flex w-fit items-center gap-1 bg-transparent p-0 pt-1.5 text-[13px] font-semibold text-royal-purple cursor-pointer hover:opacity-80"
          >
            Read more <FiChevronDown size={14} strokeWidth={2.5} />
          </button>
        )}
      </div>
      {bio && (
        <div
          aria-hidden={!isOpen}
          className={cn(
            "absolute inset-0 flex flex-col gap-3.5 rounded-xl bg-royal-purple/96 px-6 pt-7 pb-5 transition-[opacity,visibility] duration-300",
            isOpen ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <div className="flex flex-col gap-1.5 pr-8">
            <h3 className="text-warm-white text-[22px] font-normal">{name}</h3>
            <span className="text-lavender-mist text-[13px] font-semibold">
              {role}
            </span>
            <span className="text-pale-lime text-xs">{joined}</span>
          </div>
          <div className="h-px w-full shrink-0 bg-warm-white/25" />
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-3.5 scrollbar-light">
            {bio.map((paragraph, i) => (
              <p key={i} className="text-pale-lilac text-sm leading-[22px]">
                {paragraph}
              </p>
            ))}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            aria-label={`Close ${name}'s bio`}
            className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-full bg-warm-white/16 p-0 text-warm-white cursor-pointer hover:bg-warm-white/25"
          >
            <FiX size={16} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AboutPage;
