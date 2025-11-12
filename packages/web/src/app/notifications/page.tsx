import { notifications } from '../../../data/sample-data';

export default function NotificationsScreen() {
  const colorMap = {
    coral: 'bg-coral/20 text-[#D95B5B]',
    primary: 'bg-primary/20 text-[#3C89B0]',
    sage: 'bg-sage/40 text-[#4A8C4D]',
    peach: 'bg-peach/40 text-[#E58C62]',
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light group/design-root font-display overflow-x-hidden" style={{ maxWidth: '420px', margin: '0 auto' }}>
      <div className="sticky top-0 z-10 flex items-center justify-between bg-background-light px-4 pt-4 pb-2">
        <div className="flex size-12 shrink-0 items-center justify-start text-text-heading">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h1 className="font-heading text-text-heading text-lg font-semibold leading-tight tracking-[-0.015em] flex-1 text-center -ml-12">Echoes</h1>
        <div className="flex size-12 shrink-0 items-center justify-end">
          <button className="text-sm font-medium text-text-body/80 hover:text-text-body transition-colors">Clear all</button>
        </div>
      </div>
      <div className="flex flex-col gap-3 px-4 py-4">
        {notifications.map((notification) => (
          <div key={notification.id} className="flex items-start gap-4 bg-white p-4 rounded-lg shadow-soft min-h-[72px]">
            <div className="flex items-start gap-4 w-full">
              <div className={`flex size-12 shrink-0 items-center justify-center rounded-full ${colorMap[notification.color]} pt-0.5`}>
                <span className="material-symbols-outlined text-2xl">{notification.icon}</span>
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-text-heading text-base font-medium leading-normal">{notification.title}</p>
                {notification.subtitle && <p className="text-text-body text-sm font-normal leading-normal mt-1">{notification.subtitle}</p>}
                <p className="text-text-body text-sm font-normal leading-normal mt-2">{notification.timestamp}</p>
              </div>
              <div className="shrink-0">
                <div className="flex size-7 items-center justify-center text-text-body/50">
                  <span className="material-symbols-outlined text-2xl">chevron_right</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
