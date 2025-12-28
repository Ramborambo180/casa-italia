
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  useEffect(() => {
    document.title = "Blog Boaz-Study - Conseils et Guides pour Études à l'Étranger";
  }, []);

  const posts = [
    {
      id: 1,
      date: '12 avril',
      title: 'Comment réussir votre interview Campus France?',
      excerpt: 'Envisagez-vous d’étudier en France et avez-vous besoin d’un visa? Ensuite, vous devez passer par un entretien avec Campus France...',
      linkText: 'Read more'
    },
    {
      id: 2,
      date: '10 janvier',
      title: 'Comment rédiger son plan de carrière ?',
      excerpt: 'Un plan de carrière vous aide à réfléchir au type de travail que vous voulez poursuivre. Il définit votre parcours académique...',
      linkText: 'En savoir plus'
    },
    {
      id: 3,
      date: '25 juin',
      title: 'SCAC: acteur clé de votre projet d\'étude validation',
      excerpt: 'SCAC signifie Coopération et service d\'action culturelle. Cette organisation est chargée de la mise en œuvre des activités...',
      linkText: 'Read more'
    },
    {
      id: 4,
      date: '10 décembre',
      title: 'Que faire après un baccalauréat scientifique ?',
      excerpt: 'Le baccalauréat scientifique ouvre de nombreuses portes dans l\'enseignement supérieur. Mais quel chemin devriez-vous prendre ?',
      linkText: 'Lire la suite'
    }
  ];

  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl font-extrabold text-[#003366] mb-4">Notre Blog</h1>
          <p className="text-lg text-gray-600">
            Découvrez nos articles conseils pour votre projet d'étude à l'international, de l'orientation aux démarches de visa.
          </p>
        </div>

        <div className="space-y-12">
          {posts.map((post) => (
            <div key={post.id} className="group border-b border-gray-100 pb-12">
              <p className="text-sm font-bold text-[#28a745] mb-2">{post.date}</p>
              <h2 className="text-3xl font-bold text-[#003366] mb-4 group-hover:text-[#28a745] transition-colors">
                <Link to={`/blog/${post.id}`}>{post.title}</Link>
              </h2>
              <p className="text-gray-600 mb-6 max-w-3xl leading-relaxed">{post.excerpt}</p>
              <Link to={`/blog/${post.id}`} className="text-[#003366] font-bold border-b-2 border-[#003366] pb-1 hover:text-[#28a745] hover:border-[#28a745] transition-all">
                {post.linkText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
