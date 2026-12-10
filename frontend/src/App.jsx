
import { useState } from "react";
import "./App.css";
import {
  LayoutDashboard,
  Database,
  FileText,
  BrainCircuit,
  BarChart3,
  Settings,
  Search,
  Bell,
  Sun,
  Moon,
  Upload,
  ArrowUpRight,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

function App() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [files, setFiles] = useState([]);

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Knowledge Base", icon: Database },
    { name: "Documents", icon: FileText },
    { name: "AI Assistant", icon: BrainCircuit },
    { name: "Analytics", icon: BarChart3 },
  ];

  const bg = dark ? "bg-[#090D18] text-white" : "bg-slate-100 text-slate-900";
  const panel = dark
    ? "bg-[#111827] border-slate-800"
    : "bg-white border-slate-200";
  const muted = dark ? "text-slate-400" : "text-slate-500";

  function handleUpload(event) {
    const selected = Array.from(event.target.files || []);
    setFiles((previous) => [...previous, ...selected]);
  }

  return (
    <div className={`min-h-screen ${bg} flex transition-colors duration-300`}>

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-20"} shrink-0 border-r ${dark ? "border-slate-800" : "border-slate-200"} p-5 flex flex-col transition-all duration-300`}>

        <div className="flex items-center gap-3 mb-12">
          <div className="bg-blue-600 p-2 rounded-xl">
            <BrainCircuit size={25} />
          </div>
          {sidebarOpen && (
            <div>
              <h1 className="font-bold text-xl">BizLens AI</h1>
              <p className={`text-xs ${muted}`}>Business Intelligence</p>
            </div>
          )}
        </div>

        {sidebarOpen && (
          <p className={`text-xs uppercase tracking-widest mb-4 ${muted}`}>
            Workspace
          </p>
        )}

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const selected = active === item.name;

            return (
              <button
                key={item.name}
                onClick={() => setActive(item.name)}
                title={item.name}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${
                  selected
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                    : dark
                      ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                      : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && (
                  <span className="text-sm font-medium">{item.name}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3">
          <button
            onClick={() => setActive("Settings")}
            className={`flex items-center gap-3 p-3 w-full rounded-xl ${muted} hover:bg-slate-800/50`}
          >
            <Settings size={20} />
            {sidebarOpen && "Settings"}
          </button>

          <div className={`p-3 rounded-xl border ${panel}`}>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                B
              </div>
              {sidebarOpen && (
                <div>
                  <p className="text-sm font-semibold">BizLens User</p>
                  <p className={`text-xs ${muted}`}>Workspace</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Top navigation */}
        <header className="flex justify-between items-center mb-10 gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 rounded-lg ${dark ? "hover:bg-slate-800" : "hover:bg-slate-200"}`}
            >
              <Menu size={21} />
            </button>
            <div>
              <p className={`text-xs ${muted}`}>Workspace / {active}</p>
              <h2 className="text-xl font-semibold">{active}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className={`p-2 rounded-xl border ${panel}`}>
              <Search size={19} />
            </button>
            <button className={`p-2 rounded-xl border ${panel}`}>
              <Bell size={19} />
            </button>
            <button
              onClick={() => setDark(!dark)}
              className={`p-2 rounded-xl border ${panel}`}
              title="Toggle theme"
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>
        </header>

        {/* Welcome section */}
        {active === "Overview" ? (
          <>
            <section className="mb-8">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Business Intelligence,{" "}
                    <span className="text-blue-500">Simplified.</span>
                  </h1>
                  <p className={muted}>
                    Transform business information into actionable insights.
                  </p>
                </div>
                <button
                  onClick={() => setActive("AI Assistant")}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-5 py-3 rounded-xl font-medium"
                >
                  <Sparkles size={18} />
                  Ask BizLens AI
                </button>
              </div>
            </section>

            {/* Statistics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Documents", value: files.length, icon: FileText },
                { label: "Knowledge Sources", value: "0", icon: Database },
                { label: "AI Insights", value: "0", icon: Sparkles },
                { label: "Data Sources", value: "0", icon: BarChart3 },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className={`p-5 rounded-2xl border ${panel}`}>
                    <div className="flex justify-between items-center mb-5">
                      <p className={`text-sm ${muted}`}>{stat.label}</p>
                      <Icon size={21} className="text-blue-500" />
                    </div>
                    <h3 className="text-3xl font-bold">{stat.value}</h3>
                    <p className={`text-xs mt-2 ${muted}`}>Workspace overview</p>
                  </div>
                );
              })}
            </section>

            {/* Main grid */}
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">

              {/* Upload area */}
              <div className={`xl:col-span-2 p-6 rounded-2xl border ${panel}`}>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-semibold text-lg">Knowledge Center</h3>
                    <p className={`text-sm mt-1 ${muted}`}>
                      Add business information to your AI knowledge base.
                    </p>
                  </div>
                  <Database className="text-blue-500" />
                </div>

                <label className={`border-2 border-dashed ${dark ? "border-slate-700 hover:border-blue-500" : "border-slate-300 hover:border-blue-500"} rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition`}>
                  <div className="bg-blue-500/10 text-blue-500 p-4 rounded-2xl mb-4">
                    <Upload size={30} />
                  </div>
                  <h4 className="font-semibold mb-2">
                    Upload your business files
                  </h4>
                  <p className={`text-sm ${muted}`}>
                    PDF, DOCX, CSV and Excel
                  </p>
                  <span className="mt-4 bg-blue-600 px-4 py-2 rounded-lg text-sm">
                    Browse files
                  </span>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.docx,.csv,.xlsx"
                    onChange={handleUpload}
                    className="hidden"
                  />
                </label>

                <div className="mt-5">
                  <h4 className="font-medium mb-3">Uploaded files</h4>
                  {files.length === 0 ? (
                    <p className={`text-sm ${muted}`}>No files uploaded yet.</p>
                  ) : (
                    files.map((file, index) => (
                      <div key={`${file.name}-${index}`} className={`flex items-center gap-3 p-3 mb-2 rounded-xl ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
                        <FileText className="text-blue-500" />
                        <span className="text-sm truncate">{file.name}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* AI panel */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-900 flex flex-col justify-between min-h-72">
                <div>
                  <div className="bg-white/15 p-3 rounded-xl w-fit mb-5">
                    <Sparkles size={25} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">
                    Your AI Business Assistant
                  </h3>
                  <p className="text-sm text-blue-100 leading-6">
                    Ask questions, explore business documents and discover insights using intelligent AI.
                  </p>
                </div>
                <button
                  onClick={() => setActive("AI Assistant")}
                  className="mt-8 bg-white text-blue-800 rounded-xl p-3 font-semibold flex items-center justify-center gap-2"
                >
                  Explore Assistant <ArrowUpRight size={18} />
                </button>
              </div>
            </section>

            {/* Bottom section */}
            <section className={`mt-5 p-6 rounded-2xl border ${panel}`}>
              <h3 className="font-semibold mb-2">Getting Started</h3>
              <p className={`text-sm ${muted}`}>
                Upload your first business document. We'll build the intelligent
                document processing and retrieval pipeline next.
              </p>
            </section>
          </>
        ) : (
          <section className={`p-8 rounded-2xl border ${panel}`}>
            <Sparkles className="text-blue-500 mb-4" size={32} />
            <h2 className="text-2xl font-bold mb-2">{active}</h2>
            <p className={muted}>
              This workspace module will be implemented in our upcoming development phases.
            </p>
            <button
              onClick={() => setActive("Overview")}
              className="mt-6 bg-blue-600 px-5 py-2 rounded-lg"
            >
              Back to Overview
            </button>
          </section>
        )}

        <footer className={`mt-10 text-center text-xs ${muted}`}>
          BizLens AI · Intelligent Business Knowledge Platform
        </footer>
      </main>
    </div>
  );
}

export default App;
