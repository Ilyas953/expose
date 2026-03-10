export default function Bibliography() {
  const sources = [
    {
      title: "Article 4 de la Constitution de 1958",
      author: "Constitution française",
      date: "1958",
      link: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000019240999"
    },
    {
      title: "L’Irak, un pays divisé",
      author: "Marcel Mettelsiefen",
      date: "2022",
      link: "https://www.arte.tv/fr/videos/121273-000-A/l-irak-sous-emprise/"
    },
    {
      title: "La règle du jeu politique française rend très difficile la démocratie parlementaire",
      author: "Pascal Riché",
      date: "5 décembre 2024",
      link: "https://www.lemonde.fr/idees/article/2024/12/05/paul-magnette-la-regle-du-jeu-politique-francaise-rend-tres-difficile-la-democratie-parlementaire_6430776_3232.html"
    },
    {
      title: "Raisons et évolution du rejet des partis",
      author: "Nicolas Sauger",
      date: "2017",
      link: "https://revue-pouvoirs.fr/raisons-et-evolution-du-rejet-des/"
    }
  ];

  return (
    <div className="bg-white text-black min-h-screen">
      <header className="bg-gray-100 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <a href="/" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">Retour à l'Exposé</a>
          <h1 className="text-2xl font-bold">Bibliographie</h1>
        </div>
      </header>
      <div className="container mx-auto p-4">
        <ul className="space-y-4">
          {sources.map((source, index) => (
            <li key={index} className="border-b pb-4">
              <h2 className="text-2xl font-semibold">{source.title}</h2>
              <p className="text-lg">Auteur: {source.author}</p>
              <p className="text-lg">Date: {source.date}</p>
              <a href={source.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Lien vers la source</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}