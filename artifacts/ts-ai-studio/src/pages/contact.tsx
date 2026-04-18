import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { SiGithub, SiX, SiInstagram, SiGmail } from "react-icons/si";

const formSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  message: z.string().min(10, "الرسالة يجب أن تكون 10 أحرف على الأقل"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "تم إرسال رسالتك بنجاح!",
        description: "شكراً لتواصلك معنا. سنقوم بالرد عليك في أقرب وقت ممكن.",
      });
      form.reset();
    }, 1000);
  };

  return (
    <div className="flex-1 w-full p-4 md:p-8">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 mt-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-cairo mb-4">تواصل معنا</h1>
          <p className="text-muted-foreground font-cairo text-lg max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتك، استقبال مقترحاتك، أو مناقشة فرص التعاون.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1 space-y-6"
          >
            <Card className="border-border/50 bg-card/40 backdrop-blur-sm">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold font-cairo mb-1">البريد الإلكتروني</h3>
                    <p className="text-sm text-muted-foreground font-mono">moatazdz2026@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold font-cairo mb-1">الموقع</h3>
                    <p className="text-sm text-muted-foreground font-cairo">متواجدون رقمياً في كل مكان</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border/50">
                  <h3 className="font-bold font-cairo mb-4 text-center">تابعنا على</h3>
                  <div className="flex justify-center gap-4">
                    <a href="https://x.com/moataz_abuwadih" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><SiX className="w-5 h-5" /></a>
                    <a href="https://www.instagram.com/moataz" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><SiInstagram className="w-5 h-5" /></a>
                    <a href="https://github.com/moatazabuwadih1998" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><SiGithub className="w-5 h-5" /></a>
                    <a href="mailto:moatazdz2026@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors"><SiGmail className="w-5 h-5" /></a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2"
          >
            <Card className="border-border/50 bg-card/60 backdrop-blur-xl shadow-xl">
              <CardContent className="p-6 md:p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" dir="rtl">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-cairo text-base">الاسم</FormLabel>
                            <FormControl>
                              <Input placeholder="أدخل اسمك" {...field} className="bg-background/50 h-12" />
                            </FormControl>
                            <FormMessage className="font-cairo text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-cairo text-base">البريد الإلكتروني</FormLabel>
                            <FormControl>
                              <Input placeholder="example@mail.com" type="email" dir="ltr" {...field} className="bg-background/50 h-12 text-right" />
                            </FormControl>
                            <FormMessage className="font-cairo text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-cairo text-base">الرسالة</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="كيف يمكننا مساعدتك؟" 
                              className="bg-background/50 min-h-[150px] resize-y" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage className="font-cairo text-xs" />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full md:w-auto font-cairo text-lg h-14 px-8 neon-glow bg-primary hover:bg-primary/90 text-white"
                      disabled={form.formState.isSubmitting}
                    >
                      {form.formState.isSubmitting ? (
                        <span className="flex items-center gap-2">جاري الإرسال...</span>
                      ) : (
                        <span className="flex items-center gap-2">إرسال الرسالة <Send className="w-5 h-5 ml-2 rotate-180" /></span>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
