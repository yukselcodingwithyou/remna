import { discoverSentences, discoverHighlights, feelings } from '../../../data/sample-data';

export default function DuyguKesfetScreen() {
  const [activeFeeling, setActiveFeeling] = React.useState(feelings[0]);

  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-md flex-col group/design-root overflow-x-hidden pb-24 bg-background-light dark:bg-background-dark font-display text-body-text">
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="text-heading-text dark:text-background-light flex size-10 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">fingerprint</span>
        </div>
        <h1 className="font-heading text-heading-text dark:text-background-light text-lg font-semibold leading-tight tracking-tight flex-1 text-center pr-10">Duygu Keşfet</h1>
      </header>
      <div className="flex gap-3 px-4 pt-4 pb-2 overflow-x-auto whitespace-nowrap">
        {feelings.map((feeling) => (
          <div key={feeling}
               className={`flex h-10 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full px-5 ${activeFeeling === feeling ? 'bg-primary shadow-soft' : 'border border-peach/50 bg-peach/20'}`}
               onClick={() => setActiveFeeling(feeling)}>
            <p className="text-heading-text text-sm font-medium leading-normal">{feeling}</p>
          </div>
        ))}
      </div>
      <h2 className="font-heading text-heading-text dark:text-background-light text-[22px] font-semibold leading-tight tracking-tight px-4 pb-3 pt-8">En Çok Yazılan Cümleler</h2>
      <div className="px-4">
        <div className="flex flex-col items-stretch justify-start rounded-xl bg-white dark:bg-heading-text/10 shadow-soft p-6 @container">
          <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2">
            <p className="text-heading-text dark:text-background-light text-lg font-medium leading-relaxed tracking-[-0.015em]">{discoverSentences[0].text}</p>
            <div className="flex items-end gap-3 justify-between">
              <p className="text-body-text dark:text-background-light/70 text-base font-normal leading-normal">{discoverSentences[0].source}</p>
            </div>
          </div>
        </div>
      </div>
      <h2 className="font-heading text-heading-text dark:text-background-light text-[22px] font-semibold leading-tight tracking-tight px-4 pb-3 pt-8">Defter Vurguları</h2>
      {discoverHighlights.map((highlight) => (
        <div key={highlight.id} className="px-4 pb-4">
          <div className="flex flex-col items-stretch justify-start rounded-xl bg-white dark:bg-heading-text/10 shadow-soft @container">
            {highlight.image && <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl" style={{backgroundImage: `url("${highlight.image}")`}}></div>}
            <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1 p-5">
              <p className="text-heading-text dark:text-background-light text-base font-medium leading-relaxed">{highlight.text}</p>
              <div className="flex items-end gap-3 justify-between">
                <p className="text-body-text dark:text-background-light/70 text-sm font-normal leading-normal">{highlight.source}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
      <nav className="fixed bottom-0 left-0 right-0 z-10 mx-auto max-w-md border-t border-gray-200/50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex h-20 items-center justify-around px-4">
          <a className="flex flex-col items-center gap-1 text-body-text dark:text-background-light/70" href="#">
            <span className="material-symbols-outlined !fill-0">home</span>
            <span className="text-xs">Ana Sayfa</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-body-text dark:text-background-light/70" href="#">
            <span className="material-symbols-outlined !fill-0">edit_square</span>
            <span className="text-xs">Defter</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-heading-text dark:text-primary" href="#">
            <span className="material-symbols-outlined">explore</span>
            <span className="text-xs font-semibold">Keşfet</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-body-text dark:text-background-light/70" href="#">
            <span className="material-symbols-outlined !fill-0">person</span>
            <span className="text-xs">Profil</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
