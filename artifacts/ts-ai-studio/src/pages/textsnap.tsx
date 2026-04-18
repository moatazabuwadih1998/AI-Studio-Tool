import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Copy, Download, Trash2, ClipboardPaste, ArrowRightLeft, AlignLeft, Scissors, Type, SpellCheck, Check, History, Save, Activity, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { saveAnalysis, getAnalysisHistory, AnalysisResult } from "@/lib/db";

export default function TextSnap() {
  const [text, setText] = useState("");
  const [stats, setStats] = useState<AnalysisResult['stats']>({
    words: 0, chars: 0, charsNoSpaces: 0, lines: 0, paragraphs: 0, sentences: 0, emojis: 0, readingTime: "0 min", uniqueWordsPct: "0%"
  });
  const [sentiment, setSentiment] = useState<'positive'|'negative'|'neutral'>('neutral');
  const [summary, setSummary] = useState("");
  const [language, setLanguage] = useState("Unknown");
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    analyzeText(text);
  }, [text]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const hist = await getAnalysisHistory();
      setHistory(hist);
    } catch (e) {
      console.error(e);
    }
  };

  const analyzeText = (t: string) => {
    const trimmed = t.trim();
    if (!trimmed) {
      setStats({ words: 0, chars: 0, charsNoSpaces: 0, lines: 0, paragraphs: 0, sentences: 0, emojis: 0, readingTime: "0 min", uniqueWordsPct: "0%" });
      setSentiment('neutral');
      setSummary("");
      setLanguage("Unknown");
      return;
    }

    const wordsMatch = trimmed.match(/\b\S+\b/g);
    const words = wordsMatch ? wordsMatch.length : 0;
    const chars = t.length;
    const charsNoSpaces = t.replace(/\s/g, '').length;
    const lines = t.split(/\r\n|\r|\n/).length;
    const paragraphs = t.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
    const sentences = trimmed.split(/[.!?؟]+/).filter(s => s.trim().length > 0).length;
    const emojisMatch = t.match(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu);
    const emojis = emojisMatch ? emojisMatch.length : 0;
    
    const readTime = Math.ceil(words / 200); // avg 200 words per min
    
    const uniqueWords = wordsMatch ? new Set(wordsMatch.map(w => w.toLowerCase())).size : 0;
    const uniquePct = words > 0 ? Math.round((uniqueWords / words) * 100) : 0;

    setStats({
      words, chars, charsNoSpaces, lines, paragraphs, sentences, emojis,
      readingTime: `${readTime} min`,
      uniqueWordsPct: `${uniquePct}%`
    });

    // Simulated AI
    const positiveWords = ['جيد', 'ممتاز', 'رائع', 'جميل', 'سعيد', 'حب', 'نجاح', 'good', 'great', 'awesome', 'excellent', 'happy', 'love'];
    const negativeWords = ['سيء', 'حزين', 'غاضب', 'فشل', 'ضعيف', 'مشكلة', 'bad', 'sad', 'angry', 'fail', 'poor', 'problem'];
    
    const tLower = t.toLowerCase();
    let posCount = 0;
    let negCount = 0;
    
    positiveWords.forEach(w => { if(tLower.includes(w)) posCount++; });
    negativeWords.forEach(w => { if(tLower.includes(w)) negCount++; });

    if (posCount > negCount) setSentiment('positive');
    else if (negCount > posCount) setSentiment('negative');
    else setSentiment('neutral');

    // Summary (first 2 sentences)
    const sents = trimmed.split(/[.!?؟]+/).filter(s => s.trim().length > 0);
    setSummary(sents.slice(0, 2).join('. ') + (sents.length > 2 ? '...' : '.'));

    // Language detection
    const hasArabic = /[\u0600-\u06FF]/.test(t);
    const hasLatin = /[a-zA-Z]/.test(t);
    if (hasArabic && hasLatin) setLanguage("Mixed (Arabic & English)");
    else if (hasArabic) setLanguage("Arabic");
    else if (hasLatin) setLanguage("English");
    else setLanguage("Other");
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(text + (text ? '\n' : '') + clipboardText);
      toast({ title: "تم اللصق", description: "تم لصق النص من الحافظة بنجاح." });
    } catch (err) {
      toast({ title: "خطأ", description: "لم نتمكن من الوصول للحافظة.", variant: "destructive" });
    }
  };

  const handleSave = async () => {
    if (!text.trim()) return;
    try {
      await saveAnalysis({
        text,
        timestamp: Date.now(),
        stats,
        sentiment,
        summary,
        language
      });
      loadHistory();
      toast({ title: "تم الحفظ", description: "تم حفظ التحليل في السجل." });
    } catch (e) {
      toast({ title: "خطأ", description: "حدث خطأ أثناء الحفظ.", variant: "destructive" });
    }
  };

  const clearText = () => setText("");

  // Transformations
  const removeSpaces = () => setText(text.replace(/\s+/g, ' ').trim());
  const toUpper = () => setText(text.toUpperCase());
  const toLower = () => setText(text.toLowerCase());
  const removeDiacritics = () => setText(text.replace(/[\u064B-\u065F]/g, ''));
  const removePunctuation = () => setText(text.replace(/[.,\/#!$%^&*;:{}=\-_`~()؟،]/g, ''));
  const reverseWords = () => setText(text.split(' ').reverse().join(' '));

  const exportTxt = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "textsnap-export.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`flex-1 w-full p-4 md:p-8 transition-colors duration-500 ${
      sentiment === 'positive' ? 'bg-amber-950/20' : 
      sentiment === 'negative' ? 'bg-slate-900/40' : ''
    }`}>
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold font-cairo mb-2 flex items-center gap-3">
            <Type className="text-primary" /> TextSnap
          </h1>
          <p className="text-muted-foreground font-cairo">أداة تحليل النصوص الذكية</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/50 shadow-lg">
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Button variant="outline" size="sm" onClick={handlePaste}><ClipboardPaste className="mr-2 h-4 w-4"/> لصق</Button>
                  <Button variant="outline" size="sm" onClick={clearText}><Trash2 className="mr-2 h-4 w-4"/> مسح</Button>
                  <Button variant="outline" size="sm" onClick={exportTxt}><Download className="mr-2 h-4 w-4"/> تصدير TXT</Button>
                  <Button variant="outline" size="sm" onClick={handleSave} className="ml-auto bg-primary/10 text-primary hover:bg-primary hover:text-white"><Save className="mr-2 h-4 w-4"/> حفظ التحليل</Button>
                </div>
                <Textarea 
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="أدخل النص هنا للتحليل..."
                  className="min-h-[300px] text-lg font-cairo resize-y p-4 bg-background/50 border-muted focus-visible:ring-primary"
                  dir="auto"
                />
                
                {/* Transformations */}
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/50">
                  <Button variant="secondary" size="sm" onClick={removeSpaces}><AlignLeft className="mr-2 h-4 w-4"/> إزالة المسافات</Button>
                  <Button variant="secondary" size="sm" onClick={removeDiacritics}><Scissors className="mr-2 h-4 w-4"/> إزالة التشكيل</Button>
                  <Button variant="secondary" size="sm" onClick={removePunctuation}><Scissors className="mr-2 h-4 w-4"/> إزالة الفواصل</Button>
                  <Button variant="secondary" size="sm" onClick={reverseWords}><ArrowRightLeft className="mr-2 h-4 w-4"/> عكس الكلمات</Button>
                  <Button variant="secondary" size="sm" onClick={toUpper}>ABC</Button>
                  <Button variant="secondary" size="sm" onClick={toLower}>abc</Button>
                </div>
              </CardContent>
            </Card>

            {/* AI Panel */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-cairo flex items-center gap-2"><Activity className="h-5 w-5 text-primary"/> التحليل الذكي</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-cairo text-sm text-muted-foreground">تحليل المشاعر</span>
                    <Badge variant={sentiment === 'positive' ? 'default' : sentiment === 'negative' ? 'destructive' : 'secondary'}>
                      {sentiment === 'positive' ? 'إيجابي' : sentiment === 'negative' ? 'سلبي' : 'محايد'}
                    </Badge>
                  </div>
                  <Progress value={sentiment === 'positive' ? 80 : sentiment === 'negative' ? 20 : 50} className={`h-2 ${sentiment === 'positive' ? 'bg-primary/20' : ''}`} />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h4 className="font-cairo text-sm text-muted-foreground mb-1 flex items-center gap-2"><Globe className="h-4 w-4"/> اللغة المكتشفة</h4>
                    <p className="font-medium">{language}</p>
                  </div>
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h4 className="font-cairo text-sm text-muted-foreground mb-1 flex items-center gap-2"><SpellCheck className="h-4 w-4"/> تلخيص تلقائي</h4>
                    <p className="font-cairo text-sm line-clamp-3">{summary || "لا يوجد نص كافٍ للتلخيص."}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Stats */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-cairo">الإحصائيات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "كلمات", value: stats.words },
                    { label: "حروف", value: stats.chars },
                    { label: "بدون مسافات", value: stats.charsNoSpaces },
                    { label: "جمل", value: stats.sentences },
                    { label: "فقرات", value: stats.paragraphs },
                    { label: "أسطر", value: stats.lines },
                    { label: "وقت القراءة", value: stats.readingTime },
                    { label: "تنوع الكلمات", value: stats.uniqueWordsPct },
                  ].map((stat, i) => (
                    <div key={i} className="bg-muted/30 p-3 rounded-lg text-center">
                      <div className="text-2xl font-bold font-mono text-primary mb-1">{stat.value}</div>
                      <div className="text-xs text-muted-foreground font-cairo">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* History */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-cairo flex items-center gap-2"><History className="h-5 w-5"/> السجل</CardTitle>
              </CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4 font-cairo">لا يوجد سجل حالياً</p>
                ) : (
                  <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                    {history.map((h, i) => (
                      <div key={i} className="bg-muted/20 p-3 rounded-md cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setText(h.text)}>
                        <p className="text-sm font-cairo line-clamp-1 mb-1">{h.text}</p>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{new Date(h.timestamp).toLocaleDateString()}</span>
                          <span>{h.stats.words} كلمة</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
