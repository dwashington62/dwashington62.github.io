import { execSync } from "node:child_process";
import Eleventy from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addGlobalData("generatorVersion", Eleventy.getVersion());

  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("dateTime", (date) => new Date(date).toISOString());
  eleventyConfig.addFilter("absoluteUrl", (path, base) => new URL(path, base).href);
  eleventyConfig.addFilter("twtxtTitle", (title) => title.replace(/\s+/g, " ").trim());

  // Build the Pagefind search index after every build, including dev rebuilds
  eleventyConfig.on("eleventy.after", () => {
    execSync("npx pagefind --site _site", { stdio: "inherit" });
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
