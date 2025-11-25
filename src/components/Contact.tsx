import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Facebook, Instagram } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Contact = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  const handleMailClick = () => {
    navigator.clipboard.writeText("bendy.aep@gmail.com");
    toast(
      <div className="flex flex-col items-center justify-center p-4 bg-secondary rounded-lg shadow-lg">
        <Mail className="w-8 h-8 text-primary-foreground mb-2" />
        <p className="text-lg font-semibold text-foreground text-center">
          Email skopiowany do schowka!
        </p>
      </div>
    );
  };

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
      className="py-20 px-4 md:px-8"
      id="contact"
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Kontakt
          </h2>
          <p className="text-xl text-muted-foreground">
            Masz projekt? Napisz do mnie!
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-lg max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-4">Skontaktuj się ze mną</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <a 
                  href="https://discord.com/users/939972020853178378"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 bg-primary/10 hover:bg-primary/20 rounded-lg transition-all group"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-primary-foreground group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">Discord</p>
                    <p className="text-muted-foreground"></p>
                  </div>
                </a>
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-center text-muted-foreground mb-6">Znajdź mnie również na:</p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={handleMailClick}
                    className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Skopiuj email"
                  >
                    <Mail className="w-7 h-7" />
                  </button>
                  <a 
                    href="https://www.facebook.com/profile.php?id=61583860890980&locale=pl_PL" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-7 h-7" />
                  </a>
                  <a 
                    href="https://www.instagram.com/ybendyy" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-7 h-7" />
                  </a>
                  <a 
                    href="https://www.tiktok.com/@ybendy" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="TikTok"
                  >
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
