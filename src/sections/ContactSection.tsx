import { useState, useRef, useEffect } from 'react';
import TerminalWindow from '../components/TerminalWindow';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { trackClick } from '../utils/analytics';

interface Command {
  input: string;
  output: string[];
  type: 'success' | 'error' | 'info';
}

const ContactSection = () => {
  const { data } = usePortfolioData();
  const contact = data.contact;
  const availableCommands = contact.terminalCommands;

  const [commands, setCommands] = useState<Command[]>([
    {
      input: '',
      output: [
        '╔══════════════════════════════════════════════════════════════╗',
        '║     CYBER SECURITY TERMINAL v9.9 - Interactive Console       ║',
        '╠══════════════════════════════════════════════════════════════╣',
        '║  Type "help" to see available commands                       ║',
        '║  Type "contact" for direct contact information               ║',
        '║  Type "download" to get CV (PDF)                             ║',
        '║  Type "status" to check availability                         ║',
        '╚══════════════════════���═══════════════════════════════════════╝',
        '',
      ],
      type: 'info',
    },
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commands]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cmd = input.toLowerCase().trim();

    if (cmd === 'clear') {
      setCommands([]);
      setInput('');
      return;
    }

    const commandData = availableCommands[cmd];

    if (commandData) {
      setCommands(prev => [...prev, {
        input: cmd,
        output: commandData.output,
        type: commandData.type,
      }]);
    } else if (cmd) {
      setCommands(prev => [...prev, {
        input: cmd,
        output: [
          `Command not recognized: "${cmd}"`,
          'Type "help" to see available commands.',
        ],
        type: 'error',
      }]);
    }

    setInput('');
  };

  const getOutputColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-[#00ff41]';
      case 'error': return 'text-[#ff0040]';
      case 'info': return 'text-[#00ffff]';
      default: return 'text-[#00ff41]';
    }
  };

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block border border-[#00ff41]/50 px-4 py-2 mb-4 bg-[#00ff41]/5">
            <span className="text-[#00ff41] font-mono text-sm">MODULE_06: CONTACT_TERMINAL</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#00ff41] neon-glow mb-4">
            GET IN TOUCH
          </h2>
          <p className="text-[#00ff41]/70 text-lg font-mono">
            Use the interactive terminal to access contact information or
            type commands to learn more about my profile.
          </p>
        </div>

        {/* Terminal */}
        <TerminalWindow
          title="visitor@marcio-mendes:~$"
          className="min-h-[500px]"
        >
          <div
            ref={terminalRef}
            className="h-[400px] overflow-y-auto font-mono text-sm space-y-4"
          >
            {commands.map((cmd, index) => (
              <div key={index}>
                {cmd.input && (
                  <div className="flex items-center gap-2 text-[#00ff41]/50">
                    <span>visitor@marcio-mendes:~$</span>
                    <span className="text-[#00ff41]">{cmd.input}</span>
                  </div>
                )}
                <div className={getOutputColor(cmd.type)}>
                  {cmd.output.map((line, lineIndex) => (
                    <div key={lineIndex} className="whitespace-pre">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Input Line */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <span className="text-[#00ff41]/50">visitor@marcio-mendes:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-[#00ff41] font-mono"
                placeholder="Type a command..."
              />
              <span className="cursor-blink text-[#00ff41]">_</span>
            </form>
          </div>
        </TerminalWindow>

        {/* Quick Commands */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {Object.keys(availableCommands).filter(k => k !== 'clear').map((cmd) => (
            <button
              key={cmd}
              onClick={() => {
                setInput(cmd);
                inputRef.current?.focus();
              }}
              className="px-4 py-2 border border-[#00ff41]/30 text-[#00ff41]/60
                         hover:border-[#00ff41] hover:text-[#00ff41] text-sm font-mono
                         transition-all duration-300"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Direct Contact Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <a
            href={`mailto:${contact.email}`}
            onClick={() => trackClick('email_click', 'Contact - Email')}
            className="p-5 border border-[#00ff41]/30 bg-[#00ff41]/5 rounded-lg text-center
                       hover:border-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          >
            <div className="text-2xl mb-2">📧</div>
            <div className="text-[#00ff41] font-bold text-sm">EMAIL</div>
            <div className="text-[#00ff41]/60 text-xs mt-1">{contact.email}</div>
          </a>

          <a
            href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick('whatsapp_click', 'Contact - WhatsApp')}
            className="p-5 border border-[#25d366]/30 bg-[#25d366]/5 rounded-lg text-center
                       hover:border-[#25d366] hover:bg-[#25d366]/10 transition-all"
          >
            <div className="text-2xl mb-2">💬</div>
            <div className="text-[#25d366] font-bold text-sm">WHATSAPP</div>
            <div className="text-[#00ff41]/60 text-xs mt-1">{contact.phone}</div>
          </a>

          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick('linkedin_click', 'Contact - LinkedIn')}
            className="p-5 border border-[#00ffff]/30 bg-[#00ffff]/5 rounded-lg text-center
                       hover:border-[#00ffff] hover:bg-[#00ffff]/10 transition-all"
          >
            <div className="text-2xl mb-2">💼</div>
            <div className="text-[#00ffff] font-bold text-sm">LINKEDIN</div>
            <div className="text-[#00ff41]/60 text-xs mt-1">{contact.linkedinHandle}</div>
          </a>

          <a
            href={contact.cvPath}
            download={contact.cvDownloadName}
            onClick={() => trackClick('cv_download', 'Contact - Download CV')}
            className="p-5 border border-[#ffff00]/30 bg-[#ffff00]/5 rounded-lg text-center
                       hover:border-[#ffff00] hover:bg-[#ffff00]/10 transition-all group"
          >
            <div className="text-2xl mb-2 group-hover:animate-bounce">📄</div>
            <div className="text-[#ffff00] font-bold text-sm">DOWNLOAD CV</div>
            <div className="text-[#00ff41]/60 text-xs mt-1">PDF Format</div>
          </a>

          <div className="p-5 border border-[#ff00ff]/30 bg-[#ff00ff]/5 rounded-lg text-center">
            <div className="text-2xl mb-2">📍</div>
            <div className="text-[#ff00ff] font-bold text-sm">LOCATION</div>
            <div className="text-[#00ff41]/60 text-xs mt-1">{contact.location}<br />Remote Ready</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
