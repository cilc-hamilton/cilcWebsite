// Site-wide metadata used by PageMeta (titles, Open Graph and JSON-LD)
import { email, phone, socials } from "./contact";

export const siteUrl = "https://www.cilc.ca";
export const siteName = "Children's International Learning Centre";
export const defaultImage = {
  url: `${siteUrl}/images/v2/classroom-desktop.jpg`,
  width: 1440,
  height: 1080,
  alt: "Children sitting on the floor of a CILC classroom during a programme",
};

export const organization = {
  "@type": "NGO",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  alternateName: "CILC",
  url: `${siteUrl}/`,
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/v2/cilc-logo.png`,
    width: 200,
    height: 201,
  },
  description:
    "A Hamilton-based, not-for-profit charitable organization promoting respect for diversity and awareness of our world community through guided discovery and interactive artistic programmes.",
  foundingDate: "1970",
  email,
  telephone: phone.href.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hamilton",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  sameAs: socials.map((social) => social.href),
};
