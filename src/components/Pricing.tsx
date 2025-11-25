import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Pricing = () => {
  const { elementRef, isVisible } = useScrollAnimation();
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const plans = [
    {
      name: "Rolka",
      price: "od 70 zł",
      description: "Krótka forma wideo",
      details: "Idealna na Instagram, TikTok, YouTube Shorts. Dynamiczna, przyciągająca uwagę rolka do 60 sekund z muzyką i napisami.",
    },
    {
      name: "Film",
      price: "od 250 zł",
      description: "Długi film na YouTube",
      details: "Profesjonalny montaż filmu 5-15 minut. Obejmuje edycję, korekcję kolorów, napisy, grafiki oraz sound design.",
    },
    {
      name: "Animacje 2D",
      price: "od 500 zł",
      description: "Animacje dwuwymiarowe",
      details: "Kompleksowa animacja 2D - od scenariusza po finał. Logo animation, character animation, reklamy animowane.",
    },
    {
      name: "Motion Graphics",
      price: "od 600 zł",
      description: "Grafika w ruchu",
      details: "Profesjonalne motion graphics - explainer video, infografiki animowane, dynamiczne prezentacje produktów.",
    },
  ];

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className={`py-20 px-4 md:px-8 bg-secondary/30 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      id="pricing"
    >
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cennik
          </h2>
          <p className="text-xl text-muted-foreground mb-2">
            Wybierz pakiet dopasowany do Twoich potrzeb
          </p>
          <p className="text-sm text-muted-foreground italic">
            *Ceny są przykładowe i mogą się różnić w zależności od potrzeb projektu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className="relative border-none shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <CardHeader className="text-center pb-6 pt-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">{index + 1}</span>
                </div>
                <CardTitle className="text-3xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  {plan.description}
                </CardDescription>
                <div className="mt-6">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center mb-6 min-h-[80px]">
                  {plan.details}
                </p>
                <Button 
                  onClick={scrollToContact}
                  className="w-full"
                  variant="outline"
                >
                  Zapytaj o wycenę
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
