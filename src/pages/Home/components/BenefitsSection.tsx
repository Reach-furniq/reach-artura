import { Sparkles, Image, Palette, Layers } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "High-Impact, Sales-Ready Visuals",
      description:
        "Transform raw photos and renders into premium, photoreal images that attract attention and elevate the perceived value of every furniture piece."
    },
    {
      icon: Image,
      title: "Powerful Enhancement of CAD and 3D Outputs",
      description:
        "Refine CAD visuals and 3D renders with realistic lighting, textures, and shadows, turning technical outputs into engaging, lifelike presentations."
    },
    {
      icon: Palette,
      title: "Rapid Finish and Material Variations",
      description:
        "Quickly test different fabrics, wood finishes, and color combinations on the same base image, reducing the need for multiple prototypes or shoots."
    },
    {
      icon: Layers,
      title: "Consistent Visual Identity Across Channels",
      description:
        "Maintain uniform styling across websites, catalogues, and campaigns, ensuring every product image aligns with your brand’s visual language."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-green-600">
          Benefits of REACH Artura
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Create photoreal furniture visuals that enhance presentation, storytelling, and sales performance.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-green-35 p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-500 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;