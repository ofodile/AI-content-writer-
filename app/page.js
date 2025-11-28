"use client";
import { useState } from "react";

export default function AIWriter() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");
  const [keywords, setKeywords] = useState("");
  const [words, setWords] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  // Step 1: Convert AI Markdown-like text to HTML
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

  async function generate() {
    if (!topic) return alert("Please enter a topic");

    setLoading(true);

    const res = await fetch("/api/ai-writer", {
      method: "POST",
      body: JSON.stringify({ topic, tone, keywords, words }),
    });

    const data = await res.json();
    setResult(data.content); // Markdown-like text
    setLoading(false);
  }

  const htmlContent = parseMarkdownToHTML(result);

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="head">AI Content Writer</h1>
      <p className="text">
        Create high-quality, SEO-optimized, human-sounding articles in seconds with AI.
      </p>
      <div className="flex flex-col gap-3">
        <input
          className="border p-3 rounded w-full h-20"
          placeholder="Enter article topic…"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <select
          className="border p-3 rounded w-full"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <option>Professional</option>
          <option>Friendly</option>
          <option>Funny</option>
          <option>Serious</option>
          <option>Informative</option>
        </select>

        <input
          className="border p-3 rounded w-full"
          placeholder="Keywords (comma separated)"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
        />

        <input
          type="number"
          className="border p-3 rounded w-full"
          placeholder="Word count (e.g 500)"
          value={words}
          onChange={(e) => setWords(e.target.value)}
        />

        <button
          onClick={generate}
          className="mt-9 mb-5 bg-blue-600 text-white p-3 rounded-lg w-full font-semibold"
        >
          {loading ? "Generating..." : "Generate Article"}
        </button>
      </div>
      
      <h2 className="generated">Generated Article</h2>

      {/* Render formatted HTML */}
      {result && (
        <div
          className="prose prose-lg max-w-none mt-6 border p-5 rounded"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      )}
      {!result && (
        <textarea value={result} readOnly className="w-full h-96 mt-5 border p-4 rounded"
        placeholder="Generated content will appear here..."
        ></textarea>
      )}
    </div>
  );
}
