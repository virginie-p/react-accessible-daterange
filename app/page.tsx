import { RangePickerPrimitive } from "./components/RangePickerPrimitive";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-20%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.4),_transparent_55%)] blur-3xl" />
        <div className="absolute right-[-10%] top-1/3 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle_at_top,_rgba(147,51,234,0.35),_transparent_55%)] blur-3xl" />
      </div>

      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-20 md:flex-row md:items-center lg:gap-24 lg:px-12">
        <div className="max-w-xl space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">React Accessible Range Picker</p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Build a range picker that feels luxurious on touch and unbeatable with a keyboard.
          </h1>
          <p className="text-lg text-slate-300">
            Start with the headless primitive, wire up your visual language, and iterate on the date logic later. The layout below focuses on structure, focus order, and ARIA hooks so you can ship fast without compromising accessibility.
          </p>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <span className="rounded-full border border-white/20 px-4 py-2 text-slate-200">Focus traps ready</span>
            <span className="rounded-full border border-white/20 px-4 py-2 text-slate-200">No animation jank</span>
            <span className="rounded-full border border-white/20 px-4 py-2 text-slate-200">ARIA live scaffolding</span>
          </div>
        </div>

        <div className="w-full max-w-lg md:w-auto">
          <RangePickerPrimitive />
        </div>
      </main>
    </div>
  );
}
