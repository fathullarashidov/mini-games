// src/types/telegram.d.ts

export {};

declare global {
  interface Window {
    Telegram: {
      WebApp: TelegramWebApp;
    };
  }
}

type TelegramEventName =
  | "themeChanged"
  | "viewportChanged"
  | "mainButtonClicked"
  | "backButtonClicked"
  | "settingsButtonClicked"
  | "invoiceClosed"
  | "popupClosed"
  | "web_app_close"; // можно добавить другие

interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
      language_code?: string;
      is_premium?: boolean;
    };
  };
  ready: () => void;
  expand: () => void;
  requestFullscreen: () => void;

  BackButton: {
    show: () => void;
    hide: () => void;
    onClick: (callback: () => void) => void;
    offClick: (callback: () => void) => void;
  };
  MainButton: {
    setParams: (params: {
      is_visible?: boolean;
      color?: string;
      text_color?: string;
      text?: string;
      is_active?: boolean;
    }) => void;
    show: () => void;
    hide: () => void;
    onClick: (callback: () => void) => void;
    offClick: (callback: () => void) => void;
  };

  disableClosingConfirmation: () => void;
  enableClosingConfirmation: () => void;
  close: () => void;
  openInvoice: (url: string, callback: (status: string) => void) => void;

  headerColor: string;
  headerHeight?: number;
  setHeaderColor: (a: string) => void;

  onEvent: (
    event: TelegramEventName,
    handler: (...args: any[]) => void
  ) => void;
  offEvent: (
    event: TelegramEventName,
    handler: (...args: any[]) => void
  ) => void;

  /** 👇 Дополнительные поля */
  disableVerticalSwipes?: () => void;
  isVerticalSwipesEnabled?: boolean;
  viewportHeight?: number; // Значение от 0 до 1
}
