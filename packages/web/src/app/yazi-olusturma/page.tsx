export default function YaziOlusturmaScreen() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark text-text-primary dark:text-background-light">
      <div className="flex w-full max-w-2xl mx-auto flex-col">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button className="text-text-primary dark:text-background-light flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-text-primary dark:text-background-light text-lg font-heading font-semibold leading-tight tracking-tight flex-1 text-center">Yazı Oluşturma</h1>
          <div className="size-12 shrink-0"></div>
        </div>
        <main className="flex flex-col gap-6 p-4 pt-4">
          <div className="flex flex-col">
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-DEFAULT text-text-primary dark:text-background-light focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-white dark:bg-background-dark dark:border dark:border-white/10 shadow-soft h-14 placeholder:text-text-secondary p-4 text-base font-normal leading-normal" placeholder="What’s on your mind today?" value="" />
          </div>
          <div className="flex flex-col">
            <textarea className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-DEFAULT text-text-primary dark:text-background-light focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-white dark:bg-background-dark dark:border dark:border-white/10 shadow-soft min-h-60 placeholder:text-text-secondary p-4 text-base font-normal leading-normal" placeholder="Let your thoughts flow freely..."></textarea>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-text-primary dark:text-background-light text-base font-heading font-semibold leading-normal px-1">Notebook</p>
            <div className="relative">
              <select className="form-select appearance-none w-full min-w-0 flex-1 rounded-DEFAULT text-text-primary dark:text-background-light focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-white dark:bg-background-dark dark:border dark:border-white/10 shadow-soft h-14 p-4 text-base font-normal leading-normal">
                <option value="dreams">Dream Diary</option>
                <option value="hearts">Broken Hearts</option>
                <option value="loneliness">Loneliness Notes</option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary">expand_more</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-text-primary dark:text-background-light text-base font-heading font-semibold leading-normal px-1">Visibility</h3>
            <div className="grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-DEFAULT bg-primary text-white shadow-soft transition-all">
                <span className="material-symbols-outlined">lock</span>
                <span className="text-sm font-medium">Only Me</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-DEFAULT bg-white dark:bg-background-dark dark:border dark:border-white/10 text-text-secondary dark:text-background-light shadow-soft hover:bg-black/5 dark:hover:bg-white/10 transition-all">
                <span className="material-symbols-outlined">visibility_off</span>
                <span className="text-sm font-medium">Anonymous</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-DEFAULT bg-white dark:bg-background-dark dark:border dark:border-white/10 text-text-secondary dark:text-background-light shadow-soft hover:bg-black/5 dark:hover:bg-white/10 transition-all">
                <span className="material-symbols-outlined">group</span>
                <span className="text-sm font-medium">Followers</span>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-text-primary dark:text-background-light text-base font-heading font-semibold leading-normal px-1">How are you feeling?</h3>
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-accent-peach/30 dark:bg-accent-peach/20 text-text-primary dark:text-background-light hover:bg-accent-peach/50 dark:hover:bg-accent-peach/40">Longing</button>
              <button className="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-accent-sage/30 dark:bg-accent-sage/20 text-text-primary dark:text-background-light hover:bg-accent-sage/50 dark:hover:bg-accent-sage/40">Hope</button>
            </div>
          </div>
          <div className="pt-6 pb-4">
            <button className="group flex w-full items-center justify-center gap-2.5 rounded-DEFAULT bg-primary h-14 px-6 text-base font-semibold text-white shadow-soft transition-transform active:scale-95">
              <span>Publish</span>
              <span className="material-symbols-outlined transition-all group-hover:scale-110 group-hover:text-yellow-300">light_mode</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
