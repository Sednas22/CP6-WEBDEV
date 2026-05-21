import styles from "./BookCard.module.css";

export function BookCard({ livro, destaque = false }) {
  const resumoCurto = livro.resumo
    ? livro.resumo.slice(0, 110) + (livro.resumo.length > 110 ? "…" : "")
    : "";

  return (
    <article className={`${styles.card} ${destaque ? styles.destaque : ""}`}>
      {destaque && (
        <span className={styles.badge}>✦ Novo Lançamento</span>
      )}
      <div className={styles.capa}>
        <img
          src={livro.imagem}
          alt={`Capa do livro ${livro.titulo}`}
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/180x240?text=Sem+Capa";
          }}
        />
        <div className={styles.overlay} />
      </div>
      <div className={styles.info}>
        <h2 className={styles.titulo}>{livro.titulo}</h2>
        <p className={styles.resumo}>{resumoCurto}</p>
      </div>
    </article>
  );
}
