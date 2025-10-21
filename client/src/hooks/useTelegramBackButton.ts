import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useTelegramBackButton = (path: string = "/") => {
  const navigate = useNavigate();

  useEffect(() => {
    const tg = window.Telegram?.WebApp;

    if (tg?.BackButton) {
      tg.BackButton.show();
      tg.BackButton.onClick(() => {
        navigate(path);
      });
    }

    tg?.MainButton?.hide();

    return () => {
      tg?.BackButton?.hide();
      tg?.BackButton?.onClick(() => {}); // сброс обработчика
    };
  }, [navigate, path]);
};
