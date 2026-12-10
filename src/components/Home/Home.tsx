import { Download, GitHub, Gmail, Linkedin, Send } from "@/assets";
import { CodeTyping, type TerminalCommand } from "@/utils/CodeTyping";
import { m, type Variants } from "framer-motion";
import { FolderOpen } from "lucide-react";

const Home = () => {
  const heroContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.2,
      },
    },
  };

  const heroItem: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const code = [
    [
      { text: "const", className: "text-code-variables" },
      { text: " developer ", className: "text-code-name" },
      { text: "= ", className: "text-code-variables" },
      { text: "{", className: "text-code-keys" },
    ],
    [
      { text: "name", className: "text-code-props pl-4" },
      { text: ": ", className: "text-code-props" },
      { text: '"Gabriel Boff Raupp"', className: "text-code-string" },
      { text: ",", className: "text-code-props" },
    ],
    [
      { text: "role", className: "text-code-props pl-4" },
      { text: ": ", className: "text-code-props" },
      {
        text: '"Analista de Suporte @ Proxpect"',
        className: "text-code-string",
      },
      { text: ",", className: "text-code-props" },
    ],
    [
      { text: "location", className: "text-code-props pl-4" },
      { text: ": ", className: "text-code-props" },
      { text: '"Criciúma, SC"', className: "text-code-string" },
      { text: ",", className: "text-code-props" },
    ],
    [
      { text: "stack", className: "text-code-props pl-4" },
      { text: ": [", className: "text-code-arrays" },
      {
        text: '"React", "TypeScript", "NestJS"',
        className: "text-code-string",
      },
      { text: "]", className: "text-code-arrays" },
    ],
    [
      { text: "}", className: "text-code-keys" },
      { text: ";", className: "text-code-props" },
    ],
  ];

  const commands: TerminalCommand[] = [
    { command: "ls ./projetos", href: "#projetos" },
    { command: "cat experiencia.md", href: "#experiencia" },
    { command: "open curriculo.pdf", href: "/curriculo-gabriel-boff-raupp.pdf", download: true },
    { command: "ping gabriel --contato", href: "#contato" },
  ];

  const buttons = [
    {
      text: "PROJETOS",
      link: "#projetos",
      icon: <FolderOpen className="h-5 w-5" />,
    },
    {
      text: "CONTATO",
      link: "#contato",
      icon: <Send className="h-5 w-5" />,
    },
    {
      text: "CURRÍCULO",
      link: "/curriculo-gabriel-boff-raupp.pdf",
      download: true,
      icon: <Download className="h-5 w-5" />,
    },
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-8 h-8" />,
      label: "LinkedIn",
      link: "https://linkedin.com/in/gabrielboffr",
      animationDelay: "0s",
    },
    {
      icon: <GitHub className="w-8 h-8" />,
      label: "GitHub",
      link: "https://github.com/gabrielboffr",
      animationDelay: "0.15s",
    },
    {
      icon: <Gmail className="w-8 h-8" />,
      label: "Email",
      link: "mailto:gabrielbraupp@gmail.com",
      animationDelay: "0.3s",
    },
  ];

  return (
    <m.section
      variants={heroContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-8 bg-transparent px-4 mt-16 lg:mt-0 mb-16 text-slate-100 sm:px-6 md:px-10 lg:h-screen lg:w-5/6 lg:flex-row lg:gap-12"
    >
      <div className="order-2 flex w-full flex-col gap-2 lg:order-1 lg:flex-1">
        <div className="w-fit rounded-2xl border border-blue-500/50 bg-transparent px-4 py-1.5 text-nowrap text-xs font-semibold tracking-widest lg:tracking-[0.2rem] text-primary-soft shadow-glow mx-auto sm:mx-0">
          BEM-VINDO AO MEU PORTFÓLIO
        </div>
        <m.h1
          variants={heroItem}
          initial="hidden"
          animate="visible"
          className="mb-3 text-4xl font-extrabold sm:text-5xl lg:mb-4 lg:text-7xl"
        >
          Construindo{" "}
          <m.span
            className="bg-clip-text bg-linear-to-r from-blue-400 to-blue-900 text-transparent"
            variants={heroItem}
            initial="hidden"
            animate="visible"
          >
            Experiências Digitais
          </m.span>
        </m.h1>
        <div className="flex w-full flex-col gap-4 lg:w-10/12">
          <p className="text-base font-medium text-white text-shadow-2xs sm:text-lg lg:text-xl">
            Eu sou Gabriel Boff: analista de suporte na Proxpect, estudante de
            Engenharia de Software e desenvolvedor full stack. Construo
            interfaces e integrações com foco em performance, usabilidade e
            código limpo.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {socialLinks.map((item, i) => (
              <a
                className="social-wave rounded-2xl border border-border bg-surface/80 p-2 duration-300 hover:scale-110"
                href={item.link}
                aria-label={item.label}
                title={item.label}
                {...(item.link.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                style={{ animationDelay: item.animationDelay }}
                key={i}
              >
                {item.icon}
              </a>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3">
            {buttons.map((button, i) => (
              <m.a
                whileHover={{
                  scale: 1.05,
                  color: "white",
                  fontWeight: "medium",
                }}
                whileTap={{ scale: 0.85 }}
                className={`w-full rounded-xl p-3 text-center text-sm tracking-[0.14rem] duration-200 sm:text-xs sm:tracking-wider ${
                  i === 0
                    ? "bg-indigo-500 text-white shadow-glow-strong"
                    : "border border-indigo-400/40 bg-indigo-500/10 text-code-props"
                }`}
                href={button.link}
                download={button.download ? "" : undefined}
                key={i}
              >
                <div className="flex items-center justify-center gap-2">
                  {button.text}
                  {button.icon}
                </div>
              </m.a>
            ))}
          </div>
        </div>
      </div>
      <div className="order-1 w-full lg:order-2 lg:flex-1">
        <CodeTyping code={code} commands={commands} />
      </div>
    </m.section>
  );
};

export default Home;
