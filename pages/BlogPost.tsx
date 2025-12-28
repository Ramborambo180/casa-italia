
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const BlogPost: React.FC = () => {
  const { id } = useParams();

  useEffect(() => {
    if (id === '1') {
      document.title = "Comment réussir dans votre campus France Interview? - Blog Boaz-Study";
    }
  }, [id]);

  if (id !== '1') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-bold text-[#003366] mb-4 text-center uppercase tracking-tighter">Aucun contenu trouvé</h1>
        <Link to="/blog" className="text-[#28a745] font-bold">Retour au blog</Link>
      </div>
    );
  }

  return (
    <article className="bg-white py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <header className="mb-16">
          <p className="text-sm font-bold text-[#28a745] mb-4">12 avril • blog</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#003366] leading-tight mb-8">
            Comment réussir dans votre entrevue Campus France?
          </h1>
        </header>

        <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed space-y-8">
          <h2 className="text-2xl font-bold text-[#003366]">Comment réussir son entretien sur le campus France ?</h2>
          <p>
            Vous envisagez de poursuivre vos études en France et avez besoin d’un visa. Pour ce faire, vous devrez assister à un entretien avec Campus France, une organisation qui promeut l’enseignement supérieur en France. L’entretien est une étape importante pour votre admission dans une université française, il est donc essentiel de bien se préparer.
          </p>
          <p>Voici quelques conseils pour préparer votre entretien Campus France:</p>
          
          <p>
            Avant d’assister à l’entretien, il est important de faire des recherches sur les différents domaines d’études en France, les institutions, et les conditions d’admission. Il est également important d'examiner toute bourse ou aide financière qui pourrait être disponible.
          </p>

          <p>
            Il est important de préparer tous les documents nécessaires à l’entretien et de les organiser dans un dossier. Généralement, les documents requis comprennent la transcription du diplôme le plus élevé obtenu, l'acte de naissance, le passageport et une lettre d'accompagnement. Il peut également être utile d’apporter une preuve de votre maîtrise de la langue française.
          </p>

          <p>
            Pour préparer l’entretien, il peut être utile de s’entraîner à répondre à des questions courantes sur votre parcours académique, vos intérêts, et pourquoi vous souhaitez étudier en France. Cela vous aidera à vous préparer mentalement pour l’entrevue et à vous sentir plus à l’aise sur la journée.
          </p>

          <p>
            Maîtriser la langue française est crucial pour réussir l’entretien. Pour faciliter la conversation, il est important de répéter les phrases clés et le vocabulaire que vous utilisez généralement lorsque vous discutez de vos antécédents et de vos intérêts académiques.
          </p>

          <p>
            Enfin, vous devriez vous présenter pour l'entretien d'une manière soignée. Une tenue professionnelle et bien rangée renforcera votre confiance en vous pour réussir votre entretien. Une apparition bien soignée montre que vous prenez au sérieux l’entretien et vos études, ce qui peut jouer en votre faveur.
          </p>
        </div>
        
        <div className="mt-16 pt-10 border-t">
          <Link to="/blog" className="text-[#003366] font-bold hover:text-[#28a745]">← Revenir au blog</Link>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
