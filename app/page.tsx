import Link from "next/link";
import { AuthControls } from "@/components/auth-controls";
import { syllabusCatalog } from "@/lib/syllabus";

export default function Home() {
  return (
    <main className="catalog-page">
      <header className="catalog-header">
        <div className="brand">Online Compiler</div>
        <nav className="catalog-nav">
          <span>Tutorials</span>
          <span>Examples</span>
          <span>Courses</span>
        </nav>
        <div className="header-actions">
          <Link href="/online-compiler" className="pro-btn">
            Open Compiler
          </Link>
          <AuthControls />
        </div>
      </header>

      <section className="catalog-hero">
        <h1>Learn programming for free</h1>
      </section>

      <section className="catalog-grid">
        {syllabusCatalog.map((item) => (
          <Link key={item.id} href={`/syllabus/${item.id}`} className="catalog-card" title={`Open ${item.name} syllabus`}>
            <span className="catalog-icon">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
