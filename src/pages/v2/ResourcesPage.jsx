import MainLayout from "../../layouts/MainLayout";
import PageMeta from "../../components/v2/PageMeta";
import Section from "../../layouts/Section";
import Button from "../../components/v2/Button";
import PageHero from "../../components/v2/PageHero";
import { useState } from "react";
import { cn } from "cn";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiPlay } from "react-icons/fi";
import books from "../../data/v2/books";

const categories = [
  {
    number: "01",
    title: "Book recommendations",
    text: "Our top picks for students, grouped by recommended age.",
    linkLabel: "Browse books",
    href: "#books",
    color: "bg-pale-lime",
  },
  {
    number: "02",
    title: "Past Newsletters",
    text: "Look back at programmes, events and news from the CILC",
    linkLabel: "Read newsletters",
    href: "#newsletters",
    color: "bg-lavender-mist",
  },
  {
    number: "03",
    title: "Videos",
    text: "Short films that show how children explore, create and connect at the CILC.",
    linkLabel: "Watch videos",
    href: "#videos",
    color: "bg-buttercream",
  },
];

const ages = ["4-6", "6-8", "8-12", "12+"];

// placeholder colours behind each book cover, cycled in order
const coverColors = [
  "bg-pale-lime",
  "bg-lavender-mist",
  "bg-buttercream",
  "bg-[#b2dfdb]",
];

const newsletters = [
  {
    title: "2023 Winter/Spring",
    href: "https://drive.google.com/file/d/1I4ij4443xYqB-T_QnR0Y2iu-AkWN4JkV/view",
  },
  {
    title: "2022 Fall",
    href: "https://drive.google.com/file/d/1-iSjMnZdkgNul4r7foQa9owKF1_hcrBt/view",
  },
  {
    title: "2022 Spring/Summer",
    href: "https://drive.google.com/file/d/11dGEGiq2JZc90ytsB9pO9WcHiyu5GHS3/view",
  },
  {
    title: "2022 Winter",
    href: "https://drive.google.com/file/d/1jRMNBgFOcnDiIDWxiJBg17DHCeTW2gmI/view",
  },
  {
    title: "2021 Holiday",
    href: "https://drive.google.com/file/d/1YK_i71lYoEzLklv4oy1seKpI-4VlS5gI/view",
  },
  {
    title: "2021 Fall",
    href: "https://drive.google.com/file/d/1cIbOZSZXJPeop5gA6iLVs8RmuvykCggF/view",
  },
];

const videos = [
  { id: "_Rdp1Q4bNhU", title: "CILC's Golden Anniversary Event" },
  {
    id: "5zx6yAg_QFQ",
    title: "Explore the world at Children's International Learning Centre",
  },
  { id: "1mKjV4e159M", title: "Interactive learning at CILC" },
  { id: "i_FGRviFhsw", title: "Volunteer at CILC" },
  {
    id: "G7Bl3Z35kTM",
    title: "Support the Children's International Learning Centre",
  },
];

// number of books shown per age group before "Show more"
const BOOKS_PER_PAGE = 4;

const ResourcesPage = () => {
  const [age, setAge] = useState(ages[0]);
  const [isShowingAllBooks, setIsShowingAllBooks] = useState(false);

  const ageBooks = books.filter((book) => book.age === age);
  const visibleBooks = isShowingAllBooks
    ? ageBooks
    : ageBooks.slice(0, BOOKS_PER_PAGE);

  const selectAge = (newAge) => {
    setAge(newAge);
    setIsShowingAllBooks(false);
  };

  return (
    <MainLayout>
      <PageMeta
        title="Resources"
        description="Book recommendations by age, past newsletters and videos from the Children's International Learning Centre to help children explore our diverse world."
      />
      <PageHero
        label="Resources"
        title="Resources to explore our diverse world"
        stacked
      >
        Book recommendations, past newsletters and videos from the Children's
        International Learning Centre.
      </PageHero>
      <Section className="bg-warm-white" contentBoundaryClassName="pt-0 lg:pt-0 lg:pb-18">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {categories.map((category) => (
            <a
              key={category.number}
              href={category.href}
              className={cn(
                "group flex flex-col gap-3.5 rounded-2xl p-8 transition duration-200 hover:shadow-lg motion-safe:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-purple",
                category.color,
              )}
            >
              <span className="text-deep-teal text-[13px] font-semibold">
                {category.number}
              </span>
              {/* a link card, not a section: the section below has the h2 */}
              <span className="font-lora text-royal-purple text-[28px] leading-9">
                {category.title}
              </span>
              <p className="text-forest-olive text-[15px] leading-[23px]">
                {category.text}
              </p>
              <span className="flex items-center gap-1 text-royal-purple text-sm font-semibold group-hover:opacity-80">
                {category.linkLabel} <FiArrowRight size={14} strokeWidth={2.5} />
              </span>
            </a>
          ))}
        </div>
      </Section>
      <Section
        id="books"
        className="bg-white scroll-mt-24"
        contentBoundaryClassName="lg:py-18"
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5 rounded-[20px] bg-royal-purple px-6 py-8 lg:px-12 lg:py-10">
            <h2 className="text-warm-white text-[24px] leading-8 lg:text-[28px] lg:leading-9 text-left">
              Our top book recommendations for students, by recommended age:
            </h2>
            <div className="flex flex-wrap gap-3">
              {ages.map((option) => (
                <Button
                  key={option}
                  onClick={() => selectAge(option)}
                  aria-pressed={age === option}
                  className={cn(
                    "rounded-full px-5 py-2.5 font-semibold text-royal-purple",
                    age === option ? "bg-pale-lime" : "bg-warm-white",
                  )}
                >
                  Ages {option}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-royal-purple text-[30px] font-normal">
              Ages {age}
            </h3>
            <div className="h-px w-full bg-royal-purple/25" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleBooks.map((book, i) => (
              <BookCard
                key={book.title}
                color={coverColors[i % coverColors.length]}
                {...book}
              />
            ))}
          </div>
          {ageBooks.length > BOOKS_PER_PAGE && (
            <Button
              variant="outlinePurple"
              onClick={() => setIsShowingAllBooks(!isShowingAllBooks)}
              className="mx-auto flex items-center gap-2 rounded-full px-8 py-3.5 text-[15px]"
            >
              {isShowingAllBooks ? "Show less" : "Show more"}
              <FiArrowDown
                size={16}
                strokeWidth={2}
                className={cn(isShowingAllBooks && "rotate-180")}
              />
            </Button>
          )}
        </div>
      </Section>
      <Section
        id="newsletters"
        className="bg-buttercream scroll-mt-24"
        contentBoundaryClassName="lg:py-18"
      >
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <h2 className="text-royal-purple text-[26px] leading-9 lg:text-[30px] text-left">
              Check out some of our past newsletters below!
            </h2>
            <div className="h-px w-full bg-royal-purple/25" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {newsletters.map((newsletter) => (
              <a
                key={newsletter.title}
                href={newsletter.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-white px-7 py-[22px] hover:shadow-md transition-shadow"
              >
                <span className="font-lora text-royal-purple text-xl">
                  {newsletter.title}
                </span>
                <span className="flex items-center gap-1 text-deep-teal text-sm font-semibold">
                  View <FiArrowUpRight size={14} strokeWidth={2.5} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </Section>
      <Section
        id="videos"
        className="bg-warm-white scroll-mt-24"
        contentBoundaryClassName="lg:py-18"
      >
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <h2 className="text-royal-purple text-[26px] leading-9 lg:text-[30px] text-left">
              Videos
            </h2>
            <div className="h-px w-full bg-royal-purple/25" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {videos.map((video) => (
              <a
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3.5"
              >
                <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-royal-purple">
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover opacity-60 transition-opacity group-hover:opacity-80"
                  />
                  <div className="relative flex size-11 items-center justify-center rounded-full bg-warm-white pl-0.5 text-royal-purple">
                    <FiPlay size={18} fill="currentColor" />
                  </div>
                </div>
                <span className="font-lora text-royal-purple text-lg leading-6 group-hover:underline">
                  {video.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </Section>
    </MainLayout>
  );
};

const BookCard = ({ title, author, series, summary, image, color }) => {
  return (
    <div className="flex flex-col gap-3.5 rounded-xl bg-warm-white p-6 animate-fade-in">
      <div
        className={cn(
          "flex h-[200px] w-full items-center justify-center rounded-lg p-3",
          color,
        )}
      >
        {image && (
          <img
            src={image}
            alt={`Book cover of ${title} by ${author}`}
            loading="lazy"
            decoding="async"
            className="v2-img max-h-full max-w-full rounded-sm shadow-md"
          />
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <h4 className="text-royal-purple text-xl leading-[26px]">{title}</h4>
        <span className="text-deep-teal text-sm">{author}</span>
        {series && (
          <span className="text-forest-olive text-xs italic">{series}</span>
        )}
      </div>
      <div className="h-px w-full bg-royal-purple/15" />
      <p className="text-forest-olive text-sm leading-[21px]">{summary}</p>
    </div>
  );
};

export default ResourcesPage;
