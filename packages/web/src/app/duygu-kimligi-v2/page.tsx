import { emotionMap } from '../../../data/sample-data';

export default function DuyguKimligiScreenV2() {
  let cumulativePercentage = 0;

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-text-secondary dark:text-gray-300">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="flex size-10 shrink-0 items-center justify-center text-text-primary dark:text-white">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h1 className="text-text-primary dark:text-white text-lg font-heading font-semibold leading-tight tracking-[-0.015em] flex-1 text-center">Duygu Kimliği</h1>
        <div className="w-10"></div>
      </div>
      <div className="p-4 pt-6 @container">
        <div className="flex w-full flex-col gap-4 items-center bg-white dark:bg-background-dark/50 p-6 rounded-xl shadow-soft">
          <div className="flex gap-4 flex-col items-center">
            <div className="relative">
              <div className="flex items-center justify-center bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 bg-pastel-sage">
                <span className="material-symbols-outlined text-text-primary text-6xl">psychology</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-text-primary dark:text-white text-[22px] font-heading font-semibold leading-tight tracking-[-0.015em] text-center">Melancholic Wind</p>
              <p className="text-text-secondary dark:text-gray-400 text-base font-normal leading-normal text-center mt-1">I only feel better when I write.</p>
            </div>
          </div>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-transparent text-text-primary dark:text-white text-sm font-semibold leading-normal tracking-[0.015em] w-auto border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
            <span className="material-symbols-outlined mr-2 text-lg">edit</span>
            <span className="truncate">Edit Profile</span>
          </button>
        </div>
      </div>
      <h2 className="text-text-primary dark:text-white text-lg font-heading font-semibold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Emotional Map</h2>
      <div className="px-4">
        <div className="flex flex-col gap-6 p-6 bg-white dark:bg-background-dark/50 rounded-xl shadow-soft">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                {emotionMap.distribution.map((emotion, index) => {
                  const offset = -cumulativePercentage;
                  cumulativePercentage += emotion.percentage;
                  return (
                    <path
                      key={index}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke={`var(--color-${emotion.color.replace('bg-', '')})`}
                      strokeDasharray={`${emotion.percentage}, 100`}
                      strokeDashoffset={offset}
                      strokeWidth="4"
                    ></path>
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="text-text-secondary dark:text-gray-400 text-sm">Last 30 Days</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 w-full">
              {emotionMap.distribution.map((emotion, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${emotion.color}`}></div>
                    <span className="text-text-secondary dark:text-gray-300">{emotion.name}</span>
                  </div>
                  <span className="font-semibold text-text-primary dark:text-white">{emotion.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <h2 className="text-text-primary dark:text-white text-lg font-heading font-semibold leading-tight tracking-[-0.015em] px-4 pb-2 pt-8">Most Written Notebook</h2>
      <div className="px-4 pb-8">
        <div className="flex items-center gap-4 p-4 bg-white dark:bg-background-dark/50 rounded-xl shadow-soft">
          <div className="flex items-center justify-center w-14 h-14 bg-primary/20 rounded-lg shrink-0">
            <span className="material-symbols-outlined text-primary text-3xl">auto_stories</span>
          </div>
          <div className="flex-grow">
            <p className="font-semibold text-text-primary dark:text-white">Daily Reflections</p>
            <p className="text-sm text-text-secondary dark:text-gray-400">Your most active journal</p>
          </div>
          <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary text-text-primary font-semibold text-sm hover:opacity-90 transition-opacity">
            <span className="truncate">View</span>
          </button>
        </div>
      </div>
    </div>
  );
}
