// Edite aqui para mudar os livros/discos da estante.
// categoria: "artistas" | "series" | "clasicos" | "vibes"
// cor: cor de fundo da lombada  |  texto: cor do texto na lombada
// altura: "alta" | "media" | "baixa" (só muda o tamanho visual)
const ESTANTE = [
  // Artistas
  { titulo: "Sabrina Carpenter", categoria: "artistas", tipo: "Artista", cor: "#1f3b8f", texto: "#fdf1f1", altura: "alta",  nota: "Pop com muita personalidade." },
  { titulo: "Taylor Swift",      categoria: "artistas", tipo: "Artista", cor: "#c0202e", texto: "#ffffff", altura: "alta",  nota: "Cantora e compositora." },
  { titulo: "Ariana Grande",     categoria: "artistas", tipo: "Artista", cor: "#f4c7d6", texto: "#2a2a2a", altura: "media", nota: "Voz potente e muitos hits." },
  { titulo: "ABBA",              categoria: "artistas", tipo: "Banda",   cor: "#fbe9a6", texto: "#1f3b8f", altura: "media", nota: "Clássicos suecos que nunca saem de moda." },

  // Séries
  { titulo: "Brooklyn Nine-Nine", categoria: "series", tipo: "Série", cor: "#2d5fbf", texto: "#ffffff", altura: "alta",  nota: "Comédia policial cheia de risadas." },
  { titulo: "Gilmore Girls",      categoria: "series", tipo: "Série", cor: "#b5473a", texto: "#fff4e6", altura: "alta",  nota: "Mãe e filha, café e conversas rápidas." },
  { titulo: "The Originals",      categoria: "series", tipo: "Série", cor: "#7a1020", texto: "#f7e7e7", altura: "media", nota: "Vampiros, família e muito drama." },
  { titulo: "Teen Wolf",          categoria: "series", tipo: "Série", cor: "#3d2b1f", texto: "#f5d27a", altura: "media", nota: "Lobisomens, amizade e cidade pequena." },
  { titulo: "Dark",               categoria: "series", tipo: "Série", cor: "#101820", texto: "#d7e3ff", altura: "baixa", nota: "Viagem no tempo com um roteiro bem amarrado." },

  // Clássicos e musicais
  { titulo: "Orgulho e Preconceito", categoria: "clasicos", tipo: "Livro",   cor: "#e8dcc4", texto: "#5a2a1e", altura: "alta",  nota: "Jane Austen, romance inteligente." },
  { titulo: "Mamma Mia!",            categoria: "clasicos", tipo: "Musical", cor: "#ff7eb6", texto: "#1f1f5a", altura: "media", nota: "Musical com as músicas do ABBA." },

  // Vibes
  { titulo: "Anos 80 & 90",   categoria: "vibes", tipo: "Playlist", cor: "#7b3fbf", texto: "#ffe066", altura: "media", nota: "Músicas que marcaram essas décadas." },
  { titulo: "Azul & Vermelho", categoria: "vibes", tipo: "Paleta",   cor: "#1d4ed8", texto: "#ef4444", altura: "alta",  nota: "As duas cores favoritas." },
  { titulo: "Girassol",        categoria: "vibes", tipo: "Flor",     cor: "#f5b400", texto: "#3b2a00", altura: "media", nota: "Alegria em forma de flor." },
  { titulo: "Gatinhos",        categoria: "vibes", tipo: "Fofura",   cor: "#f3e3d3", texto: "#6b4a3a", altura: "baixa", nota: "Não tem como não sorrir." }
];

const PRATELEIRAS = [
  { id: "artistas", nome: "Artistas" },
  { id: "series",   nome: "Séries" },
  { id: "clasicos", nome: "Clássicos e musicais" },
  { id: "vibes",    nome: "Vibes" }
];
