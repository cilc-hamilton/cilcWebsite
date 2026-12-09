import MainLayout from "../../layouts/MainLayout";
import Section from "../../layouts/Section";
import Button from "../../components/v2/Button";
import PageHero from "../../components/v2/PageHero";
import DonationCard from "../../components/v2/DonationCard";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { donateLinks, email, phone, socials } from "../../data/v2/contact";

const ways = [
  {
    tag: "Give",
    title: "Donate",
    text: "Your gift helps the CILC keep hands-on global learning programmes going for children.",
    linkLabel: "Donate now",
    href: donateLinks.canadaHelps,
  },
  {
    tag: "Volunteer",
    title: "Volunteer",
    text: "Share your time and skills at programmes and events, and behind the scenes.",
    linkLabel: "Volunteer with us",
    to: "/get-involved",
  },
  {
    tag: "Join",
    title: "Become a member",
    text: "Join the community that helps sustain the CILC all year round.",
    linkLabel: "Become a member",
    href: donateLinks.canadaHelps,
  },
];

// .v2-field opts out of the legacy global input styles in index.css
const fieldStyle =
  "v2-field w-full rounded-[10px] border border-[#cfc6e0] bg-warm-white px-[18px] py-4 text-[15px] text-forest-olive placeholder:text-[#8a8497] focus:outline-none focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20";

const ContactPage = () => {
  return (
    <MainLayout>
      <PageHero label="We'd love to hear from you" title="Get in touch.">
        Questions about our programmes, booking, volunteering or membership?
        Send us a message or reach out directly, and we'll be happy to help.
      </PageHero>
      <Section className="bg-lavender-mist" contentBoundaryClassName="lg:py-18">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex w-full lg:w-[400px] shrink-0 flex-col justify-between gap-10">
            <div className="flex flex-col gap-4">
              <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
                Send a message
              </span>
              <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[36px] lg:leading-11 text-left">
                Tell us how we can help
              </h2>
              <p className="text-forest-olive text-base leading-[25px]">
                Share a few details and our team will get back to you by email.
              </p>
            </div>
            <DonationCard title="Prefer to give?" className="hidden lg:flex" />
          </div>
          <ContactForm />
          <DonationCard title="Prefer to give?" className="lg:hidden" />
        </div>
      </Section>
      <Section className="bg-pale-sage" contentBoundaryClassName="lg:py-18">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
              Three ways to help
            </span>
            <h2 className="text-royal-purple text-[32px] leading-10 lg:text-[40px] lg:leading-12 text-left">
              Choose how you'd like to take part
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ways.map((way) => (
              <WayCard key={way.title} {...way} />
            ))}
          </div>
        </div>
      </Section>
      <Section className="bg-warm-white" contentBoundaryClassName="lg:py-18">
        <div className="flex flex-col gap-7">
          <h2 className="text-royal-purple text-[28px] leading-9 lg:text-[32px] lg:leading-10 text-left">
            Contact us directly
          </h2>
          <div className="flex flex-col gap-8 lg:flex-row">
            <div className="flex flex-1 flex-col gap-5">
              <ContactCard
                label="Email"
                value={email}
                text="The quickest way to reach our team."
              >
                <PillLink href={`mailto:${email}`}>Send an email</PillLink>
              </ContactCard>
              <ContactCard
                label="Phone"
                value={phone.label}
                text="Give us a call about programmes or membership."
              >
                <PillLink href={phone.href}>Call us</PillLink>
              </ContactCard>
              <ContactCard
                label="Social"
                value="@CILC_HamOnt"
                text="Follow along for news and updates from the CILC."
              >
                {socials.map((social) => (
                  <PillLink key={social.name} href={social.href} external>
                    {social.name}
                  </PillLink>
                ))}
              </ContactCard>
            </div>
            {/* Placeholder until a contact photo is provided */}
            <div className="h-64 w-full lg:h-auto lg:w-[400px] shrink-0 rounded-[20px] bg-[#c8e6c9]" />
          </div>
        </div>
      </Section>
    </MainLayout>
  );
};

// Same submission setup as the old contact form (src/components/contactform.jsx)
const ContactForm = () => {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const key = import.meta.env.VITE_EMAIL_API_KEY;

  return (
    <form
      id="emailer"
      action="https://api.web3forms.com/submit"
      method="POST"
      className="flex flex-1 flex-col gap-[22px] rounded-[20px] bg-white p-6 lg:p-10"
    >
      <input type="hidden" name="apikey" value={key} readOnly />
      <input type="hidden" name="redirect" value={window.location.href} />
      <div className="flex flex-col gap-[22px] sm:flex-row sm:gap-5">
        <div className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="name"
            className="text-royal-purple text-[13px] font-semibold"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={fieldStyle}
          />
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="email"
            className="text-royal-purple text-[13px] font-semibold"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            required
            className={fieldStyle}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="text-royal-purple text-[13px] font-semibold"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="How can we help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className={`${fieldStyle} h-[170px] resize-none`}
        />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <Button
          type="submit"
          size="lg"
          className="flex items-center justify-center gap-2 text-warm-white"
        >
          Send message <FiArrowRight size={18} strokeWidth={2} />
        </Button>
        <span className="text-forest-olive text-sm">
          Or email us directly at{" "}
          <a href={`mailto:${email}`} className="underline hover:opacity-80">
            {email}
          </a>
        </span>
      </div>
    </form>
  );
};

const WayCard = ({ tag, title, text, linkLabel, to, href }) => {
  const linkStyle =
    "flex w-fit items-center gap-1 text-royal-purple text-[15px] font-semibold hover:opacity-80";

  return (
    <div className="flex min-h-[250px] flex-col justify-between gap-6 rounded-[20px] bg-white p-7">
      <div className="flex flex-col items-start gap-3.5">
        <span className="rounded-full bg-lavender-mist px-4 py-2 text-xs font-semibold text-royal-purple">
          {tag}
        </span>
        <h3 className="text-royal-purple text-[26px] font-normal">{title}</h3>
        <p className="text-forest-olive text-[15px] leading-[23px]">{text}</p>
      </div>
      {to ? (
        <Link to={to} className={linkStyle}>
          {linkLabel} <FiArrowUpRight size={16} strokeWidth={2} />
        </Link>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkStyle}
        >
          {linkLabel} <FiArrowUpRight size={16} strokeWidth={2} />
        </a>
      )}
    </div>
  );
};

const ContactCard = ({ label, value, text, children }) => {
  return (
    <div className="flex flex-col gap-5 rounded-[20px] border border-[#e6e0d3] bg-white p-6 lg:flex-row lg:items-center lg:gap-6 lg:p-8">
      <div className="flex flex-1 flex-col gap-2.5">
        <span className="text-deep-teal text-xs font-semibold tracking-[1.4px] uppercase">
          {label}
        </span>
        <span className="font-lora text-royal-purple text-[22px] lg:text-[26px] break-all">
          {value}
        </span>
        <p className="text-forest-olive text-[15px] leading-[23px]">{text}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </div>
  );
};

const PillLink = ({ href, external = false, children }) => {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="flex items-center gap-1 rounded-full border border-royal-purple px-5 py-3 text-sm font-semibold text-royal-purple hover:bg-royal-purple hover:text-warm-white transition-colors"
    >
      {children} <FiArrowUpRight size={14} strokeWidth={2.5} />
    </a>
  );
};

export default ContactPage;
