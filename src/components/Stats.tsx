import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Users, Calendar } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Stats = () => {
  const { elementRef, isVisible } = useScrollAnimation();
  const stats = [
    {
      icon: Eye,
      endValue: 250,
      suffix: "k+",
      label: "Łączna liczba wyświetleń",
      duration: 2.75,
    },
    {
      icon: Users,
      endValue: 15,
      suffix: "+",
      label: "Zadowolonych klientów",
      duration: 4.25,
    },
    {
      icon: Calendar,
      endValue: 3,
      suffix: "+",
      label: "Lata doświadczenia",
      duration: 4.75,
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        duration: 0.5,
        delay: i * 0.2,
      },
    }),
  };

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-20 px-4 md:px-8 bg-secondary/30"
    >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                custom={index}
              >
                <Card className="border-none shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300 h-full">
                  <CardContent className="pt-8 pb-8 text-center flex flex-col items-center justify-center h-full">
                    <Icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-4xl font-bold text-foreground mb-2">
                      {isVisible && (
                        <CountUp
                          start={0}
                          end={stat.endValue}
                          duration={stat.duration}
                          separator=" "
                          suffix={stat.suffix}
                        />
                      )}
                    </h3>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
