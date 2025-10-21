import { Footer } from "../../components/Footer/Footer";
import { Loader } from "../../components/Loader/Loader";
import { usePageLoaded } from "../../hooks/usePageLoaded";
import { SStubPage } from "./StubPage.style";
import { lazy, Suspense, useEffect, useState } from "react";

const Lottie = lazy(() => import("lottie-react"));

interface IStubPage {
  title: string;
  subtitle: string;
}

const StubPage = ({ title, subtitle }: IStubPage) => {
  const isPageLoaded = usePageLoaded();
  const [animationData, setAnimationData] = useState<any>(null);

  useEffect(() => {
    import("../../assets/rocket_json.json").then((data) =>
      setAnimationData(data.default)
    );
  }, []);

  if (!isPageLoaded) {
    return <Loader />;
  }

  return (
    <SStubPage>
      <div className="content">
        <div className="gif">
          <Suspense fallback={<Loader />}>
            {animationData && <Lottie animationData={animationData} loop />}
          </Suspense>
        </div>
        <h4>{title}</h4>
        <p>{subtitle}</p>
      </div>
      <Footer />
    </SStubPage>
  );
};

export default StubPage;
