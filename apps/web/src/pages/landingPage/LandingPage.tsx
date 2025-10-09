import DatavizCard from "@/components/board/BoardCard";
import HeroCard from "@/components/home/HeroCard";
import { Button } from "@/components/ui/button";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const { t } = useTranslation("common", {
    keyPrefix: "Home",
  });
  return (
    <div className=" w-full pt-16 ">
      <div className="flex flex-col space-y-20 md:space-y-32  ">
        <header className=" flex flex-col justify-center items-center content-center text-center gap-10 ">
          <h1 className="font-fancy text-5xl md:text-[4rem] text-light">
            <Trans
              i18nKey="Home.title"
              components={{
                span: <span className="text-velvet" />,
              }}
            />
          </h1>

          <p className="text-xl md:text-2xl text-light">{t("subtitle")}</p>
          <Link to="/signIn">
            <Button className="p-6 text-2xl ">{t("getStarted")}</Button>
          </Link>
        </header>
        <div className="flex flex-col gap-8">
          <h2 className="text-4xl md:text-5xl font-normal text-light text-center">
            {t("contentTitle")}
          </h2>
          <HeroCard />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
