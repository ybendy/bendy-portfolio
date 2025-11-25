import { Button } from "@/components/ui/button";
import { Play, Sparkles, Video } from "lucide-react";
import { motion } from "framer-motion";

const AnimatedText = ({ text, el: Wrapper = "p", className, customContainerVariants, customChildVariants }: {
  text: Array<{text: string, className?: string}>,
  el?: keyof JSX.IntrinsicElements,
  className?: string,
  customContainerVariants?: any,
  customChildVariants?: any
}) => {
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.04 * i },
    }),
  };
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        duration: 0.8,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "tween",
        duration: 0.8,
      },
    },
  };

  return (
    <Wrapper className={className}>
      <motion.span
        variants={customContainerVariants || container}
        initial="hidden"
        animate="visible"
        className="inline-block"
      >
        {text.map((word, index) => (
          <motion.span variants={customChildVariants || child} key={index} className={`inline-block mr-2 ${word.className || ''}`}>
            {word.text}
          </motion.span>
        ))}
      </motion.span>
    </Wrapper>
  );
};

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPortfolio = () => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.3,
        duration: 1
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "tween", duration: 0.8 } },
  };
  
  const heroTitle = "Tworzę filmy, animacje i rolki".split(" ").map(word => {
    if (word === "animacje") {
      return { text: word, className: "text-primary" };
    }
    return { text: word };
  });

  const heroSubtitle = "Montuję filmy i tworzę animacje, które po prostu dobrze wyglądają.".split(" ").map(word => ({ text: word }));

  const subtitleContainerVariants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 * i, delay: 0.3 }, // Slower stagger and delay, plus earlier initial delay
    }),
  };

  const subtitleChildVariants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        duration: 0.7, // Longer duration for subtitle
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "tween",
        duration: 0.7,
      },
    },
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center py-32 px-4 md:px-8 relative"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-primary/10 blur-3xl rounded-full z-[1]" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-primary/10 blur-3xl rounded-full z-[1]" />
      
      <motion.div 
        className="container mx-auto max-w-4xl relative z-[10]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >        <div className="flex flex-col items-center text-center">
          <motion.div className="space-y-8 w-full" variants={itemVariants}>
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium"
              variants={itemVariants}
            >
              <Sparkles className="w-4 h-4" />
              Profesjonalne animacje i wideo
            </motion.div>
            
            <AnimatedText 
              el="h1"
              text={heroTitle}
              className="text-5xl md:text-7xl font-bold text-foreground leading-tight"
            />
            
            <AnimatedText 
              text={heroSubtitle}
              className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
              customContainerVariants={subtitleContainerVariants}
              customChildVariants={subtitleChildVariants} // Apply custom variants here
            />

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-4 justify-center"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants}>
                <Button 
                  onClick={scrollToContact}
                  size="lg"
                  className="text-lg px-8 py-6 hover:scale-105 transition-transform duration-200"
                >
                  Skontaktuj się
                </Button>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Button 
                  onClick={scrollToPortfolio}
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 group hover:scale-110 transition-transform duration-200"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Zobacz portfolio
                </Button>
              </motion.div>
            </motion.div>

            {/* Services Icons */}
            <motion.div 
              className="flex flex-wrap gap-6 pt-8 border-t border-border justify-center"
              variants={containerVariants}
            >
              <motion.div className="flex items-center gap-2 text-muted-foreground" variants={itemVariants}>
                <Video className="w-5 h-5 text-primary" />
                <span>Motion Graphics</span>
              </motion.div>
              <motion.div className="flex items-center gap-2 text-muted-foreground" variants={itemVariants}>
                <Play className="w-5 h-5 text-primary" />
                <span>Video Editing</span>
              </motion.div>
              <motion.div className="flex items-center gap-2 text-muted-foreground" variants={itemVariants}>
                <Sparkles className="w-5 h-5 text-primary" />
                <span>2D Animation</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

