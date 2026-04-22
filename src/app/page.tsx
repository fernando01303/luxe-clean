"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import { QuickQuoteForm } from "@/components/QuickQuoteForm"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { CheckCircle2, Droplets, Wind, Sparkles, Star, ChevronRight } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 border-white/20">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-bold text-2xl tracking-tighter text-primary">
            Luxe<span className="text-primary/50">Clean</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-foreground/80">
            <a href="#servicos" className="hover:text-primary transition-colors hover:-translate-y-0.5 inline-block">Serviços</a>
            <a href="#diferenciais" className="hover:text-primary transition-colors hover:-translate-y-0.5 inline-block">Diferenciais</a>
            <a href="#depoimentos" className="hover:text-primary transition-colors hover:-translate-y-0.5 inline-block">Depoimentos</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 relative overflow-hidden flex items-center min-h-[90vh]">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-success/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
        </div>
        
        <div className="container mx-auto relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-medium mb-6 border border-primary/10">
              <Sparkles className="w-4 h-4" />
              <span>O Padrão Ouro em Limpeza de Estofados</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-primary leading-[1.1] mb-6">
              Renove Seus Ambientes com a Nossa Higienização Premium.
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 mb-8 leading-relaxed max-w-xl">
              Remoção profunda de ácaros, manchas e odores. Utilizamos produtos biodegradáveis e técnicas avançadas para prolongar a vida útil do seu tapete e sofá.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-foreground/80">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-success" /> Atendimento Domiciliar</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-success" /> Secagem Rápida</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-success" /> Sustentável</span>
            </div>
          </motion.div>

          <div className="lg:justify-self-end w-full">
            <QuickQuoteForm />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-border/50 bg-primary/5">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm font-medium text-foreground/50 mb-8 uppercase tracking-widest">Confiança atestada por centenas de clientes e parceiros</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-bold font-serif opacity-70">HOTEL RITZ</div>
            <div className="text-xl font-bold tracking-widest opacity-80">Lumina Co.</div>
            <div className="text-2xl font-black italic opacity-70">VANGUARD</div>
            <div className="text-xl font-medium font-mono border-2 border-current px-2">ESTÚDIO 42</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-4">Serviços Especializados</h2>
            <p className="text-foreground/70 text-lg">Nossa tecnologia de extração profunda garante a renovação visual e a higienização completa das fibras.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4 border border-primary/10">
                  <Wind className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Tapetes Finos</CardTitle>
                <CardDescription>Tratamento delicado para persas, orientais e sintéticos. Preserva as cores e as texturas originais das peças.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4 border border-primary/10">
                  <Droplets className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Sofás e Estofados</CardTitle>
                <CardDescription>Limpeza profunda que remove sujeira incrustada, líquidos secos e odores desagradáveis sem danificar o tecido.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4 border border-primary/10">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Colchões</CardTitle>
                <CardDescription>Higienização intensa com foco na eliminação de ácaros e pele morta para melhorar sua saúde respiratória.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mb-4 border border-success/20">
                  <CheckCircle2 className="w-6 h-6 text-success" />
                </div>
                <CardTitle>Impermeabilização</CardTitle>
                <CardDescription>Evita manchas criando uma blindagem invisível que repele líquidos e prolonga drasticamente a vida do tecido.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section id="diferenciais" className="py-24 px-6 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Por que escolher o Padrão LuxeClean?</h2>
            <p className="text-primary-foreground/70 text-lg mb-8">
              Acreditamos que a limpeza não deve se basear apenas no aspecto visual. Nosso processo é científico, focado na verdadeira sanitização.
            </p>
            <div className="space-y-6">
              {[
                "Equipe uniformizada, discreta e altamente treinada.",
                "Produtos totalmente biodegradáveis, seguros para pets e crianças.",
                "Equipamentos de alta sucção com secagem rápida do estofado."
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-success shrink-0" />
                  <p className="text-primary-foreground/90 font-medium text-lg text-balance">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square w-full max-w-md mx-auto md:mr-0 rounded-3xl overflow-hidden glass border-white/10 p-8 flex flex-col justify-center items-center text-center">
             <Sparkles className="w-24 h-24 mb-6 text-primary-foreground/40" />
             <h3 className="text-2xl font-bold mb-2">Garantia Absoluta</h3>
             <p className="text-primary-foreground/60">Se não ficar plenamente satisfeito com o resultado nos primeiros 7 dias, nós refazemos o serviço sem custo adicional.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-24 px-6 bg-white/50">
        <div className="container mx-auto">
           <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-4">Experiência de Nossos Clientes</h2>
            <p className="text-foreground/70">O que dizem as pessoas e empresas que já confiam em nossa equipe.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "O sofá da minha sala de estar parecia manchado sem solução. A equipe foi impecável, muito educada, e o tecido está parecendo novo.",
                author: "Mariana Silva",
                role: "Arquiteta"
              },
              {
                text: "Serviço rápido, silencioso e muito profissional. Gostei especialmente de usarem produtos sem cheiro residual, perfeito para as crianças.",
                author: "Ricardo Gomes",
                role: "Empresário"
              },
              {
                text: "Os tapetes persas da nossa recepção voltaram a ter aquele brilho profundo de quando foram comprados. Recomendo de olhos fechados.",
                author: "Hotel Boutique SP",
                role: "Cliente Corporativo"
              }
            ].map((t, index) => (
               <Card key={index} className="bg-white border-border/40 hover:border-black/10">
                <CardContent className="pt-8">
                  <div className="flex gap-1 text-yellow-500 mb-6">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-foreground/80 mb-8 italic text-balance font-serif">"{t.text}"</p>
                  <div>
                    <p className="font-bold tracking-tight text-primary">{t.author}</p>
                    <p className="text-sm text-muted-foreground uppercase tracking-widest mt-1">{t.role}</p>
                  </div>
                </CardContent>
               </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background/60 py-16 px-6">
        <div className="container mx-auto grid md:grid-cols-3 gap-12 border-b border-background/10 pb-12 mb-8">
          <div>
             <div className="font-bold text-3xl tracking-tighter text-background mb-4">
              Luxe<span className="text-background/50">Clean</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed">A nova referência em higienização premium, focada na preservação rigorosa do seu patrimônio e bem-estar.</p>
          </div>
          <div>
            <p className="text-background font-semibold mb-6 tracking-wide">CONTATO</p>
            <ul className="space-y-3 text-sm">
              <li>✉ contato@luxeclean.com.br</li>
              <li>☎ (11) 99999-9999</li>
              <li>📍 São Paulo, SP</li>
            </ul>
          </div>
          <div>
             <p className="text-background font-semibold mb-6 tracking-wide">Navegação Rápida</p>
            <ul className="space-y-3 text-sm">
              <li><a href="#servicos" className="hover:text-background transition-colors">Nossos Serviços</a></li>
              <li><a href="#diferenciais" className="hover:text-background transition-colors">O Padrão Luxe</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Termos Privados</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto text-sm text-center font-medium">
          &copy; {new Date().getFullYear()} Luxe Clean. O Padrão Ouro de Serviços.
        </div>
      </footer>
    </main>
  )
}
