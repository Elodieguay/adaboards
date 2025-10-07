import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card"
import check from "@/assets/icons/check.svg"
import plan from "@/assets/icons/plan.svg"
import { useTranslation } from "react-i18next";

type HeroCardProps = {
    icon: string;
    titleKey: string;
    textKey: string
}

const cardContent : HeroCardProps[] = [
    { icon: plan, titleKey: "card1Title", textKey: "card1Content" },
    { icon: check, titleKey: "card2Title", textKey: "card2Content" },
    { icon: plan, titleKey: "card3Title", textKey: "card3Content" }
]
const HeroCard = () => {
    const {t} = useTranslation("common", { keyPrefix: "Home"})
  return (
    <section className="mt-10 grid gap-15 md:grid-cols-3 px-6">
      {cardContent.map(({ icon, titleKey, textKey }) => (
        <Card key={titleKey} className="rounded-2xl border-white/10 bg-white/5">
          <CardHeader className="space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15">
                <img src={icon} alt="" aria-hidden="true" className="h-12 w-12" />            
            </div>
            <CardTitle className="text-3xl text-light">{t(titleKey)}</CardTitle>
            <CardDescription className="text-white/70 text-xl">
              {t(textKey)}
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </section>
  )
}

export default HeroCard