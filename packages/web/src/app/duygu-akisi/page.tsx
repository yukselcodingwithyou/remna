import { journalEntries, feelings } from '../../../data/sample-data';

export default function DuyguAkisiScreen() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-app-background group/design-root overflow-x-hidden">
      <div className="absolute left-0 top-0 z-50 size-full min-h-screen bg-black/40 hidden">
        <div className="flex h-full min-h-screen w-10/12 max-w-sm flex-col gap-4 bg-app-background p-4">
          <div className="flex items-center gap-2 pb-4">
            <span className="material-symbols-outlined text-app-dark-green">local_fire_department</span>
            <h3 className="text-app-dark-green text-lg font-heading font-semibold">Most felt today</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {feelings.map((feeling, index) => (
              <li key={feeling} className={`flex h-12 items-center gap-4 rounded px-4 ${index === 0 ? 'bg-primary/30' : ''}`}>
                <p className={`font-heading text-base font-semibold truncate ${index === 0 ? 'text-app-dark-green' : 'text-app-gray'}`}>{feeling}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex items-center bg-app-background p-4 pb-2 justify-between sticky top-0 z-10">
        <button className="flex size-10 shrink-0 items-center justify-center rounded-full">
          <span className="material-symbols-outlined text-app-dark-green text-2xl">menu</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined filled text-primary text-3xl">fingerprint</span>
          <h2 className="text-app-dark-green text-2xl font-heading font-semibold leading-tight tracking-tight">Remna</h2>
        </div>
        <button className="flex size-10 shrink-0 items-center justify-center rounded-full">
          <span className="material-symbols-outlined text-app-dark-green text-2xl">account_circle</span>
        </button>
      </div>
      <div className="px-4 py-3 sticky top-[72px] bg-app-background z-10">
        <label className="flex flex-col min-w-40 h-12 w-full">
          <div className="flex w-full flex-1 items-stretch rounded h-full">
            <div className="text-app-gray flex border-none bg-white items-center justify-center pl-4 rounded-l">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded text-app-dark-green focus:outline-0 focus:ring-0 border-none bg-white h-full placeholder:text-app-gray px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Search a feeling…" value="" />
          </div>
        </label>
      </div>
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-2xl font-heading font-semibold text-app-dark-green">Duygu Akışı</h1>
      </div>
      <main className="flex flex-col gap-6 p-4">
        {journalEntries.map((entry) => (
          <div key={entry.id} className="flex flex-col items-stretch justify-start rounded bg-white shadow-soft">
            <div className="flex w-full grow flex-col items-stretch justify-center gap-3 p-4">
              <h3 className="font-heading text-app-dark-green text-lg font-semibold leading-tight">{entry.title}</h3>
              <p className="text-app-gray text-base font-normal leading-relaxed">{entry.content}</p>
            </div>
            <div className="@container border-t border-gray-100">
              <div className="gap-2 p-2 flex flex-wrap justify-around">
                <div className="flex flex-col items-center gap-2 py-2.5 text-center w-24">
                  <div className="rounded-full bg-app-coral/20 p-2.5">
                    <span className="material-symbols-outlined text-app-coral">favorite</span>
                  </div>
                  <p className="text-app-gray text-sm font-medium leading-normal">I felt it</p>
                </div>
                <div className="flex flex-col items-center gap-2 py-2.5 text-center w-24">
                  <div className="rounded-full bg-app-peach/40 p-2.5">
                    <span className="material-symbols-outlined text-app-peach">menu_book</span>
                  </div>
                  <p className="text-app-gray text-sm font-medium leading-normal">Read quietly</p>
                </div>
                <div className="flex flex-col items-center gap-2 py-2.5 text-center w-24">
                  <div className="rounded-full bg-app-sage/40 p-2.5">
                    <span className="material-symbols-outlined text-app-sage">psychology_alt</span>
                  </div>
                  <p className="text-app-gray text-sm font-medium leading-normal">Came from deep</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
