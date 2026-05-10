import { TrainingShowcase } from "@/components/sections/TrainingShowcase";

export default function TrainingPage() {
  return (
    <div className="pb-20 pt-10">
      <section className="mx-auto w-full max-w-6xl px-5 pb-14 pt-10">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-chem-blue">Training</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-chem-slate sm:text-5xl">
          Program pelatihan dan sertifikasi untuk peningkatan kompetensi profesional
        </h1>
        <p className="mt-5 max-w-2xl text-base text-chem-slate/75">
          Kurikulum mencakup K3 pertambangan, pekerjaan di ketinggian, inspektur kelistrikan,
          keamanan pangan, hingga PROPER Awareness & HAZOPS.
        </p>
      </section>
      <TrainingShowcase />
    </div>
  );
}
