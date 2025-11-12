import { notebooks } from '../../../data/sample-data';

export default function DefterlerimScreenV2() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-soft-background font-display text-dark-green-text">
      <div className="sticky top-0 z-10 flex items-center bg-soft-background/80 p-4 pb-2 backdrop-blur-sm">
        <div className="flex size-12 shrink-0 items-center"></div>
        <h1 className="flex-1 text-center font-heading text-lg font-semibold text-dark-green-text">Defterlerim</h1>
        <div className="flex w-12 items-center justify-end">
          <button className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent p-0 text-dark-green-text">
            <span className="material-symbols-outlined text-3xl">account_circle</span>
          </button>
        </div>
      </div>
      <main className="flex-grow p-4">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {notebooks.map((notebook) => (
            <div key={notebook.id} className={`flex h-[200px] flex-col justify-between rounded-lg ${notebook.color} p-5 shadow-soft transition-transform duration-200 hover:-translate-y-1`}>
              <div className="flex flex-col gap-2">
                <h2 className="font-heading text-xl font-semibold text-dark-green-text">{notebook.title}</h2>
                <p className="font-display text-sm italic text-soft-gray-text">{notebook.quote}</p>
              </div>
              <div className="flex gap-4 font-display text-xs text-soft-gray-text">
                <span>{notebook.entries} entries</span>
                <span>•</span>
                <span>{notebook.feltBy} people felt it</span>
              </div>
            </div>
          ))}
        </div>
      </main>
      <div className="sticky bottom-5 z-10 mr-5 flex justify-end">
        <button className="flex h-14 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-calm-blue pl-5 pr-6 text-dark-green-text shadow-lg transition-transform duration-200 hover:scale-105">
          <span className="material-symbols-outlined">add</span>
          <span className="truncate font-heading text-base font-semibold">Add new page</span>
        </button>
      </div>
    </div>
  );
}
