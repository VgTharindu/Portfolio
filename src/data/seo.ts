import { site, techStack } from "./content";

export const title = "VG Tharindu Sampath (vgtharindu) | Software Engineer, Sri Lanka";
export const description =
  "Portfolio of VG Tharindu Sampath (vgtharindu), Software Engineer Intern and HND IT undergraduate at SLIATE, Sri Lanka. Java, React, Next.js and Laravel projects.";

// schema.org data: tells search engines that all these names are one person.
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, alternateName: ["vgtharindu", "Tharindu Sampath"] },
    { "@type": "ProfilePage", "@id": `${site.url}/#profile`, url: `${site.url}/`, name: title, isPartOf: { "@id": `${site.url}/#website` }, mainEntity: { "@id": `${site.url}/#person` } },
    {
      "@type": "Person", "@id": `${site.url}/#person`,
      name: site.name, alternateName: ["Tharindu Sampath", "vgtharindu", "VG Tharindu", "Vg Tharindu"],
      url: `${site.url}/`, image: `${site.url}/images/vg-tharindu-sampath.jpg`, description,
      jobTitle: "Software Engineer Intern", email: `mailto:${site.email}`,
      worksFor: { "@type": "Organization", name: "Rightmo Web Solutions (PVT) LTD" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Sri Lanka Institute of Advanced Technological Education (SLIATE)" },
      address: { "@type": "PostalAddress", addressCountry: "LK" },
      knowsLanguage: ["Sinhala", "English"],
      knowsAbout: [...techStack, "Software Engineering", "Web Development"],
      sameAs: site.socials.filter(([, , u]) => u.startsWith("http")).map(([, , u]) => u.split("?")[0]),
    },
  ],
};
