import { emotionMap } from '../../../data/sample-data';

export default function DuyguKimligiScreen() {
  let- cumulativePercentage = 0;
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light group/design-root overflow-x-hidden text-gray">
      <div className="flex items-center bg-background-light p-4 pb-2 justify-between">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <span className="material-symbols-outlined text-dark-green">arrow_back</span>
        </div>
        <h1 className="text-dark-green text-lg leading-tight tracking-[-0.015em] flex-1 text-center font-poppins-semibold">Duygu Kimliği</h1>
        <div className="flex w-12 items-center justify-end">
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-transparent text-dark-green text-base leading-normal min-w-0 p-0">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>
      <div className="flex p-4 mt-4">
        <div className="flex w-full flex-col gap-4 items-center">
          <div className="flex gap-4 flex-col items-center">
            <div className="bg-primary flex items-center justify-center aspect-square rounded-full h-32 w-32 shadow-soft relative">
              <span className="material-symbols-outlined text-white !text-[64px]">fingerprint</span>
              <div className="absolute bottom-0 right-0 bg-white rounded-full p-1.5 shadow-md border-2 border-background-light">
                <span className="material-symbols-outlined text-dark-green !text-xl">edit</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <p className="text-dark-green text-[22px] leading-tight tracking-[-0.015em] font-poppins-semibold">Melancholic Wind</p>
              <p className="text-gray text-base font-normal leading-normal mt-1">I only feel better when I write</p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 space-y-6">
        <div className="bg-white rounded-xl shadow-soft p-5">
          <h2 className="text-dark-green text-lg leading-tight tracking-[-0.015em] font-poppins-semibold mb-4">Duygu Haritan</h2>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-40 h-40 flex-shrink-0">
              <svg className="w-full h-full" style={{ transform: 'rotate(-90deg)' }} viewBox="0 0 36 36">
                {emotionMap.distribution.map((emotion, index) => {
                  const offset = -cumulativePercentage;
                  cumulativePercentage += emotion.percentage;
                  return (
                    <circle
                      key={index}
                      cx="18"
                      cy="18"
                      fill="none"
                      r="15.9154943092"
                      stroke={`var(--color-${emotion.color.replace('bg-', '')})`}
                      strokeDasharray={`${emotion.percentage}, ${100 - emotion.percentage}`}
                      strokeDashoffset={offset}
                      strokeWidth="3.8"
                    ></circle>
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transform: 'rotate(90deg)' }}>
                <span className="text-sm text-gray">Baskın Duygu</span>
                <span className="font-poppins-semibold text-dark-green text-lg">{emotionMap.dominant}</span>
              </div>
            </div>
            <div className="flex-grow w-full">
              <ul className="space-y-3">
                {emotionMap.distribution.map((emotion, index) => (
                  <li key={index} className="flex items-center justify-between text-base">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${emotion.color}`}></div>
                      <span className="text-gray">{emotion.name}</span>
                    </div>
                    <span className="font-medium text-dark-green">{emotion.percentage}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-soft p-5">
          <h2 className="text-dark-green text-lg leading-tight tracking-[-0.015em] font-poppins-semibold mb-3">En Çok Yazdığın Defter</h2>
          <div className="bg-background-light p-4 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">auto_stories</span>
              <p className="text-gray text-base">Sabah Düşüncelerim</p>
            </div>
            <span className="material-symbols-outlined text-gray">chevron_right</span>
          </div>
        </div>
      </div>
      <div className="h-5 bg-background-light"></div>
    </div>
  );
}
