export default function SignUpScreen() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden p-4" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      <div className="w-full max-w-md mx-auto">
        <div className="flex w-full flex-col items-center justify-center gap-6 rounded-xl bg-white dark:bg-background-dark dark:border dark:border-gray-700/50 shadow-soft p-6 md:p-8">
          <div className="text-center">
            <h1 className="font-heading text-text-light dark:text-text-dark tracking-light text-[32px] font-semibold leading-tight pb-2">Remna</h1>
            <p className="text-subtle-text text-base font-normal leading-normal">Anonymous, but sincerely yours.</p>
          </div>
          <div className="flex p-4 @container">
            <div className="flex w-full flex-col gap-4 items-center">
              <div className="flex gap-4 flex-col items-center">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 bg-gray-100 dark:bg-gray-800 flex items-center justify-center cursor-pointer ring-2 ring-transparent hover:ring-primary/50 transition-all">
                  <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-5xl">
                    add_reaction
                  </span>
                </div>
                <p className="text-text-light dark:text-text-dark text-[18px] font-medium leading-tight tracking-[-0.015em] text-center">Choose your symbol</p>
              </div>
            </div>
          </div>
          <div className="flex w-full max-w-sm flex-col items-center gap-4 py-3">
            <label className="flex flex-col w-full">
              <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal pb-2">Nickname</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-DEFAULT text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 focus:border-primary/50 h-14 placeholder:text-subtle-text p-[15px] text-base font-normal leading-normal transition-colors" placeholder="Choose a name" value="" />
            </label>
          </div>
          <div className="w-full max-w-sm">
            <h4 className="text-subtle-text text-sm font-bold leading-normal tracking-[0.015em] py-2 text-center">How are you feeling today?</h4>
            <div className="flex justify-center items-center gap-4 pt-3">
              <button aria-label="Happy Mood" className="flex items-center justify-center h-14 w-14 rounded-full bg-peach/30 text-3xl opacity-60 hover:opacity-100 focus:opacity-100 focus:ring-2 focus:ring-peach ring-offset-2 ring-offset-white dark:ring-offset-background-dark transition-all">
                <span>😊</span>
              </button>
              <button aria-label="Calm Mood" className="flex items-center justify-center h-14 w-14 rounded-full bg-lavender/40 text-3xl opacity-60 hover:opacity-100 focus:opacity-100 focus:ring-2 focus:ring-lavender ring-offset-2 ring-offset-white dark:ring-offset-background-dark transition-all">
                <span>😌</span>
              </button>
              <button aria-label="Sad Mood" className="flex items-center justify-center h-14 w-14 rounded-full bg-primary/20 text-3xl opacity-60 hover:opacity-100 focus:opacity-100 focus:ring-2 focus:ring-primary ring-offset-2 ring-offset-white dark:ring-offset-background-dark transition-all">
                <span>😢</span>
              </button>
              <button aria-label="Thoughtful Mood" className="flex items-center justify-center h-14 w-14 rounded-full bg-mint/40 text-3xl opacity-60 hover:opacity-100 focus:opacity-100 focus:ring-2 focus:ring-mint ring-offset-2 ring-offset-white dark:ring-offset-background-dark transition-all">
                <span>🤔</span>
              </button>
            </div>
          </div>
          <div className="w-full max-w-sm pt-6">
            <button className="flex items-center justify-center font-bold text-center h-14 w-full rounded-DEFAULT bg-primary text-white dark:text-gray-900 text-lg hover:opacity-90 transition-opacity">
              Start writing
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4 py-8">
          <a className="text-subtle-text text-xs font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">Terms of Service</a>
          <span className="text-subtle-text text-xs">·</span>
          <a className="text-subtle-text text-xs font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}
