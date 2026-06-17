import { useEffect, useState } from "react";
import LogList from "./Components/LogList";

function App() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;
  const totalPages = Math.max(1, Math.ceil(logs.length / pageSize));
  const displayedLogs = logs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  useEffect(() => {
    const fetchLogs = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=20",
      );
      const data = await response.json();

      const formattedLogs = data.map((item) => ({
        id: item.id,
        message: item.title,
        type: "success",
        source: "Historical Archive",
        timestamp: new Date().toLocaleTimeString(),
      }));

      setLogs(formattedLogs);
      setLoading(false);
    };

    fetchLogs();
  }, []);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        message: "New live log",
        type: Math.random() > 0.5 ? "success" : "error",
        source: "Live Server",
        timestamp: new Date().toLocaleTimeString(),
      };

      setLogs((prev) => [newLog, ...prev]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 p-5 md:p-10 text-slate-100">
      <div className="mx-auto max-w-7xl">
        <section className="mb-10 overflow-hidden rounded-[2rem] bg-gradient-to-r from-sky-600 via-indigo-700 to-fuchsia-600 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-200/80">
            Header
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Live Monitoring Dashboard
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-200/80 sm:text-lg">
            Historical logs load from the API, and live events appear
            automatically every few seconds. The data is displayed inside vivid
            card containers for better structure and readability.
          </p>
        </section>

        <section className="rounded-[2rem] bg-slate-900/95 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10 backdrop-blur-sm">
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.75rem] bg-gradient-to-br from-cyan-500 via-sky-500 to-indigo-500 p-6 shadow-xl shadow-sky-900/20">
              <h2 className="text-sm uppercase tracking-[0.28em] text-cyan-100">
                Total logs
              </h2>
              <p className="mt-3 text-3xl font-semibold text-white">
                {logs.length}
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-gradient-to-br from-emerald-500 via-lime-500 to-emerald-600 p-6 shadow-xl shadow-emerald-900/20">
              <h2 className="text-sm uppercase tracking-[0.28em] text-lime-100">
                Page limit
              </h2>
              <p className="mt-3 text-3xl font-semibold text-white">
                {pageSize}
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-gradient-to-br from-fuchsia-500 via-pink-500 to-orange-500 p-6 shadow-xl shadow-pink-900/20">
              <h2 className="text-sm uppercase tracking-[0.28em] text-pink-100">
                Current page
              </h2>
              <p className="mt-3 text-3xl font-semibold text-white">
                {currentPage} / {totalPages}
              </p>
            </div>
          </div>

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Logs Container
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Each log entry sits in a distinct card container for visual
                clarity and quick scanning.
              </p>
            </div>
            <span className="inline-flex rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 ring-1 ring-white/10">
              {loading ? "Loading" : `${displayedLogs.length} shown`}
            </span>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-[2rem] border border-slate-700 bg-slate-800/80 p-6 shadow-xl shadow-slate-950/40 animate-pulse"
                >
                  <div className="h-6 w-32 rounded-full bg-slate-700" />
                  <div className="mt-6 space-y-4">
                    <div className="h-4 w-full rounded bg-slate-700" />
                    <div className="h-4 w-5/6 rounded bg-slate-700" />
                    <div className="h-4 w-3/5 rounded bg-slate-700" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <LogList logs={displayedLogs} />
          )}
        </section>

        <footer className="mt-8 rounded-[2rem] bg-slate-900/95 p-6 text-slate-300 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Footer</h2>
              <p className="mt-2 text-sm text-slate-400">
                Page controls and summary are shown here to navigate log
                records.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
          <div className="mt-4 rounded-[1.5rem] bg-slate-800/80 p-4 text-sm text-slate-200">
            Showing {displayedLogs.length} of {logs.length} logs on this page.
            Use the footer buttons to paginate.
          </div>
        </footer>
      </div>
    </main>
  );
}

export default App;
