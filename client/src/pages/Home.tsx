import { useEffect, useRef } from 'react';
import { MessageCircle, Tv, Zap, Headphones, Smartphone, CheckCircle } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/5531990789311';

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="bg-black min-h-screen text-white antialiased selection:bg-red-600 selection:text-white">
      {/* Header Corrigido e Compacto */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-neutral-900 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-yellow-500 rounded flex items-center justify-center shadow-md">
              <span className="text-black font-black text-sm">J4</span>
            </div>
            <div>
              <h1 className="text-white text-base font-black tracking-wider leading-none">J4 STREAM</h1>
              <span className="text-[10px] text-yellow-500 font-bold tracking-tight">O MELHOR IPTV</span>
            </div>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3 py-2 rounded-md flex items-center gap-1.5 transition-all shadow-lg"
          >
            <MessageCircle size={14} />
            Fale Conosco
          </a>
        </div>
      </header>

      {/* Hero Section Otimizada com Botões Lado a Lado */}
      <section className="relative pt-28 pb-12 px-4 max-w-5xl mx-auto min-h-[85vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/10 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full relative z-10">
          {/* Conteúdo Esquerdo */}
          <div className="scroll-reveal lg:col-span-7 space-y-4 text-center lg:text-left">
            <span className="bg-neutral-900 border border-neutral-800 text-yellow-500 font-extrabold text-[11px] uppercase tracking-widest px-3 py-1 rounded-full inline-block">
              ⚡ Ultra Estabilidade 24/7
            </span>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Assista <span className="text-red-600">Tudo.</span> Sem Travamentos. <span className="text-yellow-500">Sem Culpa.</span>
            </h2>

            <p className="text-neutral-400 text-sm max-w-md mx-auto lg:mx-0">
              Mais de 5.000 canais em 4K, filmes e séries atualizados diariamente. Suporte humano que realmente resolve o seu problema.
            </p>

            {/* BOTÕES ALINHADOS LADO A LADO */}
            <div className="flex flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a 
                href={WHATSAPP_LINK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm px-5 py-3 rounded-md transition-all shadow-lg transform hover:scale-102 active:scale-98"
              >
                ⚡ TESTE GRÁTIS 6H
              </a>
              <a 
                href="#planos" 
                className="bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-300 font-bold text-xs sm:text-sm px-5 py-3 rounded-md transition-all"
              >
                VER PLANOS
              </a>
            </div>

            <div className="flex flex-row items-center justify-center lg:justify-start gap-4 pt-1 text-[11px] text-neutral-500 font-medium">
              <div className="flex items-center gap-1">
                <CheckCircle size={12} className="text-yellow-500" /> Sem Fidelidade
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle size={12} className="text-yellow-500" /> Liberação Imediata
              </div>
            </div>
          </div>

          {/* Imagem Direita (TV Menor) */}
          <div className="scroll-reveal lg:col-span-5 max-w-sm mx-auto w-full" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-yellow-500/10 rounded-xl blur-lg group-hover:opacity-75 transition-opacity"></div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663499107293/ZFbzmSrNdncMHiQS8brv9k/hero-streaming-tv-3QVQHTkN53dhnBTQg3Vyxg.webp"
                alt="J4 STREAM Interface"
                className="w-full rounded-xl shadow-2xl border border-neutral-800 relative z-10 max-h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Planos - Limpa e Focada */}
      <section id="planos" className="py-16 px-4 bg-gradient-to-b from-transparent to-neutral-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 scroll-reveal">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Escolha Seu Plano</h2>
            <p className="text-neutral-500 text-xs mt-1">O preço justo que cabe perfeitamente no seu bolso</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Plano 1 */}
            <div className="scroll-reveal bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300">
              <div>
                <h3 className="text-neutral-400 font-bold text-sm uppercase tracking-wider mb-1">Mensal</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-black text-white">R$ 25</span>
                  <span className="text-neutral-500 text-xs">/mês</span>
                </div>
                <ul className="space-y-2 text-xs text-neutral-300 border-t border-neutral-800/60 pt-3 mb-6">
                  <li className="flex items-center gap-2">✓ 5.000+ Canais 4K/HD</li>
                  <li className="flex items-center gap-2">✓ Guia de Programação (EPG)</li>
                  <li className="flex items-center gap-2">✓ Suporte via WhatsApp</li>
                </ul>
              </div>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs text-center block w-full py-2.5 rounded-md transition-all">
                Contratar Agora
              </a>
            </div>

            {/* Plano 2 - Destaque */}
            <div className="scroll-reveal bg-neutral-900 border-2 border-red-600 rounded-xl p-5 flex flex-col justify-between relative shadow-xl transform scale-102" style={{ animationDelay: '0.1s' }}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide">
                Mais Popular
              </div>
              <div>
                <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-1">Trimestral</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-black text-white">R$ 60</span>
                  <span className="text-neutral-400 text-xs font-semibold"> (R$ 20/mês)</span>
                </div>
                <ul className="space-y-2 text-xs text-neutral-200 border-t border-neutral-800/60 pt-3 mb-6">
                  <li className="flex items-center gap-2 font-semibold text-white">✓ Economia de 20%</li>
                  <li className="flex items-center gap-2">✓ Todos os Benefícios</li>
                  <li className="flex items-center gap-2">✓ Prioridade no Suporte</li>
                </ul>
              </div>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 text-white font-black text-xs text-center block w-full py-2.5 rounded-md transition-all shadow-md">
                Garantir Desconto
              </a>
            </div>

            {/* Plano 3 */}
            <div className="scroll-reveal bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300" style={{ animationDelay: '0.2s' }}>
              <div>
                <h3 className="text-neutral-400 font-bold text-sm uppercase tracking-wider mb-1">Anual</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-black text-white">R$ 240</span>
                  <span className="text-neutral-500 text-xs">/ano</span>
                </div>
                <ul className="space-y-2 text-xs text-neutral-300 border-t border-neutral-800/60 pt-3 mb-6">
                  <li className="flex items-center gap-2 font-semibold text-yellow-500">✓ Economia Máxima (40%)</li>
                  <li className="flex items-center gap-2">✓ Acesso VIP Completo</li>
                  <li className="flex items-center gap-2">✓ Suporte Prioritário</li>
                </ul>
              </div>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs text-center block w-full py-2.5 rounded-md transition-all">
                Contratar Anual
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Diferenciais Compacto */}
      <section className="py-12 px-4 bg-neutral-950/40 border-t border-neutral-900">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="scroll-reveal space-y-1">
            <div className="text-red-600 flex justify-center"><Tv size={24} /></div>
            <h4 className="text-white font-bold text-sm">4K Ultra HD</h4>
          </div>
          <div className="scroll-reveal space-y-1" style={{ animationDelay: '0.05s' }}>
            <div className="text-red-600 flex justify-center"><Zap size={24} /></div>
            <h4 className="text-white font-bold text-sm">Sem Travamentos</h4>
          </div>
          <div className="scroll-reveal space-y-1" style={{ animationDelay: '0.1s' }}>
            <div className="text-red-600 flex justify-center"><Headphones size={24} /></div>
            <h4 className="text-white font-bold text-sm">Suporte 24h</h4>
          </div>
          <div className="scroll-reveal space-y-1" style={{ animationDelay: '0.15s' }}>
            <div className="text-red-600 flex justify-center"><Smartphone size={24} /></div>
            <h4 className="text-white font-bold text-sm">Multi-Dispositivo</h4>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-14 px-4 bg-gradient-to-t from-red-600/5 to-transparent text-center">
        <div className="max-w-xl mx-auto scroll-reveal space-y-4">
          <h2 className="text-2xl font-black text-white">Pronto para a Melhor Experiência?</h2>
          <p className="text-neutral-400 text-xs max-w-sm mx-auto">
            Faça um teste de 6 horas totalmente gratuito, sem compromisso e sem precisar cadastrar cartão.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm px-6 py-3 rounded-md inline-block shadow-xl transform hover:scale-105 transition-all">
            ⚡ ATIVAR TESTE GRÁTIS AGORA
          </a>
        </div>
      </section>

      {/* Footer Mínimo */}
      <footer className="bg-black border-t border-neutral-900 py-6 px-4">
        <div className="max-w-5xl mx-auto text-center text-neutral-600 text-[11px] space-y-1">
          <p>&copy; 2026 J4 STREAM. Todos os direitos reservados.</p>
          <p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">
              WhatsApp Suporte: +55 31 99078-9311
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}