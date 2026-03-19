import { Compiler } from "@/components/compiler";
import { defaultLanguage, languageConfigs, type SupportedLanguage } from "@/lib/languages";

type CompilerPageProps = {
  searchParams?: {
    language?: string;
  };
};

const supportedLanguages = Object.keys(languageConfigs) as SupportedLanguage[];

export default function OnlineCompilerPage({ searchParams }: CompilerPageProps) {
  const requestedLanguage = searchParams?.language;
  const initialLanguage = supportedLanguages.includes(requestedLanguage as SupportedLanguage)
    ? (requestedLanguage as SupportedLanguage)
    : defaultLanguage;

  return (
    <main className="page-shell">
      <section className="hero">
        <h1>Online Compiler Workspace</h1>
        <p>All language icon sidebar + click to run.</p>
      </section>
      <Compiler initialLanguage={initialLanguage} />
    </main>
  );
}
