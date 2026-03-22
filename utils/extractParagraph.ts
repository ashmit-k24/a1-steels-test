export const extractParagraphs = (htmlString: string): string => {
  if (typeof DOMParser === "undefined") {
    const withoutFirstImg = htmlString.replace(/<img\b[^>]*>/i, "");
    const paragraphs = withoutFirstImg.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];

    if (paragraphs.length > 0) {
      return paragraphs
        .map((p) => p.replace(/<[^>]+>/g, "").trim())
        .filter(Boolean)
        .join(" ");
    }

    return withoutFirstImg.replace(/<[^>]+>/g, "").trim();
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");

  // Remove the first <img> tag if it exists
  const firstImage = doc.querySelector("img");
  if (firstImage) {
    firstImage.remove();
  }

  // Select all <p> tags and extract only the text content
  const paragraphs = Array.from(doc.querySelectorAll("p")).map(
    (p) => p.textContent?.trim() || "",
  );

  return paragraphs.join(" "); // Return cleaned plain text
};
