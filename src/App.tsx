import type { FC } from "react";
import { useState, useEffect } from "react";

interface Product {
  id: number;
  title: string;
  price?: number;
  thumbnail?: string;
  category?: string;
  rating?: number;
}

const App: FC = () => {
  const [data, setData] = useState<Product[]>([]);
  const [id, setId] = useState<number>(1);
  const [pro, setPro] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((item) => setData(item.products));
  }, []);

  useEffect(() => {
    setIsLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((item) => {
        setPro(item);
        setIsLoading(false);
      });
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Header Section */}
        <header className="flex justify-between items-center px-1">
          <div className="flex items-center space-x-3">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-violet-500"></span>
            </div>
            <h1 className="text-sm font-bold tracking-widest text-slate-300 uppercase">
              Product Store
            </h1>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 shadow-inner">
            {data.length} Items Loaded
          </span>
        </header>

        {/* Featured Card (Selected Product) */}
        <div className="group relative bg-slate-900/60 border border-slate-800/80 hover:border-violet-500/40 rounded-3xl p-5 shadow-2xl backdrop-blur-xl transition-all duration-300 space-y-5">
          {/* Top Info Tag */}
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-violet-300 bg-violet-500/10 border border-violet-500/30 px-3 py-1 rounded-full">
              {pro?.category || "Featured"}
            </span>
            <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-800/80 border border-slate-700/50 px-2.5 py-1 rounded-lg">
              ID #{id}
            </span>
          </div>

          {/* Product Image & Main Content */}
          <div className="flex gap-4 items-center min-h-[96px]">
            {isLoading ? (
              <div className="w-full flex items-center justify-center py-8">
                <div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <>
                {pro?.thumbnail && (
                  <img
                    src={pro.thumbnail}
                    alt={pro.title}
                    className="w-24 h-24 object-cover rounded-2xl bg-slate-800 border border-slate-700/60 shadow-md group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                <div className="flex-1 min-w-0 space-y-1">
                  <h2 className="text-lg font-bold text-white truncate leading-tight">
                    {pro?.title || "No Product"}
                  </h2>
                  {pro?.price && (
                    <p className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                      ${pro.price.toFixed(2)}
                    </p>
                  )}
                  {pro?.rating && (
                    <div className="flex items-center space-x-1 text-xs text-amber-400">
                      <span>★</span>
                      <span className="font-semibold">{pro.rating}</span>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={() => setId((prev) => prev + 1)}
            className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-semibold rounded-2xl shadow-lg shadow-violet-600/25 active:scale-[0.98] transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span>Next Product</span>
            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Product List Section */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
            Browse All Items
          </h3>

          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1 custom-scrollbar">
            {data.map((i) => {
              const isSelected = i.id === id;
              return (
                <div
                  key={i.id}
                  onClick={() => setId(i.id)}
                  className={`group p-3 rounded-2xl text-sm flex justify-between items-center cursor-pointer transition-all duration-200 border ${
                    isSelected
                      ? "bg-gradient-to-r from-violet-950/60 to-slate-900 border-violet-500/60 text-white shadow-lg shadow-violet-500/10"
                      : "bg-slate-900/40 border-slate-800/60 text-slate-400 hover:bg-slate-800/60 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <span
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isSelected
                          ? "bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)] scale-125"
                          : "bg-slate-700 group-hover:bg-slate-500"
                      }`}
                    />
                    <span className="truncate font-medium">{i.title}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {i.price && (
                      <span className="text-xs font-semibold text-slate-400">
                        ${i.price}
                      </span>
                    )}
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                        isSelected
                          ? "bg-violet-500/20 border-violet-500/30 text-violet-300"
                          : "bg-slate-800/60 border-slate-700/50 text-slate-500"
                      }`}
                    >
                      #{i.id}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
