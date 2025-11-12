import { notebooks } from '../../../data/sample-data';

export default function DefterlerimScreen() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background text-dark-green font-body">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between bg-background/80 px-4 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <svg className="h-8 w-8 text-dark-green" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A.75.75 0 016 14.25v-1.5a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v1.5a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.44-.133zM17.25 12a.75.75 0 01.75.75v1.5a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-1.5a.75.75 0 01.75-.75h1.5zM12 15a.75.75 0 01.75.75v1.5a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-1.5a.75.75 0 01.75-.75h1.5z" fillRule="evenodd"></path>
            <path d="M6.75 18a.75.75 0 000 1.5h10.5a.75.75 0 000-1.5H6.75z"></path>
          </svg>
          <span className="font-heading text-lg font-semibold">Remna</span>
        </div>
        <h1 className="font-heading absolute left-1/2 -translate-x-1/2 text-xl font-semibold">Defterlerim</h1>
        <button className="rounded-full p-2">
          <span className="material-symbols-outlined text-dark-green">search</span>
        </button>
      </header>
      <main className="flex flex-1 flex-col gap-5 p-4 pb-24">
        {notebooks.slice(0, 3).map((notebook) => (
          <div key={notebook.id} className={`flex h-full flex-col justify-between gap-4 rounded-lg ${notebook.color} p-5 shadow-soft`}>
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-lg text-dark-green">{notebook.title}</h2>
              <p className="text-sm italic leading-normal text-gray">{notebook.quote}</p>
            </div>
            <div className="flex items-center gap-5 border-t border-dark-green/10 pt-3 text-sm text-gray">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">edit_note</span>
                <span>{notebook.entries} entries</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">favorite_border</span>
                <span>{notebook.feltBy} people felt it</span>
              </div>
            </div>
          </div>
        ))}
      </main>
      <div className="fixed bottom-6 right-6">
        <button className="flex h-16 w-16 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary-blue text-dark-green shadow-lg transition-transform hover:scale-105">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
}
