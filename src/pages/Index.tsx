import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { UseCases } from "@/components/UseCases";
import { TemplateGallery, Template } from "@/components/TemplateGallery";
import { CreationWizard } from "@/components/CreationWizard";
import { FinalCTA } from "@/components/FinalCTA";

type AppState = "landing" | "templates" | "create";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("landing");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const handleGetStarted = () => {
    setAppState("templates");
    setTimeout(() => {
      document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    setAppState("create");
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  const handleBackToTemplates = () => {
    setAppState("templates");
    setTimeout(() => {
      document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  if (appState === "create" && selectedTemplate) {
    return <CreationWizard template={selectedTemplate} onBack={handleBackToTemplates} />;
  }

  return (
    <div className="min-h-screen">
      <Hero onGetStarted={handleGetStarted} />
      <Features />
      <UseCases />
      <div id="templates">
        <TemplateGallery onContinue={handleTemplateSelect} />
      </div>
      <FinalCTA onGetStarted={handleGetStarted} />
    </div>
  );
};

export default Index;
