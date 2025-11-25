import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import project1 from "@/assets/project-1-thumb.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import striktoAvatar from "@/assets/strikto-avatar.jpg";
import { Play } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  views?: string;
  category: "Shorts" | "filmy" | "animacje2d" | "motion";
}

interface PortfolioModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PortfolioModal = ({ open, onOpenChange }: PortfolioModalProps) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Pobrałem 1000 CHEATÓW do CS2 czy dostanę VAC'a?",
      description: "Strikto • 100k subskrybentów",
      thumbnail: project1,
      videoUrl: "https://www.youtube.com/embed/WcMw5JYwwLg?si=g0lEP3OEvdy4iPQC",
      category: "filmy",
    },
    {
      id: 2,
      title: "99% graczy CS2 tego nie rozumie!",
      description: "Strikto • 100k subskrybentów",
      thumbnail: "https://img.youtube.com/vi/r51m5385nEk/maxresdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/r51m5385nEk",
      category: "Shorts",
    },

    {
      id: 5, // New unique ID
      title: "WRÓCIŁEM NA COBBLE w CS2",
      description: "Strikto • 100k subskrybentów",
      thumbnail: "https://img.youtube.com/vi/FSlzJBHm51Y/maxresdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/FSlzJBHm51Y?si=Fq8Gud2LvqePB6u9",
      category: "filmy",
    },

  ];

  const renderProjects = (category: string) => {
    const filteredProjects = projects.filter((p) => p.category === category);

    if (filteredProjects.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Wkrótce pojawią się tu nowe projekty</p>
        </div>
      );
    }

    return (
      <div className={`grid md:grid-cols-2 gap-8 ${category === 'Shorts' ? 'lg:grid-cols-3' : 'lg:grid-cols-3'}`}>
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            className="group cursor-pointer overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300"
            onClick={() => setSelectedProject(project)}
          >
            <div className="relative overflow-hidden">
              <img
                src={project.thumbnail}
                alt={project.title}
                className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                  project.id === 2 ? 'scale-110' : ''
                } ${
                  category === 'Shorts' && project.id !== 2 ? 'aspect-[9/16]' : 'aspect-video'
                }`}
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
        ))}
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Portfolio
          </DialogTitle>
        </DialogHeader>
        <div className="container mx-auto">
          <Tabs defaultValue="wszystkie" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5 mb-12">
              <TabsTrigger value="wszystkie">Wszystkie</TabsTrigger>
              <TabsTrigger value="Shorts">Shorts</TabsTrigger>
              <TabsTrigger value="filmy">Filmy</TabsTrigger>
              <TabsTrigger value="animacje2d">Animacje 2D</TabsTrigger>
              <TabsTrigger value="motion">Motion Graphics</TabsTrigger>
            </TabsList>
            <div className="pt-12 pb-20 px-4 md:px-8 overflow-y-auto flex-grow">
              <TabsContent value="wszystkie">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projects.map((project) => (
                    <Card
                      key={project.id}
                      className="group cursor-pointer overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300"
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                            project.id === 2 ? 'scale-110' : ''
                          } aspect-video`}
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
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="Shorts">
                {renderProjects("Shorts")}
              </TabsContent>

              <TabsContent value="filmy">
                {renderProjects("filmy")}
              </TabsContent>

              <TabsContent value="animacje2d">
                {renderProjects("animacje2d")}
              </TabsContent>

              <TabsContent value="motion">
                {renderProjects("motion")}
              </TabsContent>
            </div>
          </Tabs>
        </div>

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
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioModal;
