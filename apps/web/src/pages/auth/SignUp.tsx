import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import SignUpForm, {
  formSchema,
  FormSchemaTypeSignUp,
} from "@/components/auth/SignUpForm";
import { Link } from "react-router-dom";

const SignIn = () => {
  const { t } = useTranslation("common", { keyPrefix: "Auth" });


  return (
    <div className="flex flex-col w-1/3 mx-auto gap-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl lg:text-[2.5rem] text-light font-bold">
          {t("signUpTitle")}
        </h1>
        <p className="text-lg lg:text-2xl text-light">{t("signUpSubtitle")}</p>
      </div>
      <SignUpForm/>
      <p className="text-muted text-[0.9rem] md:text-xl text-center">
        {t("haveAccount")}
        <span className="text-light">
          <Link to="/signin">{t("signIn")}</Link>
        </span>
      </p>
    </div>
  );
};

export default SignIn;
