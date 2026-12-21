/* Shared copy for /about and /careers — taken verbatim from the live bystadium.com/about
   and /careers pages (2026-12-21). Only brand spelling is normalised ("SnackMagic" →
   "Snackmagic"), and the live cards' CMS-truncated titles ("Desk Setup of a Customer
   Succes..") are written out in full. Thumbnails: public/company (webp). `videoId` = the YouTube video each live card
   opens in its lightbox, in card order. */
import type { EpisodeItem } from "./EpisodeCarousel";

import lifeCpg from "@/public/company/life-cpg-merchants.webp";
import lifeDeskCsm from "@/public/company/life-desk-setup-csm.webp";
import lifeDeskSales from "@/public/company/life-desk-setup-sales.webp";
import lifeVishwas from "@/public/company/life-vishwas.webp";
import epAtypical from "@/public/company/ep-atypical-recruiting.webp";
import epBeYourself from "@/public/company/ep-be-yourself.webp";
import epCommunication from "@/public/company/ep-communication.webp";
import epDiversity from "@/public/company/ep-diversity.webp";
import epFuture from "@/public/company/ep-future-of-work.webp";
import epPersonalChange from "@/public/company/ep-personal-change.webp";
import epPersonalDev from "@/public/company/ep-personal-development.webp";
import epRole from "@/public/company/ep-role-evolution.webp";
import epTeamCulture from "@/public/company/ep-team-culture.webp";
import epValues from "@/public/company/ep-values.webp";
import epViewOfWork from "@/public/company/ep-view-of-work.webp";
import epWfh from "@/public/company/ep-work-from-home.webp";
import epWorkOurWay from "@/public/company/ep-work-our-way.webp";
import stBlitz from "@/public/company/story-blitz-scaling.webp";
import stIteration from "@/public/company/story-iteration-phase.webp";
import stLaunch from "@/public/company/story-the-launch.webp";
import stMoat from "@/public/company/story-strengthening-our-moat.webp";
import stPivot from "@/public/company/story-pandemic-pivot.webp";
import stPmf from "@/public/company/story-product-market-fit.webp";
import stRapid from "@/public/company/story-rapid-learning.webp";

export const COMPANY_LINKS = {
  careers: "/careers",
  openings: "https://apply.workable.com/bystadium/",
  videoSeries: "https://www.youtube.com/playlist?list=PLnuoDHNwT1mVQZqjl4SiOdtrnHl9o-Bch",
  snackmagic: "https://www.snackmagic.com/",
};

export const LIFE_AT_STADIUM: EpisodeItem[] = [
  { label: "Day in the life", title: "Working Remotely with Vishwas", description: "Check out a day in the life of Vishwas as he works remotely!", image: lifeVishwas, videoId: "3JrP5YYuhf0" },
  { label: "Desk setup", title: "Desk Setup of a Customer Success Manager", description: "Our Customer Success Manager, Bonnie O’C’s shares remote work tips.", image: lifeDeskCsm, videoId: "YCa-226ceK4" },
  { label: "Day in the life", title: "Day In The Life of a CPG Merchants Lead", description: "A day in the life of Morgan Brod, a CPG Merchants Lead.", image: lifeCpg, videoId: "37raRkJas6Q" },
  { label: "Desk setup", title: "Desk Setup of A Sales Representative", description: "Organization is key! From a lemon print calendar to a Starbucks reusable cup, Jill..", image: lifeDeskSales, videoId: "elc1yNomHOo" },
];

export const VIDEO_SERIES: EpisodeItem[] = [
  { title: "Work, Our Way", description: "Do you dislike your job? You’re not alone. More than 50% of US workers are dissatisfied.", image: epWorkOurWay, videoId: "6m4kztG11EE" },
  { title: "Atypical Recruiting", description: "“Anything you want to do is possible...\" Shaunak Amin", image: epAtypical, videoId: "qxzO5ciy8KM" },
  { title: "Role Evolution", description: "\"Being able to have the opportunity to launch a product from scratch in three weeks is something you rarely get to do!...\" — Denise Paik", image: epRole, videoId: "ys2DR11s1Rc" },
  { title: "Personal Development", description: "“I’m a very quiet person. Working With Snackmagic has made me come out of my shell...” says Kevin Cannon sitting confidently.", image: epPersonalDev, videoId: "WQmp9zWMxU4" },
  { title: "Team Culture", description: "The biggest satisfaction for our team culture is to witness people grow just after 6 months with us.", image: epTeamCulture, videoId: "FQzwy-fLBec" },
  { title: "Values", description: "\"Failure is a very accepted thing at Snackmagic...\" -Adam Lavin", image: epValues, videoId: "7Gcy55TmPB8" },
  { title: "Diversity", description: "Describe Snackmagic From a Diversity Standpoint", image: epDiversity, videoId: "FBJZF9inEz4" },
  { title: "Work from home", description: "How Does The Team Work From Home?", image: epWfh, videoId: "IHXNGJlLSDQ" },
  { title: "View of Work", description: "How is Working at Snackmagic Different than Other Jobs?", image: epViewOfWork, videoId: "mu0t0mAN0pM" },
  { title: "Be Yourself", description: "How Does Snackmagic Support Individuality?", image: epBeYourself, videoId: "zlfcwmFM6v4" },
  { title: "Communication", description: "How Does the Snackmagic Team Communicate with Each Other?", image: epCommunication, videoId: "etkh_eQu6ks" },
  { title: "Personal Change", description: "How Have You Changed Since Being at Snackmagic?", image: epPersonalChange, videoId: "FlzQV6YeK6E" },
  { title: "Future of Work", description: "Insider tips on how you can gain freedom in the workplace.", image: epFuture, videoId: "oXiDgmLPsNg" },
].map((e, i) => ({ ...e, label: `Episode ${i + 1}` }));

export const SNACKMAGIC_STORY: EpisodeItem[] = [
  { title: "The Ultimate Pandemic Pivot", description: "Watch how Stadium decided to pivot from delivering lunches to shipping snacks and beverages", image: stPivot, videoId: "vLZIqRJqess" },
  { title: "The Launch", description: "Take a peek into how Snackmagic launched in just 30 days. From Idea to First Order in 3 Weeks", image: stLaunch, videoId: "XLRG2rdyLCw" },
  { title: "Rapid Learning", description: "Watch how Snackmagic talked to customers and listened hard to build their business", image: stRapid, videoId: "bb3kV6fUwME" },
  { title: "The Iteration Phase", description: "Iterating. Changing The Wheels of A Moving Car. Watch how the small tweaks we made yielded big results", image: stIteration, videoId: "Dkx1xLCUlKc" },
  { title: "Getting to Product-Market Fit", description: "Getting to Product-Market Fit. Find out all the juicy secrets behind The Story of Snackmagic.", image: stPmf, videoId: "jnvsemBfNlQ" },
  { title: "Strengthening Our Moat", description: "Adding new products to our menu-custom swag to cater to our corporate customer base", image: stMoat, videoId: "iDoCN7f0qd4" },
  { title: "Blitz Scaling", description: "Introducing: Snackmagic international. From US only gifting to global gifting", image: stBlitz, videoId: "8Z0MXjOCnQ4" },
].map((e, i) => ({ ...e, label: `Episode ${i + 1}` }));

export const SNACKMAGIC_STORY_COPY = {
  caption: "The Story of Snackmagic",
  title: "How it all started",
  description:
    "We’ve planted our roots in the food business and have reached incredible growth since. Watch how Snackmagic evolved from a B2B food delivery business to what it is today!",
  cta: { label: "Go to Snackmagic", href: COMPANY_LINKS.snackmagic },
};
