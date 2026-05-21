import { useEffect, useState } from "react";
import { buscarLivros } from "../services/booksApi";

export function useLivros() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregar() {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await buscarLivros();
        setLivros(dados);
      } catch (e) {
        setErro(e.message || "Erro desconhecido.");
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  return { livros, carregando, erro };
}
