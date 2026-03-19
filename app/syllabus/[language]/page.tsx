import Link from "next/link";
import { notFound } from "next/navigation";
import { getAuthUserFromCookies } from "@/lib/auth";
import { getAccessState } from "@/lib/subscription";
import { getSyllabusById } from "@/lib/syllabus";
import { SyllabusAccessClient } from "@/components/syllabus-access-client";
import { SyllabusViewer } from "./syllabus-viewer";

type SyllabusPageProps = {
  params: {
    language: string;
  };
};

export default async function SyllabusPage({ params }: SyllabusPageProps) {
  const syllabus = getSyllabusById(params.language);

  if (!syllabus) {
    notFound();
  }

  const user = await getAuthUserFromCookies();
  const access = user ? getAccessState(user) : undefined;
  const canView = Boolean(user && access?.hasAccess);

  return (
    <main className="page-shell">
      <section className="syllabus-page">
        <header className="syllabus-header">
          <div>
            <p className="syllabus-breadcrumb">Home / {syllabus.name}</p>
            <h1>{syllabus.name} Full Syllabus</h1>
            <p>{syllabus.description}</p>
          </div>
          <div className="syllabus-actions">
            <Link href="/" className="ghost-btn">
              All Languages
            </Link>
            {syllabus.compilerLanguage ? (
              <Link href={`/online-compiler?language=${syllabus.compilerLanguage}`} className="run-btn">
                Open {syllabus.name} Compiler
              </Link>
            ) : null}
          </div>
        </header>

        <SyllabusAccessClient
          syllabus={syllabus}
          isAuthenticated={Boolean(user)}
          userName={user?.name}
          access={access}
        />
        {canView ? <SyllabusViewer syllabus={syllabus} /> : null}
      </section>
    </main>
  );
}
