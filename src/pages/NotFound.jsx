import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container grid place-items-center py-28 text-center">
      <Compass className="size-12 text-sky-300" />
      <h1 className="mt-4 text-3xl font-bold text-navy-900">This page doesn't exist</h1>
      <p className="mt-2 text-muted-foreground">The link may be old or mistyped.</p>
      <div className="mt-6 flex gap-3">
        <Button asChild><Link to="/">Go home</Link></Button>
        <Button asChild variant="outline"><Link to="/projects">Explore projects</Link></Button>
      </div>
    </div>
  );
}
