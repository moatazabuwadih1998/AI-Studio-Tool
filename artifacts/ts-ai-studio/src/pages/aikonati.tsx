import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Palette, Link as LinkIcon, Download, Copy, Sparkles, Image as ImageIcon, LayoutTemplate } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function Aikonati() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [faviconUrl, setFaviconUrl] = useState("");
  const [colors, setColors] = useState<{hex: string, rgb: string}[]>([]);
  const [dominantColor, setDominantColor] = useState("");
  const [brandPersonality, setBrandPersonality] = useState<{tags: string[], fonts: string[], taglines: string[]}>({tags: [], fonts: [], taglines: []});
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const analyzeUrl = async () => {
    let domain = url.trim();
    if (!domain) return;
    
    try {
      domain = new URL(domain.startsWith('http') ? domain : `https://${domain}`).hostname;
    } catch (e) {
      toast({ title: "خطأ", description: "رابط غير صالح", variant: "destructive" });
      return;
    }

    setLoading(true);
    const favUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=256`;
    setFaviconUrl(favUrl);

    // Simulate extraction and AI
    setTimeout(() => {
      // Fake colors for simulation (in a real app, we'd draw image to canvas and extract)
      const fakeColors = [
        { hex: "#FF6B00", rgb: "rgb(255, 107, 0)" },
        { hex: "#00D4FF", rgb: "rgb(0, 212, 255)" },
        { hex: "#1A1A1A", rgb: "rgb(26, 26, 26)" },
        { hex: "#F3F4F6", rgb: "rgb(243, 244, 246)" },
        { hex: "#8B5CF6", rgb: "rgb(139, 92, 246)" },
      ];
      setColors(fakeColors);
      setDominantColor(fakeColors[0].hex);
      
      setBrandPersonality({
        tags: ["إبداعي", "حيوي", "مبتكر", "جريء"],
        fonts: ["Cairo", "Tajawal", "Space Grotesk"],
        taglines: [
          `الابتكار يبدأ من ${domain}`,
          `حلول ذكية من ${domain}`,
          `${domain}: بوابتك للمستقبل`
        ]
      });
      
      setLoading(false);
      toast({ title: "اكتمل التحليل", description: "تم تحليل الهوية البصرية بنجاح." });
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "تم النسخ", description: `${text}` });
  };

  return (
    <div className="flex-1 w-full p-4 md:p-8 relative">
      {/* Dynamic background based on dominant color */}
      {dominantColor && (
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none transition-colors duration-1000"
          style={{ backgroundColor: dominantColor }}
        />
      )}

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <div className="w-16 h-16 mx-auto bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
            <Palette className="h-8 w-8 text-secondary" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-cairo mb-4">Aikonati</h1>
          <p className="text-muted-foreground font-cairo text-lg max-w-2xl mx-auto">
            أداة استخراج وتحليل الهوية البصرية. أدخل رابط أي موقع لاستخراج الأيقونة، الألوان، وتحليل شخصية العلامة التجارية.
          </p>
        </motion.div>

        <Card className="border-border/50 shadow-xl mb-8 overflow-hidden bg-card/60 backdrop-blur-xl">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="pl-12 h-14 text-lg bg-background/50"
                  onKeyDown={(e) => e.key === 'Enter' && analyzeUrl()}
                />
              </div>
              <Button 
                onClick={analyzeUrl} 
                disabled={loading || !url}
                className="h-14 px-8 text-lg font-cairo bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                {loading ? <Sparkles className="h-5 w-5 animate-spin" /> : "تحليل"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {faviconUrl && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Visual Assets */}
            <div className="space-y-8">
              <Card className="border-border/50 overflow-hidden group">
                <CardHeader className="bg-muted/20 border-b border-border/50">
                  <CardTitle className="font-cairo flex items-center gap-2 text-lg">
                    <ImageIcon className="h-5 w-5 text-secondary" /> الأيقونة (Favicon)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 flex items-center justify-center bg-checkered">
                  <div className="relative">
                    <div className="absolute -inset-8 bg-gradient-to-tr from-secondary/20 to-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity rounded-full"></div>
                    <img src={faviconUrl} alt="Favicon" className="w-32 h-32 relative z-10 drop-shadow-xl" crossOrigin="anonymous" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-cairo text-lg">لوحة الألوان المستخرجة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    {colors.map((color, i) => (
                      <div key={i} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors group">
                        <div className="w-12 h-12 rounded-md shadow-inner" style={{ backgroundColor: color.hex }} />
                        <div className="flex-1 font-mono text-sm">
                          <div className="font-bold">{color.hex}</div>
                          <div className="text-muted-foreground text-xs">{color.rgb}</div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(color.hex)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  {colors.length >= 2 && (
                    <div className="mt-6 pt-6 border-t border-border/50">
                      <h4 className="font-cairo text-sm mb-3">تدرج لوني مقترح:</h4>
                      <div 
                        className="h-16 rounded-xl w-full"
                        style={{ background: `linear-gradient(to right, ${colors[0].hex}, ${colors[1].hex})` }}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* AI Branding Panel */}
            <div className="space-y-8">
              <Card className="border-border/50 bg-card/60 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="font-cairo flex items-center gap-2 text-lg">
                    <Sparkles className="h-5 w-5 text-secondary" /> تحليل الذكاء الاصطناعي للعلامة
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-cairo text-sm text-muted-foreground mb-3">شخصية العلامة التجارية</h4>
                    <div className="flex flex-wrap gap-2">
                      {brandPersonality.tags.map((tag, i) => (
                        <Badge key={i} variant="secondary" className="font-cairo text-sm px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-cairo text-sm text-muted-foreground mb-3">خطوط مقترحة تناسب الهوية</h4>
                    <div className="flex flex-wrap gap-2">
                      {brandPersonality.fonts.map((font, i) => (
                        <Badge key={i} variant="outline" className="font-mono text-sm">
                          {font}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-cairo text-sm text-muted-foreground mb-3">شعارات لفظية (Taglines) مقترحة</h4>
                    <ul className="space-y-2">
                      {brandPersonality.taglines.map((tagline, i) => (
                        <li key={i} className="bg-muted/30 p-3 rounded-md font-cairo text-sm border border-border/50">
                          {tagline}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-cairo flex items-center gap-2 text-lg">
                    <LayoutTemplate className="h-5 w-5 text-secondary" /> معاينة المشاركة (OG Preview)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border border-border rounded-xl overflow-hidden shadow-sm">
                    <div className="h-32 bg-muted flex items-center justify-center relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${colors[0]?.hex || '#333'} 0%, ${colors[1]?.hex || '#666'} 100%)` }}>
                      <div className="absolute inset-0 bg-black/20" />
                      <img src={faviconUrl} className="w-16 h-16 relative z-10 drop-shadow-md" />
                    </div>
                    <div className="p-4 bg-card">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{url.replace(/^https?:\/\//,'').split('/')[0]}</div>
                      <div className="font-bold text-base mb-1 truncate">أفضل موقع في مجاله</div>
                      <div className="text-sm text-muted-foreground line-clamp-2">وصف قصير يوضح محتوى الموقع وكيفية الاستفادة منه للمستخدمين...</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
