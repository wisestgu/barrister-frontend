import { Scale, ArrowLeft } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
      <div className="size-20 rounded-3xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-elevated mb-6">
        <Scale className="size-10" />
      </div>
      <h1 className="text-7xl font-extrabold text-primary mb-2">404</h1>
      <p className="text-2xl font-bold text-foreground mb-3">Page not found</p>
      <p className="text-muted-foreground max-w-md mb-8">
        This page no dey. Let Barrister Claude help you find wetin you dey look for.
      </p>
      <a
        href="/"
        className="inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground font-bold px-6 py-3 rounded-2xl shadow-soft hover:opacity-90 transition-opacity"
      >
        <ArrowLeft className="size-4" />
        Back to Barrister Claude
      </a>
    </div>
  );
};

export default NotFound;
