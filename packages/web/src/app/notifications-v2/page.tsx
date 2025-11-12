import { notifications } from '../../../data/sample-data';

export default function NotificationsScreenV2() {
  const colorMap = {
    coral: 'text-remna-coral bg-remna-coral/20',
    primary: 'text-remna-primary bg-remna-primary/20',
    sage: 'text-remna-sage bg-remna-sage/20',
    peach: 'text-remna-peach bg-remna-peach/20',
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col font-display group/design-root overflow-x-hidden antialiased bg-remna-background">
      <div className="flex items-center bg-remna-background p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <button className="flex items-center justify-center p-2 rounded-full hover:bg-black/5">
            <span className="material-symbols-outlined text-remna-text-heading text-2xl">arrow_back</span>
          </button>
        </div>
        <h1 className="text-remna-text-heading text-xl font-heading font-semibold tracking-wide">Echoes</h1>
        <div className="flex w-12 items-center justify-end">
          <button className="flex items-center justify-center p-2 rounded-full hover:bg-black/5">
            <span className="material-symbols-outlined text-remna-text-heading text-2xl">settings</span>
          </button>
        </div>
      </div>
      <main className="flex-1 px-4 pt-6 pb-8 space-y-4">
        {notifications.map((notification) => (
          <div key={notification.id} className="flex items-center gap-4 bg-white p-4 min-h-[80px] rounded-lg shadow-soft justify-between">
            <div className="flex items-center gap-4 w-full">
              <div className={`flex items-center justify-center rounded-full shrink-0 size-12 ${colorMap[notification.color]}`}>
                <span className="material-symbols-outlined text-2xl">{notification.icon}</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-remna-text-heading text-base font-medium leading-normal">{notification.title}</p>
                {notification.subtitle && <p className="text-remna-text-body text-sm font-normal leading-normal">{notification.subtitle}</p>}
                <p className="text-remna-text-body text-sm font-normal leading-normal">{notification.timestamp}</p>
              </div>
            </div>
            {notification.isNew && (
              <div className="shrink-0">
                <div className="flex size-7 items-center justify-center">
                  <div className="size-2 rounded-full bg-remna-primary"></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </main>
    </div>
  );
}
