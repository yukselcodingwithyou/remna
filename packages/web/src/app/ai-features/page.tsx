export default function AiFeaturesScreen() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col font-display group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="flex items-center p-4 pb-2 justify-between bg-background-light dark:bg-background-dark">
        <div className="text-text-heading dark:text-white flex size-10 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">arrow_back</span>
        </div>
        <h2 className="text-text-heading dark:text-white text-lg font-heading font-semibold leading-tight tracking-[-0.015em] flex-1 text-center">AI Features</h2>
        <div className="size-10 shrink-0"></div>
      </div>
      <div className="px-4">
        <h1 className="text-text-heading dark:text-white text-[32px] font-bold leading-tight tracking-tight pt-6 pb-3 font-heading">How Remna Assists You</h1>
        <p className="text-text-body dark:text-gray-300 text-base font-normal leading-relaxed pb-3">Our AI is designed to support your journaling journey with gentle, insightful assistance.</p>
      </div>
      <div className="flex flex-col gap-5 p-4">
        <div className="flex flex-col items-start justify-start rounded-lg bg-peach/50 dark:bg-peach/20 p-5 shadow-soft">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center size-10 rounded-full bg-peach dark:bg-peach/30">
              <span className="material-symbols-outlined text-white dark:text-peach">health_and_safety</span>
            </div>
            <p className="text-text-heading dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-heading">Gentle Moderation</p>
          </div>
          <p className="text-text-body dark:text-gray-300 text-base font-normal leading-relaxed mb-4">The AI helps keep this a safe space by softly flagging potentially harsh language, offering suggestions for kinder phrasing.</p>
          <div className="w-full bg-white dark:bg-background-dark/50 rounded-lg p-3 text-sm text-text-body dark:text-gray-300">
            <p>I had a <span className="bg-peach/40 rounded px-1 py-0.5 relative">horrible</span> day today.</p>
            <div className="absolute -mt-10 ml-12 bg-white dark:bg-background-dark shadow-soft rounded-lg p-2 text-xs border border-gray-100 dark:border-gray-700">
              <p>This word may sound harsh, would you like to soften it?</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start justify-start rounded-lg bg-sage/50 dark:bg-sage/20 p-5 shadow-soft">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center size-10 rounded-full bg-sage dark:bg-sage/30">
              <span className="material-symbols-outlined text-white dark:text-sage">psychology</span>
            </div>
            <p className="text-text-heading dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-heading">Understand Your Feelings</p>
          </div>
          <p className="text-text-body dark:text-gray-300 text-base font-normal leading-relaxed mb-4">After you publish, the AI helps you reflect by identifying the core emotions in your entry.</p>
          <div className="w-full bg-white dark:bg-background-dark/50 rounded-lg p-3 text-sm flex items-center justify-center">
            <div className="bg-sage/40 text-text-heading dark:text-white dark:bg-sage/50 text-xs font-medium px-3 py-1.5 rounded-full">Your entry mostly expresses longing.</div>
          </div>
        </div>
        <div className="flex flex-col items-start justify-start rounded-lg bg-blue/50 dark:bg-blue/20 p-5 shadow-soft">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center size-10 rounded-full bg-blue dark:bg-blue/30">
              <span className="material-symbols-outlined text-white dark:text-blue">lightbulb</span>
            </div>
            <p className="text-text-heading dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-heading">Inspired Writing</p>
          </div>
          <p className="text-text-body dark:text-gray-300 text-base font-normal leading-relaxed mb-4">When you feel stuck, the AI can offer thoughtful prompts based on your recent emotional state to help you get started.</p>
          <div className="w-full bg-white dark:bg-background-dark/50 rounded-lg p-3 text-sm text-text-body dark:text-gray-300 flex items-center justify-between">
            <p>Need a topic suggestion?</p>
            <button className="bg-blue/40 dark:bg-blue/50 text-text-heading dark:text-white text-xs font-semibold px-3 py-1.5 rounded-full">Ask AI</button>
          </div>
        </div>
      </div>
      <div className="p-4 mt-auto pt-8 pb-8">
        <button className="w-full rounded-lg bg-blue dark:bg-blue/80 px-6 py-4 text-center text-base font-semibold text-white shadow-soft">Start Journaling</button>
      </div>
    </div>
  );
}
