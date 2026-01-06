import React from "react";
import { ListMusic, Sparkles, Radio } from "lucide-react";

/**
 * A highly aesthetic, "personal brand" navigation bar.
 * Features:
 * - Soft gradient background and glassmorphism
 * - "Live" status indicator (Radio icon)
 * - Modern typography with contrast accents
 * - Enhanced button states with soft shadows
 */
const Nav = ({ setLibraryStatus, libraryStatus }) => {
  return (
    <nav className="sticky top-4 z-50 mx-auto mt-4 w-[95%] max-w-7xl rounded-3xl border border-white/20 bg-white/40 px-6 py-3 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-900/40 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10">
      <div className="flex items-center justify-between">
        
        {/* Profile / Logo Section */}
        <div className="flex items-center gap-4 group">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-pink-500 via-indigo-500 to-purple-500 opacity-70 blur group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-xy"></div>
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-zinc-900">
              <Sparkles size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          
          <div className="flex flex-col">
            <h1 className="text-lg font-bold tracking-tight text-zinc-800 dark:text-zinc-100 leading-none">
              Samarth<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">_Plays</span>
            </h1>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Online now</span>
            </div>
          </div>
        </div>

        {/* Navigation & Actions */}
        <div className="flex items-center gap-3">
          {/* Subtle Secondary Action (e.g., Radio/Live) */}
          <button className="hidden sm:flex items-center gap-2 rounded-2xl px-3 py-2 text-zinc-600 hover:bg-white/50 dark:text-zinc-400 dark:hover:bg-zinc-800/50 transition-colors">
            <Radio size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">Stream</span>
          </button>

          {/* Main Library Toggle */}
          <button
            onClick={() => setLibraryStatus(!libraryStatus)}
            className={`
              group relative flex items-center gap-2 overflow-hidden rounded-2xl px-6 py-2.5 font-bold transition-all duration-300
              ${
                libraryStatus 
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900' 
                : 'bg-white text-zinc-900 shadow-sm border border-zinc-200/50 hover:border-indigo-300 dark:bg-zinc-800 dark:text-white dark:border-zinc-700'
              }
            `}
          >
            <ListMusic size={18} className={`transition-transform duration-300 ${libraryStatus ? 'rotate-12' : 'group-hover:-rotate-12'}`} />
            <span className="text-sm">Library</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

// Main App component to demonstrate the new Aesthetic Nav
export default function App() {
  const [libraryStatus, setLibraryStatus] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-[#09090b] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Background blobs for that "aesthetic" look */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-300 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[120px]"></div>
      </div>

      <Nav setLibraryStatus={setLibraryStatus} libraryStatus={libraryStatus} />
      
      <main className="max-w-4xl mx-auto p-12 text-center mt-24">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800">
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Premium Experience</span>
        </div>
        <h2 className="text-5xl font-extrabold mb-6 tracking-tight text-zinc-900 dark:text-white leading-tight">
          Your personal soundscape, <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">reimagined.</span>
        </h2>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto mb-10">
          A seamless blend of aesthetics and performance. Toggle your playlist to begin the journey.
        </p>
        
        <div className={`
          mt-12 p-1 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-transparent rounded-[2rem] transition-all duration-700
          ${libraryStatus ? 'scale-105 opacity-100' : 'scale-95 opacity-50'}
        `}>
          <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-[1.8rem] p-16">
            <p className="text-xl font-medium text-zinc-400">
              The Library is currently <span className={libraryStatus ? 'text-indigo-600 font-bold' : 'text-zinc-400'}>{libraryStatus ? 'Active' : 'Inactive'}</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}