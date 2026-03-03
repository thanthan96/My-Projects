import { useState, useEffect } from "react";
import axios from "axios";
import { Sparkles, Link as LinkIcon, Loader2 } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL;
function App() {
  const [url, setUrl] = useState("");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load existing articles on start
  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    // const res = await axios.get("http://localhost:5000/api/articles");
    const res = await axios.get(`${API_BASE_URL}/api/articles`);
    setArticles(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Sending to your backend
      // await axios.post("http://localhost:5000/api/summarize", { url });
      await axios.post(`${API_BASE_URL}/api/summarize`, { url });

      setUrl("");
      fetchArticles(); // Refresh the list
    } catch (err) {
      alert("Error summarizing article");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <header className="max-w-4xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 flex items-center justify-center gap-2">
          <Sparkles className="text-blue-500" /> AI Curator
        </h1>
        <p className="text-gray-600 mt-2">
          Paste a link, get an AI-powered summary instantly.
        </p>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Input Section */}
        <form onSubmit={handleSubmit} className="flex gap-2 mb-12">
          <div className="relative flex-1">
            <LinkIcon
              className="absolute left-3 top-3 text-gray-400"
              size={20}
            />
            <input
              type="url"
              placeholder="Paste article URL here..."
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
          <button
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-300 flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Summarize"}
          </button>
        </form>

        {/* Results Grid */}
        <div className="grid grid-cols-1 gap-6">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                {article.category}
              </span>
              <h3 className="text-xl font-semibold mt-3 text-gray-900">
                {article.title}
              </h3>
              <p className="text-gray-600 mt-2 leading-relaxed">
                {article.summary}
              </p>
              <a
                href={article.url}
                target="_blank"
                className="text-blue-500 text-sm mt-4 inline-block hover:underline"
              >
                Read Original Article →
              </a>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
