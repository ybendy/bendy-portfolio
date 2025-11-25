import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { motion } from "framer-motion";

const Footer = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.2 } },
  };

  return (
    <motion.footer 
      ref={elementRef as React.RefObject<HTMLElement>}
      className="py-8 px-4 md:px-8 border-t border-border"
      variants={footerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      <div className="container mx-auto text-center text-muted-foreground">
        <p className="text-sm">
          © {new Date().getFullYear()} Bendy. Wszystkie prawa zastrzeżone.
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
