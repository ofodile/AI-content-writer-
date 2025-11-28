export default function Article({ content }) {
  if (!content) return null;

  // Simple Markdown-to-HTML parser
  function parseMarkdownToHTML(text) {
    if (!text) return "";

    const lines = text.split(/\r?\n/);
    let html = "";
    let inList = false;

    lines.forEach((line) => {
      line = line.trim();
      if (!line) {
        html += "<br/>";
        return;
      }

      if (line.startsWith("### ")) html += `<h3>${line.replace("### ", "")}</h3>`;
      else if (line.startsWith("## ")) html += `<h2>${line.replace("## ", "")}</h2>`;
      else if (line.startsWith("# ")) html += `<h1>${line.replace("# ", "")}</h1>`;
      else if (line.startsWith("* ")) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${line.replace("* ", "")}</li>`;
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<p>${line}</p>`;
      }
    });

    if (inList) html += "</ul>";

    return html;
  }

  const htmlContent = parseMarkdownToHTML(content);

  return ( 
    <div
      className="prose prose-lg prose-neutral dark:prose-invert max-w-none mt-6"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
}
