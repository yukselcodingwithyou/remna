import { feelings, discoverSentences, discoverHighlights } from '../../../data/sample-data';

export default function DuyguKesfetScreenV2() {
  const [activeFeeling, setActiveFeeling] = React.useState(feelings[0]);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-text-primary dark:text-background-light">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="text-text-primary dark:text-background-light flex size-12 shrink-0 items-center justify-start">
          <span className="material-symbols-outlined">fingerprint</span>
        </div>
        <h2 className="text-text-primary dark:text-background-light text-lg font-heading font-semibold leading-tight tracking-[-0.015em] flex-1 text-center">Remna</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 bg-transparent text-text-primary dark:text-background-light gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
            <span className="material-symbols-outlined">home</span>
          </button>
        </div>
      </div>
      <h1 className="text-text-primary dark:text-background-light tracking-tight text-[32px] font-heading font-semibold leading-tight px-4 text-left pb-3 pt-6">Duygu Keşfet</h1>
      <div className="flex gap-3 px-4 py-3 overflow-x-auto whitespace-nowrap">
        {feelings.map((feeling) => (
          <div key={feeling}
               className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 cursor-pointer ${activeFeeling === feeling ? 'bg-primary shadow-soft' : 'bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700'}`}
               onClick={() => setActiveFeeling(feeling)}>
            <p className={`text-sm font-medium leading-normal ${activeFeeling === feeling ? 'text-text-primary' : 'text-text-secondary dark:text-gray-300'}`}>{feeling}</p>
          </div>
        ))}
      </div>
      <h2 className="text-text-primary dark:text-background-light text-[22px] font-heading font-semibold leading-tight tracking-[-0.015em] px-4 pb-3 pt-8">Most Written Sentences</h2>
      {discoverSentences.slice(1).map((sentence) => (
        <div key={sentence.id} className="px-4 pb-2 @container">
          <div className="flex flex-col items-stretch justify-start rounded-xl bg-white dark:bg-background-dark shadow-soft p-4">
            <p className="text-text-primary dark:text-background-light text-lg leading-relaxed">"{sentence.text}"</p>
            <div className="flex items-end gap-3 justify-between pt-2">
              <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal">{sentence.source}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="px-4 pt-2 pb-4">
        <button className="w-full flex items-center justify-center rounded-full h-11 bg-primary/20 text-primary-dark font-medium text-sm">
          Show More
        </button>
      </div>
      <h2 className="text-text-primary dark:text-background-light text-[22px] font-heading font-semibold leading-tight tracking-[-0.015em] px-4 pb-3 pt-6">Notebook Highlights</h2>
      {discoverHighlights.slice(0, 1).map((highlight) => (
        <div key={highlight.id} className="p-4 @container">
          <div className="flex flex-col items-stretch justify-start rounded-xl bg-white dark:bg-background-dark shadow-soft overflow-hidden">
            <div className="w-full bg-center bg-no-repeat aspect-[2/1] bg-cover" style={{backgroundImage: `url('${highlight.image}')`}}></div>
            <div className="flex w-full grow flex-col items-stretch justify-center gap-1 p-4">
              <p className="text-text-primary dark:text-background-light text-lg leading-relaxed">"{highlight.text}"</p>
              <div className="flex items-end gap-3 justify-between pt-2">
                <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal">{highlight.source}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
