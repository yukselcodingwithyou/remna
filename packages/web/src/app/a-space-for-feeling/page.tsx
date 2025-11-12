export default function ASpaceForFeelingScreen() {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-brand-background font-display text-base">
      <div className="flex flex-col items-center justify-center text-center">
        <div className="mb-6">
          <svg className="fingerprint-logo h-28 w-28 text-brand-accent" data-alt="A stylized fingerprint logo representing identity and personal reflection." fill="none" height="128" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1" viewBox="0 0 24 24" width="128">
            <path d="M12 12a1 1 0 0 1-1 1H9a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1Z"></path>
            <path d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10"></path>
            <path d="M2 12a10 10 0 0 0 6 9.35V15a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v4.22a9.967 9.967 0 0 0 1.65-1.57"></path>
            <path d="M12 12a4 4 0 0 1 4 4v7.16a6 6 0 0 0-8 0V16a4 4 0 0 1 4-4Z"></path>
            <path d="M12 12a7 7 0 0 1 7 7v3.58a3 3 0 0 0-1.01-1.92"></path>
          </svg>
        </div>
        <h1 className="font-heading text-4xl font-semibold text-gray-700">Remna</h1>
        <p className="mt-4 text-base font-normal leading-normal text-gray-500">A space for feeling.</p>
      </div>
    </div>
  );
}

// Add the keyframes to your global CSS or a style tag in this component
// For Next.js, it's best to add this to your globals.css file
/*
@keyframes gentle-pulse {
    0%, 100% {
        transform: scale(1);
        opacity: 0.8;
    }
    50% {
        transform: scale(1.03);
        opacity: 1;
    }
}
.fingerprint-logo {
    animation: gentle-pulse 4s ease-in-out infinite;
}
*/
