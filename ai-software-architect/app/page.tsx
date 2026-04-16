/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import axios from "axios";
import dynamic from "next/dynamic";
import {
  Cpu,
  Layout,
  Activity,
  Lightbulb,
  Terminal,
  ChevronRight,
  ShieldCheck,
  Binary,
  HardDrive,
  Network,
} from "lucide-react";

// Dynamic import for Mermaid to avoid SSR issues
const Mermaid = dynamic(() => import("./components/Mermaid"), { ssr: false });

export default function ArchitectPortal() {
  const [loading, setLoading] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");

  const [result, setResult] = useState<any>(null);

  const handleArchitect = async () => {
    if (!description) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post("/api/analyze", {
        projectName: projectName || "Unnamed_Project",
        projectDescription: description,
      });
      setResult(res.data.data);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert("Architectural Core Offline. Ensure Port 3000 is active.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-300 font-mono selection:bg-violet-500/30">
      {/* 1. STICKY SYSTEM HEADER */}
      <nav className="sticky top-0 z-50 bg-[#0B0E14]/80 backdrop-blur-xl border-b border-slate-800 px-6 py-3">
        <div className="max-w-[1800px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-violet-600 p-1.5 rounded shadow-lg shadow-violet-500/20">
              <Binary className="text-white w-5 h-5" />
            </div>
            <h1 className="text-sm font-black tracking-widest uppercase text-white">
              ARCHITECT-IQ <span className="text-violet-500">v1.0</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-700">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                System Kernel: Stable
              </span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-[1800px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 2. LEFT: SPECIFICATION PANEL (IDE Side) */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#11141D] border border-slate-800 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-6">
              <Terminal className="w-4 h-4 text-violet-500" />
              <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                System Parameters
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase mb-2 block">
                  Application Identifier
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. FinSecure-Mobile-Core"
                  className="w-full bg-[#0B0E14] border border-slate-800 rounded-lg px-4 py-3 text-xs text-violet-400 outline-none focus:border-violet-500 transition-all"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase mb-2 block">
                  Operational Logic / Architecture Goal
                </label>
                <textarea
                  rows={8}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe data flows, microservices, and stack requirements..."
                  className="w-full bg-[#0B0E14] border border-slate-800 rounded-lg p-4 text-xs text-slate-400 outline-none focus:border-violet-500 transition-all resize-none leading-relaxed"
                />
              </div>

              <button
                onClick={handleArchitect}
                disabled={loading}
                className="w-full bg-violet-600 hover:bg-violet-500 text-white font-black py-4 rounded-lg transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Cpu className="w-4 h-4" />
                    <span>Compile Architecture</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* CAPABILITIES SECTION */}
          <div className="grid grid-cols-1 gap-2">
            {[
              { l: "Mermaid Visualization", i: <Network size={16} /> },
              { l: "Scalability Metric Engine", i: <Activity size={16} /> },
              { l: "Design Pattern Audit", i: <ShieldCheck size={16} /> },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 bg-[#11141D] border border-slate-800 rounded-xl"
              >
                <div className="text-violet-500">{item.i}</div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {item.l}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. RIGHT: ARCHITECTURE WORKSPACE (The Masterpiece) */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          {!result && !loading ? (
            <div className="h-full min-h-[600px] flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-2xl bg-[#11141D]/50 text-slate-600">
              <Layout size={60} strokeWidth={1} />
              <p className="mt-4 text-[11px] font-black uppercase tracking-[0.3em]">
                Initialize Kernel to Render Architecture
              </p>
            </div>
          ) : (
            result && (
              <div className="flex flex-col gap-6 animate-in fade-in duration-700">
                {/* SYSTEM BLUEPRINT - MERMAID DIAGRAM (Section 1) */}
                <div className="bg-[#11141D] border border-slate-800 rounded-2xl p-8 relative overflow-hidden">
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-violet-500 rounded-full shadow-[0_0_10px_#7C3AED]" />
                      <h3 className="text-xs font-black uppercase tracking-widest text-white">
                        Logical System Blueprint
                      </h3>
                    </div>
                    <Chip label="2D Graph Mode" />
                  </div>

                  <div className="overflow-x-auto py-10 bg-black/30 rounded-xl border border-white/5">
                    <Mermaid chart={result.mermaidCode} />
                  </div>
                </div>

                {/* STATS & METRICS (Section 2) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#11141D] border border-slate-800 p-6 rounded-2xl">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">
                      Scalability Rating
                    </p>
                    <div className="flex items-end gap-3">
                      <span className="text-5xl font-black text-white">
                        {result.metrics.scalability}%
                      </span>
                      <TrendingUp className="text-emerald-500 mb-2 w-5 h-5" />
                    </div>
                    <div className="mt-4 h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500"
                        style={{ width: `${result.metrics.scalability}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-[#11141D] border border-slate-800 p-6 rounded-2xl">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">
                      Architecture Complexity
                    </p>
                    <span className="text-5xl font-black text-white">
                      {result.metrics.complexity}
                    </span>
                    <p className="text-[10px] mt-2 text-slate-400 font-bold uppercase">
                      Structural Weight Index
                    </p>
                  </div>
                </div>

                {/* CORE COMPONENTS LIST (Section 3) */}
                <div className="bg-[#11141D] border border-slate-800 rounded-2xl p-6">
                  <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">
                    Component Topology
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* // eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {result.components.map((comp: any, i: number) => (
                      <div
                        key={i}
                        className="p-4 bg-[#0B0E14] border border-slate-800 rounded-xl hover:border-violet-500/50 transition-all group"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <HardDrive className="w-4 h-4 text-violet-500" />
                          <span className="text-xs font-black text-white uppercase tracking-tighter">
                            {comp.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          {comp.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* STRATEGIC ADVICE (Section 4) */}
                <div className="bg-slate-900 border border-violet-500/20 rounded-2xl p-6 relative">
                  <div className="flex items-center gap-2 mb-4 text-violet-400">
                    <Lightbulb size={18} />
                    <span className="text-xs font-black uppercase tracking-widest">
                      Architectural Recommendations
                    </span>
                  </div>
                  <div className="space-y-4">
                    {result.designAdvice.map((advice: string, i: number) => (
                      <div
                        key={i}
                        className="flex gap-4 p-3 bg-black/20 rounded-lg"
                      >
                        <ChevronRight
                          size={16}
                          className="text-violet-500 shrink-0 mt-0.5"
                        />
                        <p className="text-xs text-slate-400 leading-relaxed italic">
                          &quot;{advice}&quot;
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </section>
      </main>

      <footer className="text-center py-10 opacity-20">
        <p className="text-[9px] font-black uppercase tracking-[0.4em]">
          Node-8007 • Distributed System Architecture Framework
        </p>
      </footer>
    </div>
  );
}

// Simple Chip Component
function Chip({ label }: { label: string }) {
  return (
    <span className="bg-slate-800 text-slate-400 text-[9px] font-black px-3 py-1 rounded-md uppercase tracking-widest border border-slate-700">
      {label}
    </span>
  );
}

 
function TrendingUp(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
