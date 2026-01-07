import React, { useState, useRef, useEffect } from 'react';
import { Theme, HistoryItem } from '../types';
import { ASCII_HEADER } from '../utils/ascii';
import Typewriter from './Typewriter';

interface TerminalProps {
  theme: Theme;
  toggleTheme: () => void;
  setMatrixMode: (active: boolean) => void;
  matrixMode: boolean;
  setPongMode: (active: boolean) => void;
}

const Terminal: React.FC<TerminalProps> = ({ theme, toggleTheme, setMatrixMode, matrixMode, setPongMode }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: 'init', type: 'output', content: ASCII_HEADER, isHtml: false },
    { id: 'welcome', type: 'output', content: "Sistema inicializado... v2.0.\nDigite 'ajuda' para começar ou 'tudo' para carregar os dados completos.", isHtml: false }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Dynamic Theme Styling
  const getThemeClasses = () => {
    switch (theme) {
      case Theme.CYBER: return 'text-cyber-text text-glow-cyber';
      case Theme.MATRIX: return 'text-matrix-text text-glow-matrix';
      case Theme.AMBER: return 'text-amber-text text-glow-amber';
      case Theme.DRACULA: return 'text-dracula-text text-glow-dracula';
      default: return 'text-cyber-text text-glow-cyber';
    }
  };

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Keep focus on input
  useEffect(() => {
    const handleGlobalClick = () => focusInput();
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleCommand = async (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    
    // Add User Input to history
    const inputEntry: HistoryItem = {
      id: Date.now().toString() + '-input',
      type: 'input',
      content: cmd,
    };

    let outputEntries: HistoryItem[] = [];
    let isClear = false;

    // Helper for creating entries
    const createEntry = (content: React.ReactNode, isHtml = true): HistoryItem => ({
        id: Date.now().toString() + Math.random().toString(),
        type: 'output',
        isHtml,
        content
    });

    // --- ÁREA DE EDIÇÃO (MOCKUPS) ---
    // Preencha as funções abaixo com seus dados reais

    const getAbout = () => (
        <div className="flex flex-col gap-2 border-l-2 border-current pl-4 my-2 opacity-90">
            <div><span className="opacity-50 inline-block w-24">Nome:</span> Matheus Silveira Versa</div>
            <div><span className="opacity-50 inline-block w-24">Cargo:</span> Estagiário de TI</div>
            <div><span className="opacity-50 inline-block w-24">Local:</span> Passo Fundo - RS</div>
            <div className="mt-2 opacity-80 max-w-2xl">
                Estagiário de TI apaixonado por tecnologia e inovação. Com foco em Desenvolvimento Front-end, Análise de Dados (Power BI, SQL) e Python, busco unir criatividade e lógica através do "Vibe Coding" para criar soluções eficientes e impactantes.
            </div>
        </div>
    );

    const getSkills = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
            <div>
                <div className="border-b border-current opacity-70 mb-2 pb-1 font-bold">Front-end</div>
                <div className="grid grid-cols-[120px_1fr] gap-2">
                    {/* Habilidade 1 */}
                    <span className="opacity-80">React/TS</span>
                    <div className="flex items-center"><div className="h-2 bg-current w-[90%] opacity-80"></div></div>
                    
                    {/* Habilidade 2 */}
                    <span className="opacity-80">HTML/CSS</span>
                    <div className="flex items-center"><div className="h-2 bg-current w-[95%] opacity-80"></div></div>
                    
                    {/* Habilidade 3 */}
                    <span className="opacity-80">JavaScript</span>
                    <div className="flex items-center"><div className="h-2 bg-current w-[85%] opacity-80"></div></div>
                </div>
            </div>
            <div>
                <div className="border-b border-current opacity-70 mb-2 pb-1 font-bold">Dados & Tech</div>
                <div className="grid grid-cols-[120px_1fr] gap-2">
                    {/* Habilidade 4 */}
                    <span className="opacity-80">Power BI/SQL</span>
                    <div className="flex items-center"><div className="h-2 bg-current w-[85%] opacity-80"></div></div>
                    
                    {/* Habilidade 5 */}
                    <span className="opacity-80">Python</span>
                    <div className="flex items-center"><div className="h-2 bg-current w-[80%] opacity-80"></div></div>
                    
                    {/* Habilidade 6 */}
                    <span className="opacity-80">Vibe Coding</span>
                    <div className="flex items-center"><div className="h-2 bg-current w-[100%] opacity-80"></div></div>
                </div>
            </div>
        </div>
    );

    const getExperience = () => (
        <div className="flex flex-col gap-6 my-2">
            {/* Experiência 1 */}
            <div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                    <span className="font-bold text-lg">[CARGO ATUAL/RECENTE]</span>
                    <span className="opacity-60 text-sm">[ANO] - Presente</span>
                </div>
                <div className="opacity-75 mb-1">[NOME DA EMPRESA]</div>
                <ul className="list-disc pl-5 opacity-80 text-sm space-y-1">
                    <li>[Conquista ou responsabilidade importante 1]</li>
                    <li>[Conquista ou responsabilidade importante 2]</li>
                    <li>[Conquista ou responsabilidade importante 3]</li>
                </ul>
            </div>
            
            {/* Experiência 2 */}
            <div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                    <span className="font-bold text-lg">[CARGO ANTERIOR]</span>
                    <span className="opacity-60 text-sm">[ANO INICIO] - [ANO FIM]</span>
                </div>
                <div className="opacity-75 mb-1">[NOME DA EMPRESA ANTERIOR]</div>
                <ul className="list-disc pl-5 opacity-80 text-sm space-y-1">
                    <li>[Conquista ou responsabilidade importante 1]</li>
                    <li>[Conquista ou responsabilidade importante 2]</li>
                </ul>
            </div>
        </div>
    );

    const getProjects = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
            {/* Projeto 1 */}
            <div className="border border-current p-4 bg-black/20 hover:bg-white/5 transition-colors group">
                <a href="#" className="block h-full">
                    <div className="font-bold text-lg underline group-hover:no-underline mb-2">[NOME DO PROJETO 1]</div>
                    <p className="opacity-70 text-sm mb-3">[Descrição curta do projeto. O que ele faz e qual problema resolve.]</p>
                    <div className="text-xs opacity-50 font-bold">STACK: [Tech 1] • [Tech 2]</div>
                </a>
            </div>
            
            {/* Projeto 2 */}
            <div className="border border-current p-4 bg-black/20 hover:bg-white/5 transition-colors group">
                <a href="#" className="block h-full">
                    <div className="font-bold text-lg underline group-hover:no-underline mb-2">[NOME DO PROJETO 2]</div>
                    <p className="opacity-70 text-sm mb-3">[Descrição curta do projeto. O que ele faz e qual problema resolve.]</p>
                    <div className="text-xs opacity-50 font-bold">STACK: [Tech 3] • [Tech 4]</div>
                </a>
            </div>
            
            {/* Projeto 3 */}
            <div className="border border-current p-4 bg-black/20 hover:bg-white/5 transition-colors group">
                <a href="#" className="block h-full">
                    <div className="font-bold text-lg underline group-hover:no-underline mb-2">[NOME DO PROJETO 3]</div>
                    <p className="opacity-70 text-sm mb-3">[Descrição curta do projeto. O que ele faz e qual problema resolve.]</p>
                    <div className="text-xs opacity-50 font-bold">STACK: [Tech 5] • [Tech 6]</div>
                </a>
            </div>
        </div>
    );

    const getContact = () => (
        <div className="flex flex-col gap-2 my-2">
            <p className="mb-2">Entre em contato através dos canais abaixo:</p>
            <div className="grid grid-cols-[100px_1fr] gap-2">
                <span className="opacity-50">E-mail:</span> 
                <a href="mailto:matheussilveiraversa@gmail.com" className="underline hover:no-underline">matheussilveiraversa@gmail.com</a>
                
                <span className="opacity-50">GitHub:</span>
                <a href="https://github.com/SEU-USER" target="_blank" rel="noreferrer" className="underline hover:no-underline">github.com/[SEU-USER]</a>
                
                <span className="opacity-50">LinkedIn:</span>
                <a href="https://linkedin.com/in/SEU-USER" target="_blank" rel="noreferrer" className="underline hover:no-underline">linkedin.com/in/[SEU-USER]</a>
                
                <span className="opacity-50">Social:</span>
                <a href="#" target="_blank" rel="noreferrer" className="underline hover:no-underline">@[SEU-ARROBA]</a>
            </div>
        </div>
    );

    // --- FIM DA ÁREA DE EDIÇÃO ---

    const getAsciiCoffee = () => `
      (  )   (   )  )
       ) (   )  (  (
       ( )  (    ) )
       _____________
      <_____________> ___
      |             |/ _ \\
      |  COFFEE     | | | |
      |   IS        | |_| |
      |  LIFE       |\\___/
      \\_____________/__
    `;

    // Command Parser
    switch (cleanCmd) {
      case 'help':
      case 'ajuda':
        outputEntries.push(createEntry(
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 mb-2">
              <div>
                  <div className="text-lg font-bold mb-2 border-b border-current opacity-75 pb-1">Perfil</div>
                  <div className="grid grid-cols-[100px_1fr] gap-1">
                      <span className="opacity-75">sobre</span><span>Quem sou eu?</span>
                      <span className="opacity-75">habilidades</span><span>Stack Tecnológico</span>
                      <span className="opacity-75">experiencia</span><span>Histórico Profissional</span>
                      <span className="opacity-75">projetos</span><span>Meus trabalhos</span>
                      <span className="opacity-75">contato</span><span>Fale comigo</span>
                  </div>
              </div>
              <div>
                  <div className="text-lg font-bold mb-2 border-b border-current opacity-75 pb-1">Sistema</div>
                  <div className="grid grid-cols-[100px_1fr] gap-1">
                      <span className="opacity-75">tema</span><span>Alternar estilo (Cyber, Matrix, Amber, Dracula)</span>
                      <span className="opacity-75">limpar</span><span>Limpar tela</span>
                      <span className="opacity-75">tudo</span><span>Mostrar tudo</span>
                      <span className="opacity-75">ajuda</span><span>Listar comandos</span>
                  </div>
              </div>
          </div>
        ));
        break;
      case 'about':
      case 'sobre':
        outputEntries.push(createEntry(getAbout()));
        break;
      case 'skills':
      case 'habilidades':
        outputEntries.push(createEntry(getSkills()));
        break;
      case 'experience':
      case 'experiencia':
        outputEntries.push(createEntry(getExperience()));
        break;
      case 'projects':
      case 'projetos':
        outputEntries.push(createEntry(getProjects()));
        break;
      case 'contact':
      case 'contato':
        outputEntries.push(createEntry(getContact()));
        break;
      case 'all':
      case 'tudo':
        outputEntries.push(createEntry(<div className="opacity-50 mb-2">--- SOBRE ---</div>));
        outputEntries.push(createEntry(getAbout()));
        outputEntries.push(createEntry(<div className="opacity-50 mt-6 mb-2">--- HABILIDADES ---</div>));
        outputEntries.push(createEntry(getSkills()));
        outputEntries.push(createEntry(<div className="opacity-50 mt-6 mb-2">--- EXPERIÊNCIA ---</div>));
        outputEntries.push(createEntry(getExperience()));
        outputEntries.push(createEntry(<div className="opacity-50 mt-6 mb-2">--- PROJETOS ---</div>));
        outputEntries.push(createEntry(getProjects()));
        outputEntries.push(createEntry(<div className="opacity-50 mt-6 mb-2">--- CONTATO ---</div>));
        outputEntries.push(createEntry(getContact()));
        break;
      case 'theme':
      case 'tema':
        toggleTheme();
        outputEntries.push(createEntry(`Alterando configurações visuais...`, false));
        break;
      case 'clear':
      case 'limpar':
        isClear = true;
        break;
      
      // Easter Eggs & Secrets
      case 'pirulito123':
        outputEntries.push(createEntry(
           <div className="border border-current p-4 mt-2">
               <div className="text-xl font-bold mb-2">🔓 SISTEMA DE SEGURANÇA BURLADO 🔓</div>
               <p>Parabéns, você encontrou o menu secreto.</p>
               <br/>
               <div className="grid grid-cols-[100px_1fr] gap-1">
                   <span className="font-bold text-yellow-500">cafe</span><span>Pausa para o café</span>
                   <span className="font-bold text-yellow-500">42</span><span>A resposta fundamental</span>
                   <span className="font-bold text-yellow-500">linux</span><span>A verdade</span>
                   <span className="font-bold text-yellow-500">matrix</span><span>Entrar na Matrix</span>
                   <span className="font-bold text-yellow-500">pong</span><span>Jogar Pong</span>
               </div>
           </div>
        ));
        break;
      case 'cafe':
        outputEntries.push(createEntry(<pre className="text-xs md:text-sm leading-none">{getAsciiCoffee()}</pre>));
        break;
      case '42':
        outputEntries.push(createEntry("A Resposta para a Vida, o Universo e Tudo Mais."));
        break;
      case 'linux':
        outputEntries.push(createEntry("I use Arch btw."));
        break;
      case 'sudo':
        outputEntries.push(createEntry("Permissão negada: Você não é admin. Boa tentativa.", false));
        break;
      case 'matrix':
        setMatrixMode(true);
        outputEntries.push(createEntry("Acorde, Neo... Siga o coelho branco.", false));
        if(theme !== Theme.MATRIX) toggleTheme();
        break;
      case 'pong':
        setPongMode(true);
        outputEntries.push(createEntry("Iniciando Pong.exe...", false));
        break;
      case '':
        // Do nothing on empty enter
        break;
      default:
        outputEntries.push(createEntry(`Comando não encontrado: ${cmd}. Digite 'ajuda' para ver os comandos disponíveis.`, false));
    }

    if (isClear) {
        setHistory([]);
    } else {
        setHistory(prev => [...prev, inputEntry]);
        // Slight delay for "processing" feel
        setIsTyping(true);
        
        // Use a timeout to simulate processing time, but render all entries at once after the delay
        // to avoid jerky multiple updates if 'all' is called
        setTimeout(() => {
            if (outputEntries.length > 0) {
                setHistory(prev => [...prev, ...outputEntries]);
            }
            setIsTyping(false);
        }, 150);
    }
    
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isTyping) {
      handleCommand(input);
    }
  };

  return (
    <div className={`w-full max-w-4xl mx-auto p-4 md:p-8 font-mono text-lg md:text-xl leading-relaxed relative z-10 h-screen overflow-y-auto flex flex-col ${getThemeClasses()}`}>
        {/* Output History */}
        <div className="flex-1 pb-4">
            {history.map((item) => (
                <div key={item.id} className="mb-2 break-words whitespace-pre-wrap">
                    {item.type === 'input' ? (
                        <div className="flex items-center">
                            <span className="mr-2 opacity-70">visitante@dev:~$</span>
                            <span>{item.content}</span>
                        </div>
                    ) : (
                        <div className="opacity-90 pl-0 md:pl-4 border-l-2 border-transparent hover:border-current transition-colors duration-300">
                           {/* 
                               Only type simple text responses. 
                               Complex HTML components are rendered immediately for better UX.
                           */}
                           {item.id === history[history.length - 1].id && !matrixMode && typeof item.content === 'string' && !item.isHtml ? (
                               <Typewriter text={item.content as string} speed={5} />
                           ) : (
                               item.content
                           )}
                        </div>
                    )}
                </div>
            ))}
            
            {/* Active Input Line */}
            <div className="flex items-center relative mt-4">
                <span className="mr-2 text-current opacity-70">visitante@dev:~$</span>
                <span className="relative">
                    {input}
                    <span className="inline-block w-2.5 h-5 bg-current ml-1 align-middle animate-blink"></span>
                </span>
                
                {/* Hidden Input for Mobile/Desktop Capture */}
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-text"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                />
            </div>
            
            <div ref={endRef} />
        </div>
    </div>
  );
};

export default Terminal;