"use client";

import { useState, useCallback, useEffect } from "react";
import {
  Copy,
  Download,
  Trash2,
  Check,
  AlertCircle,
  FileJson,
  Minimize2,
  Maximize2,
  Braces,
  Type,
  Eraser,
  Wand2,
} from "lucide-react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [indent, setIndent] = useState(2);
  const [charCount, setCharCount] = useState(0);
  const [lineCount, setLineCount] = useState(0);

  const updateStats = useCallback((text: string) => {
    setCharCount(text.length);
    setLineCount(text ? text.split("\n").length : 0);
  }, []);

  const validateAndFormat = useCallback(
    (text: string, spaces: number) => {
      if (!text.trim()) {
        setOutput("");
        setError("");
        updateStats("");
        return;
      }
      try {
        const parsed = JSON.parse(text);
        const formatted = JSON.stringify(parsed, null, spaces);
        setOutput(formatted);
        setError("");
        updateStats(formatted);
      } catch (e) {
        setError(
          e instanceof Error ? e.message : "Invalid JSON"
        );
        setOutput("");
        updateStats("");
      }
    },
    [updateStats]
  );

  useEffect(() => {
    validateAndFormat(input, indent);
  }, [input, indent, validateAndFormat]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInput(value);
    updateStats(value);
  };

  const handleMinify = () => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError("");
      updateStats(minified);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const handleBeautify = () => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indent);
      setOutput(formatted);
      setError("");
      updateStats(formatted);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const handleEscape = () => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      const str = JSON.stringify(parsed);
      const escaped = str
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"')
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r")
        .replace(/\t/g, "\\t");
      setOutput(escaped);
      setError("");
      updateStats(escaped);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const handleUnescape = () => {
    if (!input.trim()) return;
    try {
      let text = input.trim();
      if (
        (text.startsWith('"') && text.endsWith('"')) ||
        (text.startsWith("'") && text.endsWith("'"))
      ) {
        text = text.slice(1, -1);
      }
      const unescaped = text
        .replace(/\\n/g, "\n")
        .replace(/\\r/g, "\r")
        .replace(/\\t/g, "\t")
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, "\\");
      const parsed = JSON.parse(unescaped);
      const formatted = JSON.stringify(parsed, null, indent);
      setOutput(formatted);
      setError("");
      updateStats(formatted);
    } catch (e) {
      try {
        const parsed = JSON.parse(input);
        const formatted = JSON.stringify(parsed, null, indent);
        setOutput(formatted);
        setError("");
        updateStats(formatted);
      } catch {
        setError(e instanceof Error ? e.message : "Invalid JSON");
      }
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Failed to copy to clipboard");
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
    updateStats("");
  };

  const handleLoadSample = () => {
    const sample = {
      name: "JSON Formatter Online",
      version: "1.0.0",
      features: ["Format", "Validate", "Minify", "Escape", "Download"],
      settings: {
        theme: "light",
        indentSize: 2,
        autoFormat: true,
      },
      stats: {
        users: 15000,
        rating: 4.8,
        reviews: 420,
      },
    };
    const sampleStr = JSON.stringify(sample, null, 2);
    setInput(sampleStr);
    setOutput(sampleStr);
    setError("");
    updateStats(sampleStr);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileJson className="w-6 h-6 text-blue-600" />
            <h1 className="text-lg font-semibold text-slate-900">
              JSON Formatter
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleLoadSample}
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors flex items-center gap-1.5"
            >
              <Wand2 className="w-4 h-4" />
              Sample
            </button>
            <button
              onClick={handleClear}
              className="px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleBeautify}
              className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors flex items-center gap-1.5"
            >
              <Maximize2 className="w-4 h-4" />
              Beautify
            </button>
            <button
              onClick={handleMinify}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors flex items-center gap-1.5"
            >
              <Minimize2 className="w-4 h-4" />
              Minify
            </button>
            <button
              onClick={handleEscape}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors flex items-center gap-1.5"
            >
              <Type className="w-4 h-4" />
              Escape
            </button>
            <button
              onClick={handleUnescape}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors flex items-center gap-1.5"
            >
              <Eraser className="w-4 h-4" />
              Unescape
            </button>
            <div className="h-6 w-px bg-slate-300 mx-1" />
            <div className="flex items-center gap-2">
              <Braces className="w-4 h-4 text-slate-500" />
              <span className="text-sm text-slate-600">Indent:</span>
              <select
                value={indent}
                onChange={(e) => setIndent(Number(e.target.value))}
                className="text-sm border border-slate-300 rounded-md px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={2}>2 spaces</option>
                <option value={4}>4 spaces</option>
                <option value={8}>8 spaces</option>
                <option value={0}>Tab</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Input */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Input JSON
              </label>
              <span className="text-xs text-slate-500">
                {charCount.toLocaleString()} chars · {lineCount.toLocaleString()}{" "}
                lines
              </span>
            </div>
            <textarea
              value={input}
              onChange={handleInputChange}
              placeholder='Paste your JSON here...&#10;Example: {"name": "John", "age": 30}'
              className="flex-1 min-h-[500px] w-full p-4 font-mono text-sm bg-white border border-slate-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              spellCheck={false}
            />
          </div>

          {/* Output */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                {error ? (
                  <span className="flex items-center gap-1.5 text-red-600">
                    <AlertCircle className="w-4 h-4" />
                    Error
                  </span>
                ) : (
                  "Formatted Output"
                )}
              </label>
              <div className="flex items-center gap-2">
                {output && (
                  <>
                    <button
                      onClick={handleCopy}
                      className="text-xs px-2 py-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors flex items-center gap-1"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleDownload}
                      className="text-xs px-2 py-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </>
                )}
              </div>
            </div>
            {error ? (
              <div className="flex-1 min-h-[500px] p-4 bg-red-50 border border-red-200 rounded-lg overflow-auto">
                <p className="text-sm text-red-700 font-mono whitespace-pre-wrap">
                  {error}
                </p>
              </div>
            ) : (
              <textarea
                value={output}
                readOnly
                className="flex-1 min-h-[500px] w-full p-4 font-mono text-sm bg-slate-100 border border-slate-300 rounded-lg resize-none focus:outline-none"
                spellCheck={false}
              />
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-center text-slate-500">
            JSON Formatter Online — Free, fast, and privacy-focused. All
            processing happens in your browser.
          </p>
        </div>
      </footer>
    </main>
  );
}
