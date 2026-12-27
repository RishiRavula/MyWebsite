import * as bin from './index';
import config from '../../../config.json';

const escapeHtml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const help = async (): Promise<string> => {
  const commands = Object.keys(bin).sort().join('  ');
  return `Available commands:\n\n${commands}\n\nShortcuts: [tab] autocomplete · [ctrl+l] / clear\nTip: tap any command button below on mobile.`;
};

export const about = async (): Promise<string> => {
  return `${config.name} — AI Research Software Engineer @ Google Cloud Security (New York, NY).
Previously Software Engineer at Coinbase and Capital One. Duke ECE & CS alum.

Try 'research', 'experience', 'projects', 'sumfetch', or 'resume'.`;
};

export const research = async (): Promise<string> => {
  return `Research & Engineering Focus (Google Cloud Security):
- Fine-tuning LLMs and small language models for security reasoning
- Token-efficient input representations and prompt caching strategies
- Leakage-free evaluation suites and reproducible benchmarks
- Observable, fault-tolerant production architectures for multi-step agents`;
};

export const experience = async (): Promise<string> => {
  return `Google — AI Research Software Engineer, Cloud Security
  Applied AI research across security fine-tuning, token-efficient inputs,
  leakage-free evals, and production LLM/SLM agentic systems.

Coinbase — Software Engineer, Payment Platform
  • Architected 40+ per-service LLM agents (-75% triage time, 100+ features shipped)
  • Built code-intelligence index across 2,700+ repos for 3,000+ engineers
  • Founded Paygent (agent onboarding: 2 weeks -> 2 days)
  • Built CBGuard circuit-breaker & observability layer (-72% agent failures)

Capital One — Senior Associate Software Engineer
  • MCP-based LLM monitoring agents for production observability
  • DynamoDB APIs handling 60K+ QPS across 400+ datasets ($1M+ monetization)
  • Automated disaster-recovery data loading (-90% recovery time)
  • 1st of 700 in Enterprise Hackathon (RAG Slack/VSCode agent for 30,000+ users)

Natter — Software Engineer
  • Event-driven video infrastructure for 10,000+ concurrent users
  • Fine-tuned open-source LLMs for matching (+40% engagement)

Tuned — Software Engineering Intern
  • Low-latency trading alert routing (85% success rate, 1M+ trades, $6B+ volume)`;
};

export const projects = async (): Promise<string> => {
  return `Selected Work:
• <u><a href="https://github.com/RishiRavula/AI-Celebrity" target="_blank" rel="noopener noreferrer">AI Celebrity Replica</a></u> — Fine-tuned Phi-3 & Mistral 8B + RAG + LangFuse on AWS (99.9% uptime, +40% accuracy). Acquired for six figures by Sensay.
• Promptful.ai — Go & TypeScript workbench for multi-LLM evals and local Hugging Face / TRL fine-tuning.
• <u><a href="https://github.com/RishiRavula/RustBoy" target="_blank" rel="noopener noreferrer">RustBoy</a></u> — Game Boy emulator written from scratch in Rust.
• <u><a href="https://github.com/RishiRavula/Graphics-Engine" target="_blank" rel="noopener noreferrer">Graphics Engine</a></u> & <u><a href="https://github.com/RishiRavula/5-Stage-Pipelined-Processor" target="_blank" rel="noopener noreferrer">5-Stage Pipelined Processor</a></u> — C++ renderer & 32-bit Verilog CPU.`;
};

export const resume = async (): Promise<string> => {
  return `Resume PDF: <u><a href="${config.resume_url}" target="_blank" rel="noopener noreferrer">${config.resume_url}</a></u>`;
};

export const email = async (): Promise<string> => {
  return `Email: <u><a href="mailto:${config.email}">${config.email}</a></u>`;
};

export const github = async (): Promise<string> => {
  const url = `https://github.com/${config.social.github}`;
  return `GitHub: <u><a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a></u>`;
};

export const linkedin = async (): Promise<string> => {
  const url = `https://www.linkedin.com/in/${config.social.linkedin}/`;
  return `LinkedIn: <u><a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a></u>`;
};

export const bing = async (): Promise<string> => {
  return `Wow, really? You actually use Bing? Leave.`;
};

export const echo = async (args: string[]): Promise<string> => {
  return escapeHtml(args.join(' '));
};

export const whoami = async (): Promise<string> => {
  return `${config.ps1_username}`;
};

export const ls = async (): Promise<string> => {
  return `research/\nexperience/\nprojects/\nresume.pdf`;
};

export const cd = async (): Promise<string> => {
  return `unfortunately, i cannot afford more directories.
if you want to help, you can zelle me @ 'rishi.ravula@gmail.com!'.`;
};

export const date = async (): Promise<string> => {
  return new Date().toString();
};

export const nvim = async (): Promise<string> => {
  return `'nvim'? too fancy. why not 'emacs'?`;
};

export const emacs = async (): Promise<string> => {
  return `'emacs'? too fancy. why not 'nvim'?`;
};

export const sudo = async (): Promise<string> => {
  return `Permission denied: with little power comes... no responsibility? <u><a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer">click here for root</a></u>`;
};

export const banner = (): string => {
  return `<div class="sm:hidden mb-2"><div class="text-lg font-bold text-light-yellow dark:text-dark-yellow">Hi! I'm Rishi Ravula</div><div class="text-xs text-light-gray dark:text-dark-gray">AI Research Software Engineer @ Google Cloud Security · NYC</div></div><pre class="hidden sm:block text-xs md:text-sm leading-tight overflow-x-auto">
 █████   █████                     ███
░░███   ░░███                     ░███
 ░███    ░███   ██████  █████ ████░███
 ░███████████  ███░░███░░███ ░███ ░███
 ░███░░░░░███ ░███████  ░███ ░███ ░███
 ░███    ░███ ░███░░░   ░███ ░███ ░░░
 █████   █████░░██████  ░░███████  ███
░░░░░   ░░░░░  ░░░░░░    ░░░░░███ ░░░
                         ███ ░███
                        ░░██████
                         ░░░░░░
 █████                    ███████████    ███          █████       ███        █████
░░███                    ░░███░░░░░███  ░░░          ░░███       ░░░        ░░░███
 ░███  █████████████      ░███    ░███  ████   █████  ░███████   ████     ██  ░███
 ░███ ░░███░░███░░███     ░██████████  ░░███  ███░░   ░███░░███ ░░███    ░░   ░███
 ░███  ░███ ░███ ░███     ░███░░░░░███  ░███ ░░█████  ░███ ░███  ░███         ░███
 ░███  ░███ ░███ ░███     ░███    ░███  ░███  ░░░░███ ░███ ░███  ░███         ░███
 █████ █████░███ █████    █████   █████ █████ ██████  ████ █████ █████    ██ █████
░░░░░ ░░░░░ ░░░ ░░░░░    ░░░░░   ░░░░░ ░░░░░ ░░░░░░  ░░░░ ░░░░░ ░░░░░    ░░ ░░░░░
</pre>Type 'help' or tap a command below. Try 'sumfetch', 'research', 'experience', or 'projects'.`;
};
