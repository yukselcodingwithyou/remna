export default function CreateEntryScreen() {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display" style={{'--select-button-svg': `url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724px%27 height=%2724px%27 fill=%27rgb(46,58,47)%27 viewBox=%270 0 256 256%27%3e%3cpath d=%27M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z%27%3e%3c/path%3e%3c/svg%3e')`}}>
      <div className="sticky top-0 z-10 flex items-center justify-between bg-background-light dark:bg-background-dark p-4 shadow-soft">
        <button className="flex size-10 shrink-0 items-center justify-center text-text-heading dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="font-heading text-lg font-semibold text-text-heading dark:text-white flex-1 text-center">Create Entry</h1>
        <div className="flex size-10 shrink-0 items-center justify-center text-text-heading dark:text-white">
          <span className="material-symbols-outlined">fingerprint</span>
        </div>
      </div>
      <main className="flex flex-1 flex-col space-y-8 px-4 py-6">
        <div className="flex flex-col gap-6">
          <label className="flex w-full flex-col">
            <input className="form-input font-display-inter h-14 w-full resize-none overflow-hidden rounded-lg border-none bg-white p-4 text-base font-normal leading-normal text-text-body placeholder:text-text-body/60 focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:bg-gray-800 dark:text-gray-300 dark:placeholder:text-gray-400 shadow-soft" placeholder="What’s on your mind today?" value="" />
          </label>
          <label className="flex w-full flex-col">
            <textarea className="form-input font-display-inter min-h-48 w-full resize-none overflow-hidden rounded-lg border-none bg-white p-4 text-base font-normal leading-normal text-text-body placeholder:text-text-body/60 focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:bg-gray-800 dark:text-gray-300 dark:placeholder:text-gray-400 shadow-soft" placeholder="Write your thoughts and feelings here..."></textarea>
          </label>
        </div>
        <div className="flex flex-col gap-2">
          <label className="flex w-full flex-col">
            <select className="form-select font-display-inter h-14 w-full appearance-none rounded-lg border-none bg-white bg-[image:--select-button-svg] bg-[center_right_1rem] bg-no-repeat p-4 text-base font-normal leading-normal text-text-heading focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:bg-gray-800 dark:text-gray-200 shadow-soft">
              <option className="text-text-body">Dream Diary</option>
              <option className="text-text-body">Broken Hearts</option>
              <option className="text-text-body">Loneliness Notes</option>
            </select>
          </label>
        </div>
        <div className="space-y-3">
          <h2 className="font-heading px-1 text-base font-semibold leading-tight text-text-heading dark:text-white">Visibility</h2>
          <div className="grid grid-cols-3 gap-3">
            <button className="flex items-center justify-center gap-2 rounded-lg bg-primary p-3 text-sm font-medium text-text-heading shadow-soft transition-colors">
              <span className="material-symbols-outlined text-base">lock</span>
              <span>Only Me</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-white p-3 text-sm font-medium text-text-body shadow-soft transition-colors hover:bg-primary/30 dark:bg-gray-800 dark:text-gray-300">
              <span className="material-symbols-outlined text-base">visibility_off</span>
              <span>Anonymous</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-white p-3 text-sm font-medium text-text-body shadow-soft transition-colors hover:bg-primary/30 dark:bg-gray-800 dark:text-gray-300">
              <span className="material-symbols-outlined text-base">groups</span>
              <span>Followers</span>
            </button>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="font-heading px-1 text-base font-semibold leading-tight text-text-heading dark:text-white">How are you feeling? (Optional)</h2>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
            <button className="whitespace-nowrap rounded-full border border-coral/50 bg-white px-4 py-2 text-sm font-medium text-text-body shadow-soft transition-colors hover:bg-coral/50 dark:bg-gray-800 dark:text-gray-300">Longing</button>
            <button className="whitespace-nowrap rounded-full border border-peach bg-peach px-4 py-2 text-sm font-medium text-text-heading shadow-soft transition-colors">Hope</button>
            <button className="whitespace-nowrap rounded-full border border-primary/50 bg-white px-4 py-2 text-sm font-medium text-text-body shadow-soft transition-colors hover:bg-primary/50 dark:bg-gray-800 dark:text-gray-300">Silence</button>
            <button className="whitespace-nowrap rounded-full border border-sage-green/50 bg-white px-4 py-2 text-sm font-medium text-text-body shadow-soft transition-colors hover:bg-sage-green/50 dark:bg-gray-800 dark:text-gray-300">Gratitude</button>
            <button className="whitespace-nowrap rounded-full border border-coral/50 bg-white px-4 py-2 text-sm font-medium text-text-body shadow-soft transition-colors hover:bg-coral/50 dark:bg-gray-800 dark:text-gray-300">Joy</button>
          </div>
        </div>
      </main>
      <footer className="sticky bottom-0 bg-background-light p-4 pt-2 dark:bg-background-dark">
        <button className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-primary font-heading text-base font-semibold text-text-heading shadow-soft transition-transform active:scale-95">
          <span className="material-symbols-outlined">local_fire_department</span>
          <span>Publish</span>
        </button>
      </footer>
    </div>
  );
}
