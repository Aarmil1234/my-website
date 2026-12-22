import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Mind2PixelPortfolio from "./Mind2PixelPortfolio";
import Projects from "./Projects";

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isProjectsPage = pathname === "/projects";
    const title = isProjectsPage
      ? "Mind2Pixel Projects | Website & App Portfolio in Ahmedabad"
      : "Mind2Pixel | Website & App Development in Ahmedabad";
    const description = isProjectsPage
      ? "Explore website, WordPress, Android app, and design projects from Mind2Pixel, an Ahmedabad digital solutions company."
      : "Mind2Pixel is an Ahmedabad, Gujarat digital solutions company for website and WordPress development, Android apps, graphic design, and SEO.";
    const canonicalUrl = `https://mind2pixel.in${isProjectsPage ? "/projects" : "/"}`;

    document.title = title;

    const setMeta = (selector: string, attribute: "name" | "property", key: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteMetadata />
      <Routes>
        <Route path="/" element={<Mind2PixelPortfolio />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </>
  );
}
