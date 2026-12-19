import work from "../../work.json";

const origin = "https://longboardsetup.mvaneijgen.nl";
const site = "Longboard Setup";
const image = origin + "/social.jpg";
const alt = "Longboard Setup builder with a blue illustrated deck and a blue wheel.";
const pages = {
  "/": ["Longboard Setup Builder", "Build and share a longboard setup. Choose a deck, trucks and wheels from over 3,000 products and add your own parts."],
  "/setup/": ["Build a longboard", "Choose your parts, name your setup and copy a link to share with other riders."],
  "/setup/decks/": ["Longboard decks", "Browse longboard decks by brand and model, then choose a deck for your setup."],
  "/setup/trucks/": ["Longboard trucks", "Compare longboard trucks and select a pair to match your deck and wheels."],
  "/setup/wheels/": ["Longboard wheels", "Find wheels by model, size or brand to complete your longboard setup."],
  "/setup/custom/": ["Add a custom part", "Add bearings, bushings, brackets or another custom part to your longboard setup."],
  "/about/": ["About the builder", "Learn why Mitchel van Eijgen built a tool for riders to compare parts and share longboard setups."],
  "/contact/": ["Contact the creator", "Get in touch with Mitchel van Eijgen about Longboard Setup, the catalog or the source code."],
  "/submit/": ["Suggest a product", "Suggest a missing deck, truck or wheel, report a catalog correction or send a list of products."],
  "/privacy/": ["Privacy", "Privacy information for visitors to Longboard Setup."],
};

export default function metadata(route) {
  const path = route.path.replace(/\/?$/, "/");
  const search = path.match(/^\/setup\/(decks|trucks|wheels)\/search\/$/);
  const canonical = search ? "/setup/" + search[1] + "/" : path;
  const [label, description] = pages[canonical] || pages["/"];
  const title = canonical === "/" ? label : label + " | " + site;
  const url = origin + canonical;
  const og = {
    type: "website", site_name: site, locale: "en_US", title, description, url,
    image, "image:type": "image/jpeg", "image:width": "1200",
    "image:height": "630", "image:alt": alt,
  };
  const twitter = { card: "summary_large_image", title, description, image, "image:alt": alt };
  return {
    title,
    script: canonical === "/" ? [{ type: "application/ld+json", json: work }] : [],
    meta: [
      { name: "description", content: description },
      { name: "robots", content: pages[path] ? "max-image-preview:large" : "noindex,follow" },
      ...Object.keys(og).map(key => ({ property: "og:" + key, content: og[key] })),
      ...Object.keys(twitter).map(key => ({ name: "twitter:" + key, content: twitter[key] })),
    ],
    link: [{ rel: "canonical", href: url }],
  };
}
