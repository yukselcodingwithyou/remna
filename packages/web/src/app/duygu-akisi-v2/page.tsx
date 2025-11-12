import { journalEntries, feelings } from '../../../data/sample-data';

export default function DuyguAkisiScreenV2() {
  const [activeFeeling, setActiveFeeling] = React.useState(feelings[0]);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark text-text-primary font-display">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <div className="flex items-center p-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-text-primary text-3xl">fingerprint</span>
            <h1 className="text-text-primary text-xl font-heading font-semibold">Remna</h1>
          </div>
          <div className="flex-1 px-4 hidden sm:block">
            <label className="flex flex-col min-w-40 h-11 w-full max-w-md mx-auto">
              <div className="flex w-full flex-1 items-stretch rounded-full h-full">
                <div className="text-text-secondary flex border-none bg-white dark:bg-background-dark items-center justify-center pl-4 rounded-l-full border-r-0">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-text-primary focus:outline-0 focus:ring-0 border-none bg-white dark:bg-background-dark focus:border-none h-full placeholder:text-text-secondary px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Search a feeling…" value="" />
              </div>
            </label>
          </div>
          <div className="ml-auto">
            <img className="size-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiUI7ei9BnpfEpX3aqGsmi8AUvS_3_KV6w2UA-44KNBn7Nh16h1bda0VjNt_XDuj9Y8--m0CSnLLYVQIlFAc74fLz5h8O20KBSeDCj9feDMgDwynTvesREGpW8H35qnle9gqWp6LOcn2VxwWxvDMKoVpw5Pq_C330_oM8nokewhW4YFcuaVUsdnd_08teD0spZSOkJ-CU4l_-gvd1o8HV537jePbr_ilvJfj7Vx95OiweRbeD8aYiIEpQB5qsd5De72Th4vbVlFqM" alt="User profile avatar" />
          </div>
        </div>
      </header>
      <main className="flex-1 px-4 py-2 space-y-6">
        <section>
          <h3 className="text-text-primary text-lg font-heading font-semibold leading-tight tracking-[-0.015em] pb-3">Most felt today</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4" style={{ scrollbarWidth: 'none', '-ms-overflow-style': 'none' }}>
            {feelings.map((feeling) => (
              <div key={feeling}
                   className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 cursor-pointer ${activeFeeling === feeling ? 'bg-primary/70' : 'bg-white dark:bg-background-dark/50'}`}
                   onClick={() => setActiveFeeling(feeling)}>
                <p className={`text-sm font-medium leading-normal ${activeFeeling === feeling ? 'text-white' : 'text-text-secondary'}`}>{feeling.toLowerCase()}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="space-y-6 pb-24">
          {journalEntries.map((entry) => (
            <article key={entry.id} className="flex flex-col items-stretch justify-start rounded-xl bg-peach/30 dark:bg-peach/10 shadow-soft p-5 space-y-4">
              <h2 className="text-text-primary text-xl font-heading font-semibold leading-tight tracking-[-0.015em]">{entry.title}</h2>
              <p className="text-text-secondary text-base font-normal leading-relaxed">
                {entry.content}
              </p>
              <div className="flex items-center gap-2 pt-2">
                <button className="flex items-center gap-2 rounded-full bg-white dark:bg-background-dark/50 px-4 py-2 text-sm text-text-secondary font-medium hover:bg-gray-100">
                  <span className="material-symbols-outlined text-base">favorite_border</span>
                  I felt it
                </button>
                <button className="flex items-center gap-2 rounded-full bg-white dark:bg-background-dark/50 px-4 py-2 text-sm text-text-secondary font-medium hover:bg-gray-100">
                  <span className="material-symbols-outlined text-base">import_contacts</span>
                  Read quietly
                </button>
                <button className="flex items-center gap-2 rounded-full bg-white dark:bg-background-dark/50 px-4 py-2 text-sm text-text-secondary font-medium hover:bg-gray-100">
                  <span className="material-symbols-outlined text-base">psychology</span>
                  Came from deep
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
      <div className="fixed bottom-6 right-6">
        <button className="flex items-center justify-center size-16 bg-primary rounded-full shadow-lg text-white hover:bg-primary/90">
          <span className="material-symbols-outlined text-3xl">edit</span>
        </button>
      </div>
    </div>
  );
}
