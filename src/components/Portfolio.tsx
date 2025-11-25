import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import project1 from "@/assets/project-1-thumb.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import striktoAvatar from "@/assets/strikto-avatar.jpg";
import { Play, ArrowRight } from "lucide-react";
import PortfolioModal from "./PortfolioModal";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { motion } from "framer-motion";

interface Project {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  views?: string;
}

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const { elementRef, isVisible } = useScrollAnimation();

  const projects: Project[] = [
    {
      id: 1,
      title: "Pobrałem 1000 CHEATÓW do CS2 czy dostanę VAC'a?",
      description: "Strikto • 100k subskrybentów",
      thumbnail: project1,
      videoUrl: "https://www.youtube.com/embed/WcMw5JYwwLg?si=g0lEP3OEvdy4iPQC",
    },
    {
      id: 2,
      title: "99% graczy CS2 tego nie rozumie!",
      description: "Strikto • 100k subskrybentów",
      thumbnail: "https://img.youtube.com/vi/r51m5385nEk/maxresdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/r51m5385nEk",
    },
    {
      id: 3,
      title: "WRÓCIŁEM NA COBBLE w CS2",
      description: "Strikto • 100k subskrybentów",
      thumbnail: "https://img.youtube.com/vi/FSlzJBHm51Y/maxresdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/FSlzJBHm51Y?si=Fq8Gud2LvqePB6u9",
    },
  ];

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
    <>
      <motion.section 
        ref={elementRef as React.RefObject<HTMLElement>}
        className="py-20 px-4 md:px-8"
        id="portfolio"
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        <div className="container mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Moje projekty
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <Card 
                  className="group cursor-pointer overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 h-full"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.thumbnail} 
                      alt={project.title}
                      className="w-full object-cover transition-transform duration-300 group-hover:scale-105 aspect-video"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Play className="w-16 h-16 text-white" />
                    </div>
                  </div>
                  <CardContent className="pt-6 pb-6">
                    <div className="flex items-center gap-2">
                      <img 
                        src={striktoAvatar} 
                        alt="Strikto" 
                        className="w-6 h-6 rounded-full object-cover object-center flex-shrink-0"
                      />
                      <p className="text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                    <Separator className="my-4" />
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {project.title}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div className="text-center" variants={itemVariants}>
            <Button 
              size="lg"
              onClick={() => setIsPortfolioModalOpen(true)}
              className="gap-2"
            >
              Zobacz wszystkie projekty
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProject?.title}</DialogTitle>
          </DialogHeader>
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src={`${selectedProject?.videoUrl}${selectedProject?.videoUrl.includes("?") ? "&" : "?"}autoplay=1`}
              title={selectedProject?.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          </div>
          <p className="text-muted-foreground mt-4">
            {selectedProject?.description}
          </p>
        </DialogContent>
      </Dialog>

      <PortfolioModal 
        open={isPortfolioModalOpen} 
        onOpenChange={setIsPortfolioModalOpen} 
      />
    </>
  );
};

export default Portfolio;
