import avatar from "@/assets/avatar.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { motion } from "framer-motion";

const AboutMe = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 1,
        delay: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "tween", duration: 0.8 } },
  };

  return (
    <motion.section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-20 px-4 md:px-8 bg-secondary/30"
      id="about"
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      <div className="container mx-auto max-w-5xl">
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            O mnie
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div className="flex justify-center" variants={itemVariants}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
              <img 
                src={avatar} 
                alt="Bendy - video i animacje"
                className="relative w-80 h-80 object-cover rounded-full shadow-2xl border-4 border-primary/20"
              />
            </div>
          </motion.div>

          <motion.div className="space-y-6" variants={itemVariants}>
            <h3 className="text-3xl font-bold text-foreground">
              Siema jestem Bendy,
            </h3>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              od trzech lat zajmuję się montażem dłuższych filmów, tworzeniem shortów, animacji 2D oraz motion graphics. stawiam na estetykę, przejrzystość i dopracowane detale. do każdego projektu podchodzę profesjonalnie i na 100%, żeby finalny materiał po prostu dobrze wyglądał.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                After Effects
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                Premiere Pro
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutMe;
