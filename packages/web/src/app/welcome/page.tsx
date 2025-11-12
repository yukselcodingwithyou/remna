import { welcomeScreenData } from '../../../data/sample-data';

export default function WelcomeScreen() {
  const [nickname, setNickname] = React.useState(welcomeScreenData.nickname);
  const [selectedFeeling, setSelectedFeeling] = React.useState(welcomeScreenData.selectedFeeling);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden p-6" style={{fontFamily: "'Inter', sans-serif"}}>
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern height="120" id="fingerprint" patternTransform="scale(1.5) rotate(30)" patternUnits="userSpaceOnUse" width="120">
              <path d="M 50 50 m -45 0 a 45 45 0 1 0 90 0 a 45 45 0 1 0 -90 0 M 50 50 m -35 0 a 35 35 0 1 0 70 0 a 35 35 0 1 0 -70 0 M 50 50 m -25 0 a 25 25 0 1 0 50 0 a 25 25 0 1 0 -50 0 M 50 50 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0" fill="none" stroke="#aec6cf" stroke-linecap="round" stroke-width="3"></path>
            </pattern>
          </defs>
          <rect fill="url(#fingerprint)" height="100%" width="100%"></rect>
        </svg>
      </div>
      <div className="flex w-full max-w-sm flex-col items-center gap-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 pb-3">
            <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.5C17.2467 2.5 21.5 6.75329 21.5 12C21.5 17.2467 17.2467 21.5 12 21.5C6.75329 21.5 2.5 17.2467 2.5 12C2.5 8.93922 4.01797 6.23893 6.1381 4.5" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path>
              <path d="M12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 10.3298 7.80901 8.85532 9.1381 7.9" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path>
              <path d="M12 9.5C13.3807 9.5 14.5 10.6193 14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 11.2355 9.8711 10.551 10.4682 10.1" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path>
            </svg>
            <h1 className="text-text-light dark:text-text-dark tracking-tight text-3xl poppins-semibold leading-tight">Remna</h1>
          </div>
          <p className="text-[#687982] dark:text-gray-400 text-sm font-normal leading-normal text-center">Anonymous, but sincerely yours.</p>
        </div>
        <div className="flex w-full flex-col items-start gap-4">
          <label className="flex flex-col w-full">
            <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal pb-2 poppins-semibold">Nickname</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-input-border-light dark:border-input-border-dark bg-input-bg-light dark:bg-input-bg-dark h-14 placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark p-[15px] text-base font-normal leading-normal shadow-soft"
              placeholder="What should we call you?"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </label>
        </div>
        <div className="flex w-full flex-col items-start gap-4">
          <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal poppins-semibold">How are you feeling right now?</p>
          <div className="grid grid-cols-5 gap-3 w-full">
            {welcomeScreenData.feelingOptions.map((feeling) => (
              <div
                key={feeling}
                className={`flex h-14 w-full cursor-pointer items-center justify-center rounded-lg transition-all ${selectedFeeling === feeling ? 'bg-accent/20 ring-2 ring-accent' : 'bg-input-bg-light dark:bg-input-bg-dark hover:bg-gray-100 dark:hover:bg-gray-700 shadow-soft'}`}
                onClick={() => setSelectedFeeling(feeling)}
              >
                <span className="text-3xl">{feeling}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full flex-col items-center gap-4 pt-6">
          <button className="flex h-14 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-3 text-base font-medium leading-7 text-text-light shadow-soft transition-colors hover:bg-opacity-90">Start writing</button>
          <a className="text-[#687982] dark:text-gray-400 text-sm font-normal leading-normal transition-colors hover:text-text-light dark:hover:text-text-dark" href="#">Already have an account? Sign in</a>
        </div>
      </div>
    </div>
  );
}
