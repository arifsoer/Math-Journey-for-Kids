import type { FC, PropsWithChildren } from "react";

const PriVateLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      {/* Desktop & Landscape Tablet View (1024px and up) */}
      <div className="hidden lg:block">
        <main className="mx-auto w-full max-w-340 px-6 py-6 xl:px-8 min-[1920px]:max-w-full min-[1920px]:px-10">
          {children}
        </main>
      </div>

      {/* Narrow / Mobile / Portrait Fallback (below 1024px) */}
      <div className="flex min-h-dvh items-center justify-center p-6 lg:hidden">
        <div className="max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-lg font-semibold">
            Desktop & Landscape Tablet Only
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            This workspace requires a wider screen. Please open it on a desktop
            monitor or rotate your tablet to landscape mode.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PriVateLayout;
