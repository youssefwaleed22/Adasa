/** Turns post.content into blocks: headings + paragraphs */
export function parsePostContent(content) {
  return content.split("\n\n").map((block) => {
    if (block.startsWith("## ")) {
      const title = block.slice(3);
      const id = title.replace(/\s+/g, "-");
      return { type: "heading", id, title };
    }
    return { type: "paragraph", text: block };
  });
}

export function getHeadings(blocks) {
  return blocks.filter((block) => block.type === "heading");
}
