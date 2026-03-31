module.exports = function (eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/assets");

  // Collection of all organizations (sorted by order field)
  eleventyConfig.addCollection("organizations", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/organizations/*.md")
      .sort((a, b) => (a.data.order || 99) - (b.data.order || 99));
  });

  // Filter: convert tag slug to display label
  eleventyConfig.addFilter("tagLabel", function (tag) {
    const labels = {
      housing: "Housing",
      transit: "Transit",
      bike: "Cycling",
      safety: "Street Safety",
      placemaking: "Placemaking",
      climate: "Climate",
    };
    return labels[tag] || tag;
  });

  // Filter: convert tag slug to Tailwind color classes
  eleventyConfig.addFilter("tagColor", function (tag) {
    const colors = {
      housing: "bg-amber-100 text-amber-800",
      transit: "bg-blue-100 text-blue-800",
      bike: "bg-green-100 text-green-800",
      safety: "bg-red-100 text-red-800",
      placemaking: "bg-purple-100 text-purple-800",
      climate: "bg-teal-100 text-teal-800",
    };
    return colors[tag] || "bg-gray-100 text-gray-700";
  });

  // Shortcode: render an organization card
  eleventyConfig.addShortcode("orgCard", function (org) {
    return `<div>${org.data.name}</div>`;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
