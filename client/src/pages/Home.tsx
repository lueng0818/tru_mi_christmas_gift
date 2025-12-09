import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Gift, Heart, MessageCircle, Sparkles, Clock, Gem } from "lucide-react";
import { motion } from "framer-motion";

const BOOKING_URL = "https://forms.gle/aHzME46Lq8raHD7G7";

export default function Home() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground bg-[#FDFBF7]">
      {/* Hero Section - Optimized for Mobile */}
      <div className="relative min-h-[100dvh] flex items-center overflow-hidden pt-16 pb-10 lg:py-0">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-[#F5F0E6] -skew-x-12 translate-x-1/3 z-0" />
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

        <div className="container relative z-10 h-full flex flex-col justify-center">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Image Content - Mobile: Top, Smaller / Desktop: Right, Full */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative order-1 lg:order-2 flex justify-center mt-4 lg:mt-0"
            >
              <div className="relative w-[70%] sm:w-[60%] md:w-[50%] lg:w-full max-w-md lg:max-w-lg aspect-[3/4] lg:aspect-[3/4]">
                {/* Decorative Frame */}
                <div className="absolute inset-0 border-2 border-secondary/30 rounded-t-[10rem] rounded-b-2xl translate-x-3 translate-y-3 lg:translate-x-4 lg:translate-y-4" />
                
                {/* Main Image */}
                <div className="absolute inset-0 rounded-t-[10rem] rounded-b-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="/images/real-gift-box.png" 
                    alt="Tru-Mi Christmas Gift Box" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                  />
                </div>

                {/* Floating Badge - Smaller on Mobile */}
                <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 bg-white p-2 lg:p-4 rounded-full shadow-xl border border-secondary/20 animate-float">
                  <div className="w-16 h-16 lg:w-24 lg:h-24 rounded-full border border-dashed border-secondary flex flex-col items-center justify-center text-center p-1 lg:p-2">
                    <span className="font-serif text-lg lg:text-2xl text-primary font-bold">12/25</span>
                    <span className="text-[8px] lg:text-[10px] uppercase tracking-wider text-muted-foreground">Delivery</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text Content - Mobile: Bottom, Compact / Desktop: Left, Full */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              <span className="inline-block py-1 px-3 lg:py-1.5 lg:px-4 rounded-full bg-white border border-primary/20 text-primary font-medium text-xs lg:text-sm tracking-widest uppercase mb-4 lg:mb-6 shadow-sm">
                Tru-Mi Christmas Collection
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif text-foreground mb-4 lg:mb-6 leading-tight">
                聖誕故事禮盒
                <span className="block text-xl sm:text-2xl md:text-3xl mt-2 lg:mt-3 font-light italic text-primary/80 font-script">
                  一份永不將就的承諾
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-6 lg:mb-10 leading-relaxed px-4 lg:px-0">
                今年，別再送出那些終將被遺忘在抽屜裡的飾品。<br className="hidden md:block" />
                讓這份禮物，成為一份未完待續、專屬妳們的感動。
              </p>
              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center lg:justify-start items-center">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto rounded-full px-8 py-6 text-lg bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                  onClick={() => window.open(BOOKING_URL, "_blank")}
                >
                  預約限量禮盒
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <span className="text-sm text-muted-foreground italic flex items-center gap-2 mt-2 sm:mt-0">
                  <Clock className="w-4 h-4" /> 保證 12/25 前送達
                </span>
              </div>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/40 animate-bounce hidden lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-sm tracking-widest uppercase">Scroll to Explore</span>
        </motion.div>
      </div>

      {/* Empathy Section */}
      <Section background="white" className="text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-primary/20" />
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-foreground">
            妳的聖誕焦慮，我們懂 ～
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              💔 妳是不是還沒找到那份「心動」的禮物？<br/>
              如果答案是「還沒」，那妳的心聲，我們完全理解。
            </p>
            <p>
              逛遍了百貨、滑遍了網站，看見的是精緻卻千篇一律的商品。<br/>
              或許，你渴望的不是一件物品，<br/>
              而是一份能真正懂你、能承載這一年笑與淚的「傾聽」。
            </p>
          </div>
        </div>
      </Section>

      {/* Product Concept Section */}
      <Section 
        background="muted" 
        className="py-24 relative overflow-hidden"
      >
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url('/images/story-bg.png')", backgroundSize: 'cover' }} />
        
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="relative group">
                <div className="absolute -inset-4 bg-secondary/20 rounded-full blur-3xl group-hover:bg-secondary/30 transition-colors duration-500" />
                <img 
                  src="/images/gift-content.png" 
                  alt="Gift Box Content" 
                  className="relative rounded-2xl shadow-xl border-8 border-white rotate-2 group-hover:rotate-0 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <h2 className="text-3xl md:text-5xl font-serif leading-tight">
                不是現貨，<br/>
                而是一份<span className="text-primary italic font-serif">「共同創作」</span>的邀請卡。
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                為妳的摯愛（或自己），預定了一場「故事轉譯體驗」。<br/>
                你會在 12/25 收到：精緻的聖誕禮盒（有著設計師親筆信函、故事訂製憑證卡、諮詢預約連結）。
              </p>
              <ul className="space-y-6">
                {[
                  "在聖誕節，能有儀式感地交付",
                  "讓收禮人自己設計禮物，保證不會出錯",
                  "零誤差承諾！製作前，收到提案書、3D圖與一比一蠟模型"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 group">
                    <div className="mt-1 p-2 rounded-full bg-white text-primary shadow-sm group-hover:scale-110 transition-transform">
                      <Gift className="w-4 h-4" />
                    </div>
                    <span className="text-lg group-hover:text-primary transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Stories Section */}
      <Section background="white" className="py-24">
        <div className="text-center mb-16">
          <span className="text-secondary font-script text-2xl mb-2 block">Real Stories</span>
          <h2 className="text-4xl font-serif mb-4">真實故事的感動</h2>
          <div className="w-24 h-1 bg-primary/20 mx-auto rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "愛的無限延伸",
              subtitle: "獻給尋求永恆承諾的伴侶",
              story: "S小姐與老公的緣分很神奇，生命中有著大小的交集，彼此卻擦肩而過，直到命運的紅線牽起兩人的手！像極了莫比烏斯環，在彎彎繞繞後，必會相遇...並許下承諾，不管將來多少困難，像鑽石般的幸福時刻，一直會有，也一定會在！",
              icon: <Heart className="w-6 h-6 text-secondary" />
            },
            {
              title: "創造自我",
              subtitle: "獻給渴望自我療癒與「心錨」的妳",
              story: "H小姐說，為了符合期待，生命都是「應該要...」！現在更想關注自己，回到「我想要...」這是她送給自己的生日禮物，想像無限的貓一樣，自由、獨立、無框架，活在當下～貓尾巴捲一圈，最後有個小鑽，代表只要相信自己，就能全身閃耀。",
              icon: <Sparkles className="w-6 h-6 text-secondary" />
            },
            {
              title: "海龜的約定",
              subtitle: "獻給正在經歷遠距離的你們",
              story: "訂製戒指的是J先生，女友叫飛飛，因為一個在台灣，一個在香港，時常飛來飛去，所以給女友取的小名，兩人都很喜歡海龜，去年12月他們決定結婚了！婚戒上，有著兩人喜歡的海龜，戒腳的波紋，是海浪的形狀，因為海龜會在海裡悠遊，也因為兩人的愛隔著片台灣海峽，戒指內圍有著711Km，是台灣與香港距離...",
              icon: <MessageCircle className="w-6 h-6 text-secondary" />
            },
            {
              title: "誓言",
              subtitle: "獻給相信相互扶持，追求平衡關係的你們",
              story: "一個外向、有主見，另一個安靜且細心，曾期盼能遇見相互扶持的另一半，終於被神聽見，讓兩人相遇！雙面的十字架裡，保有兩人的風格，不犧牲任何一方且相互依靠，中間的鴿子是和平與平安，串連著兩人...",
              icon: <Gem className="w-6 h-6 text-secondary" />
            }
          ].map((caseItem, index) => (
            <Card key={index} className="border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 bg-white group hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-full bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {caseItem.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-foreground">{caseItem.title}</h3>
                    <p className="text-sm text-muted-foreground">{caseItem.subtitle}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed text-justify border-l-2 border-secondary/20 pl-4">
                  {caseItem.story}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Process Section */}
      <Section background="muted" id="process" className="relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">啟動聖誕故事禮盒</h2>
            <p className="text-muted-foreground">從一份禮盒開始，開啟一段專屬的旅程</p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[28px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/10 via-primary/30 to-primary/10 md:left-1/2 md:-translate-x-1/2" />

            {[
              { step: "01", title: "購買禮盒", desc: "點擊下方連結，預約限量名額" },
              { step: "02", title: "寄送禮盒", desc: "禮盒將於 12/25 前 寄送至指定地址" },
              { step: "03", title: "故事預約", desc: "憑卡預約設計師 Jessica 聊聊妳的故事" },
              { step: "04", title: "設計與確認", desc: "深度溝通、參與製作、確認 1:1 蠟模型" },
              { step: "05", title: "淬鍊交付", desc: "確認設計後的 4-12 週，你的故事首飾將於 2026 年交付" }
            ].map((item, index) => (
              <div key={index} className={`relative flex items-center gap-8 mb-16 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-14 h-14 rounded-full bg-white border-4 border-primary/10 flex items-center justify-center z-10 shadow-md group hover:scale-110 transition-transform duration-300">
                  <span className="font-serif font-bold text-primary text-lg">{item.step}</span>
                </div>

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:text-left'}`}>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 p-10 bg-white rounded-3xl shadow-xl border border-primary/10 relative overflow-hidden" id="booking">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
            <h3 className="text-3xl font-serif mb-3 text-primary font-bold">💎 聖誕故事禮盒 (限量 10 組)</h3>
            <p className="text-lg mb-8 text-muted-foreground">這份禮物不只是「聖誕快樂」，而是「我懂你的獨一無二與值得！」</p>
            <Button 
              size="lg" 
              className="w-full md:w-auto rounded-full px-12 py-8 text-xl bg-primary hover:bg-primary/90 text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              onClick={() => window.open(BOOKING_URL, "_blank")}
            >
              立即預約這份限量禮物
            </Button>
          </div>
        </div>
      </Section>

      {/* Brand Story Section */}
      <Section background="muted" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('/images/story-bg.png')", backgroundSize: 'cover' }} />
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-script text-3xl block mb-4">Brand Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
              Tru-Mi 找金工<br/>
              <span className="text-2xl md:text-3xl italic text-primary/80 mt-3 block font-light">找回真實的自己 (True Me)</span>
            </h2>
            <div className="w-24 h-1 bg-primary/20 mx-auto rounded-full mb-10" />
            <div className="text-lg md:text-xl text-muted-foreground leading-relaxed space-y-6">
              <p>
                Tru-Mi 取自 <strong>True Me</strong> 的諧音，意指「真實的自己」。
              </p>
              <p>
                我們相信，首飾不應只是外在的裝飾，<br className="hidden md:block"/>
                而是收藏人生重要時刻回憶的容器。
              </p>
              <p className="text-primary font-medium text-2xl font-serif py-4">
                「傾聽，是設計的靈魂。」
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Designer Section */}
      <Section background="white" className="py-24 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            {/* Designer Image */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/images/designer-jessica.png" 
                  alt="Jewelry Designer Jessica" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="block font-script text-3xl mb-1">Jessica</span>
                  <span className="text-sm tracking-widest uppercase opacity-90">Lead Designer & Storyteller</span>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 rounded-full blur-2xl -z-10" />
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-primary/5 rounded-full blur-2xl -z-10" />
            </motion.div>

            {/* Designer Content */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <span className="text-secondary font-script text-2xl block">Meet the Designer</span>
              <h2 className="text-4xl font-serif text-foreground leading-tight">
                從谷底重生，<br/>
                用金工找回自己。
              </h2>
              <div className="w-16 h-1 bg-primary/20 rounded-full" />
              
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg text-justify">
                <p>
                  我是 Jessica，Tru-Mi 的首席設計師。
                </p>
                <p>
                  曾經，我同時失去了感情與事業，陷入人生的谷底。是透過從零開始學習金工與創作，在敲打與淬鍊的過程中，我才一步步把自己「找回來」。
                </p>
                <p>
                  正因為經歷過破碎與重建，我特別能同理客人的傷痛、迷惘與渴望。在過去的九年裡，我將這份同理心注入每一次的設計中，致力於將妳的故事，轉譯成獨一無二的信物，陪伴妳繼續前行。
                </p>
              </div>

              <div className="pt-6">
                <img src="/images/signature.png" alt="Jessica Signature" className="h-12 opacity-60" />
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section background="muted" className="py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-12">常見問題 Q&A</h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "聖誕節當天拿不到成品怎麼辦？", a: "禮盒（含憑證卡）保證於 12/25 前寄達。您送出的是「專屬信物」，收禮人可隨時啟動訂製流程。" },
              { q: "4-12 週的等待會不會太久？", a: "這是我們對品質的承諾。妳將全程參與設計與蠟模確認，將「等待」轉化為「期待」與「共同創作」。" },
              { q: "預算如果超過禮盒的基礎價怎麼辦？", a: "禮盒已包含所有設計與諮詢服務。若需升材質或額外鑲嵌寶石，只需補上價差即可。" },
              { q: "可以用長輩的舊珠寶進行改造嗎？", a: "當然可以。珠寶改造正是我們最擅長的服務之一，讓舊愛以嶄新的方式重生。" },
              { q: "如果收禮人不喜歡這款設計怎麼辦？", a: "這就是我們提供 1:1 蠟雕模型 的意義。正式製作前，我們提供兩次以上的確認與調整機會，確保最終成品零誤差。" }
            ].map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-muted/30 rounded-xl border-none px-6 shadow-sm data-[state=open]:bg-primary/5 transition-colors duration-300">
                <AccordionTrigger className="text-lg font-medium py-6 hover:text-primary transition-colors text-left">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-[#1a2e25] text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/story-bg.png')] opacity-5 mix-blend-overlay" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-serif mb-6 font-script text-secondary">Tru-Mi Jewelry</h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto leading-relaxed">
            每一件珠寶，都是一個故事的開始。<br/>
            讓我們為您轉譯生命中那些不可言說的感動。
          </p>
          <div className="w-12 h-1 bg-secondary/30 mx-auto mb-8 rounded-full" />
          <div className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} Tru-Mi Jewelry. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
