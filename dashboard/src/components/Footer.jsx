import { useState, useEffect } from 'react';
import { Database, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [dataAtualizacao, setDataAtualizacao] = useState(null);

  // Data de geração dos dados (data/meta.json). Falha silenciosa: se o arquivo
  // não existir ou a data for inválida, o rótulo simplesmente não aparece.
  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}data/meta.json`)
      .then(res => (res.ok ? res.json() : null))
      .then(meta => {
        if (!active || !meta?.generatedAt) return;
        const d = new Date(meta.generatedAt);
        if (!Number.isNaN(d.getTime())) {
          setDataAtualizacao(d.toLocaleDateString('pt-BR'));
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  return (
    <footer className="mt-12 border-t border-accent-200 bg-gradient-to-b from-neutral-50 to-accent-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Fonte de Dados */}
          <div className="space-y-3">
            <h4 className="font-semibold text-dark-900 text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-primary-600" />
              Fonte de Dados
            </h4>
            <ul className="space-y-1.5 text-xs text-dark-600">
              <li>DERAL - Departamento de Economia Rural</li>
              <li>SEAB - Secretaria da Agricultura do Paraná</li>
            </ul>
          </div>

          {/* Datageo Paraná */}
          <div className="space-y-3">
            <h4 className="font-semibold text-dark-900 text-sm">
              <a
                href="https://datageoparana.github.io"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 transition-colors inline-flex items-center gap-1"
              >
                Datageo Paraná
                <ExternalLink className="w-3 h-3" />
              </a>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              <a
                href="https://avnergomes.github.io/precos-diarios/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Preços Diários
              </a>
              <a
                href="https://avnergomes.github.io/precos-florestais/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Preços Florestais
              </a>
              <a
                href="https://avnergomes.github.io/precos-de-terras/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Preços de Terras
              </a>
              <a
                href="https://avnergomes.github.io/comexstat-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                ComexStat Paraná
              </a>
              <a
                href="https://avnergomes.github.io/emprego-agro-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Emprego Agro
              </a>
              <a
                href="https://avnergomes.github.io/censo-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Censo Paraná
              </a>
              <a
                href="https://avnergomes.github.io/credito-rural-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Crédito Rural
              </a>
              <a
                href="https://avnergomes.github.io/saude-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Saúde Paraná
              </a>
              <a
                href="https://avnergomes.github.io/seguranca-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-accent-200 bg-white/70 text-dark-600 hover:text-primary-600 hover:border-primary-300 transition-colors"
              >
                Seguranca Parana
              </a>
            </div>
          </div>

          {/* Instituição */}
          <div className="space-y-3 flex flex-col items-start md:items-end">
            <a
              href="https://www.idrparana.pr.gov.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-start md:items-end gap-1.5 group"
              title="IDR-Paraná"
            >
              <span className="inline-flex rounded-md bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5">
                <img
                  src={`${import.meta.env.BASE_URL}assets/gov/idr-parana.webp`}
                  alt="IDR-Paraná"
                  width={124}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto"
                />
              </span>
              <span className="text-[10px] opacity-80 group-hover:opacity-100 transition-opacity">Plataforma em adoção pelo IDR-Paraná</span>
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 pt-4 border-t border-accent-200 flex flex-wrap items-center justify-between gap-2 text-[10px] text-dark-400">
          <p>&copy; {currentYear} VBP Paraná. Dados públicos.</p>
          {dataAtualizacao && (
            <p>Dados atualizados em {dataAtualizacao}</p>
          )}
          <div className="flex gap-2">
            <span className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full">13 anos</span>
            <span className="px-2 py-0.5 bg-accent-100 text-accent-700 rounded-full">399 municípios</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
