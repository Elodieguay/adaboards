import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import ada from "@/assets/logo/ada.svg";
import { Link } from "react-router-dom";
import { useLogout, useMe } from "@/hooks/auth/query";

const Navbar = (authToken) => {
  const { t } = useTranslation("common");
  const {data, isError} = useMe()
  const isAuthenticated = !!data && !isError
  const {mutate: logoutMutate} = useLogout()

  const logout = ()=>{
    logoutMutate()
  }
  return (
    <div className="w-full flex justify-between items-center">
      <Link to="/">
        <div className="flex flex-row gap-2">
          <img src={ada} alt="logo" className="h-8 w-9" />
          <h1 className="text-light  font-bold text-2xl">{t("Navbar.logo")}</h1>
        </div>
      </Link>
      <div>
        {!isAuthenticated ? (
          <Link to="/signIn">
            <Button className="font-bold text-xl">{t("Auth.signIn")}</Button>
          </Link>
        ) : (
          <Link to="/">
            <Button
              onClick={logout}
              className="font-bold text-xl"
            >
              {t("Auth.logout")}
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
