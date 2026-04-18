import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import { Type, Palette, ArrowRight, Zap, Shield, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="flex-1 w-full bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32">
        <motion.div 
          className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            className="relative mb-6 group"
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-500 rounded-full"></div>
            <img src="/logo.png" alt="TS•AI Studio Logo" className="w-32 h-32 md:w-40 md:h-40 relative z-10 drop-shadow-[0_0_15px_rgba(255,107,0,0.5)]" />
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            TS•AI Studio
          </h1>
          <h2 className="text-xl md:text-3xl font-cairo text-muted-foreground mb-10 leading-relaxed">
            منصة الذكاء الاصطناعي لتحليل النصوص والهوية البصرية
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/textsnap">
              <Button size="lg" className="w-full sm:w-auto font-cairo text-lg neon-glow h-14 px-8 group">
                <Type className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                <span>حصّاد الكلمات</span>
              </Button>
            </Link>
            <Link href="/aikonati">
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-cairo text-lg h-14 px-8 group border-primary/50 hover:bg-primary/10">
                <Palette className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                <span>أيقوناتي</span>
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 gap-8 mb-32"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Link href="/textsnap" className="block group h-full">
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(255,107,0,0.3)] overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                    <Type className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">TextSnap</h3>
                  <p className="text-muted-foreground font-cairo text-lg mb-6 flex-1">
                    أداة ذكية لتحليل النصوص العربية والإنجليزية. توفر إحصائيات دقيقة، تحليل للمشاعر، وتلخيص تلقائي للنصوص.
                  </p>
                  <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                    <span className="font-cairo mr-2">اكتشف الأداة</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link href="/aikonati" className="block group h-full">
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-secondary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(0,212,255,0.3)] overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6">
                    <Palette className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Aikonati</h3>
                  <p className="text-muted-foreground font-cairo text-lg mb-6 flex-1">
                    استخراج الهوية البصرية من أي موقع. استخلاص الألوان، تحليل شخصية العلامة التجارية، ومولد شعارات ذكي.
                  </p>
                  <div className="flex items-center text-secondary font-medium group-hover:translate-x-2 transition-transform">
                    <span className="font-cairo mr-2">اكتشف الأداة</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Why TS•AI Studio?</h2>
          <p className="text-muted-foreground font-cairo max-w-2xl mx-auto">صُممت المنصة لتكون سريعة، دقيقة، وآمنة لتلبية احتياجات صناع المحتوى والمطورين.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: "سرعة البرق", desc: "معالجة لحظية للبيانات بدون أي تأخير" },
            { icon: Cpu, title: "ذكاء اصطناعي", desc: "خوارزميات متقدمة لتحليل النصوص والألوان" },
            { icon: Shield, title: "خصوصية تامة", desc: "جميع العمليات تتم في متصفحك دون حفظ بياناتك" }
          ].map((feature, i) => (
            <Card key={i} className="bg-card/30 border-border/50">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-foreground" />
                </div>
                <h4 className="text-xl font-bold mb-2 font-cairo">{feature.title}</h4>
                <p className="text-muted-foreground font-cairo">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
