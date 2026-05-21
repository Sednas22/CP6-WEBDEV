import { useLivros } from "../hooks/useLivros";
import { BookCard } from "../components/BookCard";
import styles from "./Lancamentos.module.css";

export function Lancamentos() {
  const { livros, carregando, erro } = useLivros();

  const lancamentos = [...livros].reverse().slice(0, 5);

  return (
    <main className={styles.pagina}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>◈ Novidades</p>
        <h1 className={styles.titulo}>
          Últimos<br />
          <em>Lançamentos</em>
        </h1>
        <p className={styles.subtitulo}>
          As 5 obras mais recentes do acervo
        </p>
      </section>

      <div className={styles.divider} />

      {carregando && (
        <div className={styles.feedback}>
          <div className={styles.spinner} aria-hidden="true" />
          <p>Carregando lançamentos…</p>
        </div>
      )}

      {erro && !carregando && (
        <div className={styles.erro}>
          <span>⚠</span>
          <p>{erro}</p>
        </div>
      )}

      {!carregando && !erro && (
        <section className={styles.grid} aria-label="Últimos lançamentos">
          {lancamentos.map((livro, i) => (
            <div
              key={livro.id}
              className={styles.cardWrapper}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <BookCard livro={livro} destaque={true} />
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
