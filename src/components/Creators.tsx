import creator1 from "@/assets/creator-1.jpg";
import creator2 from "@/assets/creator-2.jpg";
import creator3 from "@/assets/creator-3.jpg";
import creator4 from "@/assets/creator-4.jpg";
import creator5 from "@/assets/creator-5.jpg";
import creator6 from "@/assets/creator-6.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Creators = () => {
  const { elementRef, isVisible } = useScrollAnimation();
  const creators = [
    { name: "GamerPro", avatar: creator1 },
    { name: "TechVlogger", avatar: creator2 },
    { name: "MusicMaster", avatar: creator3 },
    { name: "LifestyleQueen", avatar: creator4 },
    { name: "ProPlayer", avatar: creator5 },
    { name: "ComedyKing", avatar: creator6 },
  ];

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className={`pt-32 pb-20 px-4 md:px-8 bg-secondary/30 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-24">
          Twórcy z którymi pracowałem
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-5xl mx-auto">
          {creators.map((creator, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="relative w-24 h-24 rounded-full object-cover border-2 border-primary/30 group-hover:border-primary group-hover:scale-110 transition-all duration-300"
                />
              </div>
              <span className="text-sm font-medium text-center text-foreground group-hover:text-primary transition-colors">
                {creator.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Creators;
