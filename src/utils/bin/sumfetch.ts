import config from '../../../config.json';

const sumfetch = async (): Promise<string> => {
  return `<div class="sm:hidden space-y-1"><div class="font-bold text-light-yellow dark:text-dark-yellow">${config.name}</div><div>AI Research Software Engineer @ Google Cloud Security · NYC</div><div>Prev. Coinbase, Capital One · Duke ECE &amp; CS</div><div class="text-light-gray dark:text-dark-gray">──────────</div><div>Resume: <u><a href="${config.resume_url}" target="_blank" rel="noopener noreferrer">Rishi_Ravula_Resume.pdf</a></u></div><div>GitHub: <u><a href="https://github.com/${config.social.github}" target="_blank" rel="noopener noreferrer">github.com/${config.social.github}</a></u></div><div>LinkedIn: <u><a href="https://linkedin.com/in/${config.social.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/${config.social.linkedin}</a></u></div><div>Email: <u><a href="mailto:${config.email}">${config.email}</a></u></div></div><pre class="hidden sm:block text-xs md:text-sm leading-tight overflow-x-auto">
           ▄▓▓▓▓▓▓▓▓▓▓▓▓▓▓▄                 sumfetch
        ▄▓▓▀ ▄▓▓▀▓▓▓▀▓▓▄ ▀▀▓▓▄              -----------
      ▓▓▀  ▄▓▀   ▐▓▓  ▀▓▓    ▓▓▄            ABOUT
    ▄▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓           ${config.name}
   ▓▓     ▓▓▓    ▐▓▓    ▐▓▓     ▓▓          AI Research SWE @ Google Cloud Security
▐▓▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▓       Prev. Coinbase, Capital One · Duke ECE/CS
▐▓                                 ▐▓       <u><a href="${config.resume_url}" target="_blank" rel="noopener noreferrer">resume</a></u> · <u><a href="${config.repo}" target="_blank" rel="noopener noreferrer">site repo</a></u>
▐▓   (╯'□')╯  Rishi Ravula  ┻━┻    ▐▓       -----------
▐▓                                 ▐▓       CONTACT
▐▓▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▓       <u><a href="mailto:${config.email}">${config.email}</a></u>
   ▓▓      ▐▓▓    ▓▓    ▐▓▓     ▓▓          <u><a href="https://github.com/${config.social.github}" target="_blank" rel="noopener noreferrer">github.com/${config.social.github}</a></u>
    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓           <u><a href="https://linkedin.com/in/${config.social.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/${config.social.linkedin}</a></u>
      ▓▓▓   ▐▓▓   ▓▓   ▓▓▓   ▓▓▀            -----------
        ▀▓▓▄▄ ▀▓▓▄▓▓▄▓▓▓▄▄▓▓▀
            ▀▓▓▓▓▓▓▓▓▓▓▓▀▀
</pre>`;
};

export default sumfetch;
