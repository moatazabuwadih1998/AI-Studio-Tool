import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm py-8 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1 font-cairo">
          <span>صُنع بحب</span>
          <Heart className="w-4 h-4 text-destructive animate-pulse" />
          <span>بواسطة</span>
          <span className="text-primary font-bold ml-1">معتز الديراوي</span>
        </div>
        <div className="flex items-center gap-4">
          <span>© {new Date().getFullYear()} TS•AI Studio. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
