
import { useState } from "react";
import { API_BASE_URL } from "./config";
import "./style.css";

type Option = {
  title: string;
  description: string;
  pros: string[];
  cons: string[];
  risks: string[];
};

type Analysis = {
  problem_summary: string;
  options: Option[];
  recommendation: string;
  action_plan: string[];
  caution: string;
};

export default function App() {
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyze() {
    const text = problem.trim();

    if (text.length < 12) {
      setError("আপনার সমস্যাটি আরেকটু বিস্তারিত লিখুন (কমপক্ষে ১২ অক্ষর)।");
      return;
    }

    if (text.length > 3000) {
      setError("লেখাটি ৩,০০০ অক্ষরের মধ্যে রাখুন।");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/analyze`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ problem: text }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI উত্তর দিতে পারেনি।");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ইন্টারনেট বা সার্ভারে সমস্যা হয়েছে।"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>কী করবো? 🤔</h1>
      <p>আপনার সমস্যা লিখুন, সঠিক সিদ্ধান্ত নিতে সাহায্য করবে AI।</p>

      <textarea
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="আপনার সমস্যা বিস্তারিত বাংলায় লিখুন..."
        maxLength={3000}
      />

      <p>{problem.length}/3000</p>

      <button onClick={analyze} disabled={loading}>
        {loading ? "বিশ্লেষণ চলছে..." : "বিশ্লেষণ করুন"}
      </button>

      {error && <p className="error">{error}</p>}

      {result && (
        <section className="result">
          <h2>আপনার সমস্যার সারাংশ</h2>
          <p>{result.problem_summary}</p>

          <h2>সম্ভাব্য ৩টি পথ</h2>

          {result.options?.map((option, index) => (
            <article key={index} className="option">
              <h3>{option.title}</h3>
              <p>{option.description}</p>

              <h4>সুবিধা</h4>
              <ul>
                {option.pros?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <h4>অসুবিধা</h4>
              <ul>
                {option.cons?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <h4>ঝুঁকি</h4>
              <ul>
                {option.risks?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>
          ))}

          <h2>AI-এর পরামর্শ</h2>
          <p>{result.recommendation}</p>

          <h2>করণীয় পরিকল্পনা</h2>
          <ol>
            {result.action_plan?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>

          <h2>সতর্কতা</h2>
          <p>{result.caution}</p>
        </section>
      )}
    </main>
  );
}
