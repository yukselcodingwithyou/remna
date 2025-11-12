export default function AiFeaturesScreenV2() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light">
      <header className="flex items-center bg-background-light p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="flex size-10 shrink-0 items-center justify-center text-heading-text">
          <span className="material-symbols-outlined text-3xl">fingerprint</span>
        </div>
        <h2 className="text-lg font-semibold tracking-wide text-heading-text flex-1 text-center">Our Gentle AI Helpers</h2>
        <div className="flex w-10 items-center justify-end"></div>
      </header>
      <main className="flex flex-col flex-1 px-4 pt-8 pb-16">
        <h1 className="text-heading-text tracking-tight text-[28px] font-semibold leading-tight text-center pb-3">A Helping Hand for Your Journey</h1>
        <p className="text-body-text text-base font-normal leading-relaxed pb-8 pt-1 px-4 text-center max-w-md mx-auto">
          Remna's AI is designed to gently support your journey of self-reflection, not to intrude.
        </p>
        <div className="space-y-6">
          <div className="flex flex-col gap-4 bg-white p-5 rounded-xl shadow-soft">
            <div className="flex items-start gap-4">
              <div className="text-heading-text flex items-center justify-center rounded-lg bg-peach shrink-0 size-12">
                <span className="material-symbols-outlined">shield_with_heart</span>
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <h3 className="text-heading-text text-base font-semibold leading-normal">A Safe Space to Express</h3>
                <p className="text-body-text text-sm font-normal leading-relaxed mt-1">
                  Gently flags potentially harsh language to help you reflect on your words and maintain a positive journaling environment.
                </p>
              </div>
            </div>
            <div className="shrink-0 flex items-center justify-end">
              <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-gray-200 p-0.5 has-[:checked]:justify-end has-[:checked]:bg-primary">
                <div className="h-full w-[27px] rounded-full bg-white shadow-sm transition-transform"></div>
                <input defaultChecked className="invisible absolute" type="checkbox" />
              </label>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <button className="w-full bg-primary text-heading-text font-semibold py-3.5 px-6 rounded-xl shadow-soft focus:outline-none focus:ring-4 focus:ring-primary/40">
            Return to Journal
          </button>
        </div>
      </main>
    </div>
  );
}
