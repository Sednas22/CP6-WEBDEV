import { useState } from "react";
import { useLivros } from "../hooks/useLivros";
import { BookCard } from "../components/BookCard";
import styles from "./Pesquisa.module.css";

export function Pesquisa() {
  const { livros, carregando, erro } = useLivros();
  const [busca, setBusca] = useState("");

  const livrosFiltrados = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <main className={styles.pagina}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>◈ Acervo Digital</p>
        <h1 className={styles.titulo}>
          Explore o universo<br />
          <em>Front-End</em>
        </h1>
        <p className={styles.subtitulo}>
          {livros.length > 0 ? `${livros.length} obras selecionadas` : "Carregando acervo…"}
        </p>
      </section>

      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>⌕</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Buscar por título…"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          aria-label="Buscar livros pelo título"
        />
        {busca && (
          <button
            className={styles.clearBtn}
            onClick={() => setBusca("")}
            aria-label="Limpar busca"
          >
            ✕
          </button>
        )}
      </div>

      {carregando && (
        <div className={styles.feedback}>
          <div className={styles.spinner} aria-hidden="true" />
          <p>Carregando livros…</p>
        </div>
      )}

      {erro && !carregando && (
        <div className={styles.erro}>
          <span>⚠</span>
          <p>{erro}</p>
        </div>
      )}

      {!carregando && !erro && livrosFiltrados.length === 0 && (
        <div className={styles.feedback}>
          <p>Nenhum livro encontrado para "<strong>{busca}</strong>".</p>
        </div>
      )}

      {!carregando && !erro && livrosFiltrados.length > 0 && (
        <section className={styles.grid} aria-label="Lista de livros">
          {livrosFiltrados.map((livro, i) => (
            <div
              key={livro.id}
              className={styles.cardWrapper}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <BookCard livro={livro} />
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
