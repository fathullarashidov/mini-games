import { Footer } from "../../components/Footer/Footer";
import { useLazyGetUserByIdQuery } from "../../store/Api/authApi";
import { GameSection } from "./components/GameSection/GameSection";
import { LeaderBoardSection } from "./components/LeaderBoadrSection/LeaderBoardSection";
import { UserSection } from "./components/UserSection/UserSection";
import { MainSlider } from "./components/MainSlider/MainSlider";
import { SMainPage } from "./MainPage.style";
import { Loader } from "../../components/Loader/Loader";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../store/UserStore/UserStore";
import { AdsPopUp } from "./components/MainSlider/AdsPopUp";
import { usePageLoaded } from "../../hooks/usePageLoaded";

import { useTranslation } from "react-i18next";
import { selectLanguage } from "../../store/UserStore/userSelector";
import { TasksSection } from "./components/TasksSection/TasksSection";
import { useLocation } from "react-router-dom";

const MainPage = () => {
  const location = useLocation();
  const isPageLoaded = usePageLoaded();
  const [Ads, setAds] = useState(false);
  const [fetchTrigger, { data, isLoading }] = useLazyGetUserByIdQuery();
  const dispatch = useDispatch();
  const language = useSelector(selectLanguage);
  const { i18n } = useTranslation();
  const prevUserId = useRef<string | null>(null);

  // Смена языка
  useEffect(() => {
    i18n.changeLanguage(language as "en" | "ru" | "uz");
  }, [language]);

  // Получение данных пользователя
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    const userId = tg?.initDataUnsafe?.user?.id?.toString() || "879360429";

    // Чтобы не вызывать fetchTrigger дважды
    if (location.state?.shouldRefetchUser || !prevUserId.current) {
      prevUserId.current = userId;
      fetchTrigger(userId);
    }
  }, [location.state?.shouldRefetchUser]);

  // Установка данных пользователя
  useEffect(() => {
    if (data) {
      dispatch(setUserData(data));
    }
  }, [data, dispatch]);

  if (!isPageLoaded || isLoading) {
    return <Loader />;
  }

  return (
    <SMainPage>
      <UserSection userName={data?.username} />
      <GameSection />
      <MainSlider clickADS={() => setAds(!Ads)} />
      <TasksSection Id={data && data?.id} />
      <LeaderBoardSection />
      <Footer />
      {Ads && <AdsPopUp onClose={() => setAds(false)} />}
    </SMainPage>
  );
};

export default MainPage;
