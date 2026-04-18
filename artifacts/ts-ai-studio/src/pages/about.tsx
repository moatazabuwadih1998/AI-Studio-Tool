import { motion } from "framer-motion";
import { SiGithub, SiX, SiInstagram, SiFacebook, SiYoutube, SiPinterest, SiGmail } from "react-icons/si";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function About() {
  const socialLinks = [
    { icon: SiX, href: "https://x.com/moataz_abuwadih", label: "X (Twitter)", color: "hover:text-white" },
    { icon: SiInstagram, href: "https://www.instagram.com/moataz", label: "Instagram", color: "hover:text-[#E1306C]" },
    { icon: SiFacebook, href: "https://www.facebook.com/share/1DWGSEsxQm/", label: "Facebook", color: "hover:text-[#1877F2]" },
    { icon: SiYoutube, href: "https://youtube.com/@moataz_abuwadih", label: "YouTube", color: "hover:text-[#FF0000]" },
    { icon: SiPinterest, href: "https://pin.it/2mUKEs7ez", label: "Pinterest", color: "hover:text-[#E60023]" },
    { icon: SiGithub, href: "https://github.com/moatazabuwadih1998", label: "GitHub", color: "hover:text-white" },
    { icon: SiGmail, href: "mailto:moatazdz2026@gmail.com", label: "Email", color: "hover:text-[#EA4335]" },
  ];

  const stack = ["React", "Vite", "Tailwind CSS", "Framer Motion", "shadcn/ui", "TypeScript", "Wouter"];

  return (
    <div className="flex-1 w-full p-4 md:p-8 bg-background relative overflow-hidden">
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none -z-10"></div>

      <div className="container mx-auto max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 mt-8"
        >
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary/50 overflow-hidden relative z-10 bg-muted flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(255,107,0,0.3)]">
               <img src="/logo.png" alt="Moataz" className="w-full h-full object-cover p-4" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-cairo mb-2 text-foreground">معتز الديراوي</h1>
          <h2 className="text-xl md:text-2xl font-mono text-primary mb-6">Moataz Abu Wadih</h2>
          <p className="text-muted-foreground font-cairo max-w-2xl mx-auto text-lg leading-relaxed">
            مطور برمجيات وصانع محتوى رقمي. شغوف ببناء أدوات ذكية ومبتكرة تسهل حياة المبدعين والمطورين.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold font-cairo mb-4 text-secondary">فلسفة المشروع</h3>
              <p className="font-cairo text-muted-foreground leading-loose">
                منصة TS•AI Studio ليست مجرد مجموعة أدوات، بل هي "ورشة عمل سيبرانية" مصممة بعناية لتوفير بيئة عمل سريعة، دقيقة، ومريحة بصرياً. نؤمن بأن التصميم الجيد والأداء العالي يجب أن يسيرا جنباً إلى جنب.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold font-cairo mb-4 text-secondary">التقنيات المستخدمة</h3>
              <div className="flex flex-wrap gap-2">
                {stack.map((tech, i) => (
                  <Badge key={i} variant="secondary" className="px-3 py-1 font-mono text-sm bg-muted/50 border-border">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold font-cairo mb-8">تواصل معي</h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {socialLinks.map((social, i) => (
              <a 
                key={i} 
                href={social.href} 
                target="_blank" 
                rel="norenoopener noreferrer"
                className={`w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center text-muted-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${social.color} hover:shadow-lg`}
                title={social.label}
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
