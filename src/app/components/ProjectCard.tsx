import { Download } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  result?: string;
  pdf?: string;
  featured?: boolean;
}

export function ProjectCard({ title, description, technologies, result, pdf, featured }: ProjectCardProps) {
  return (
    <Card
      className={`flex flex-col h-full p-8 rounded-2xl shadow-lg border-2 transition-all ${
        featured
          ? 'border-yellow-500/70 bg-gradient-to-br from-yellow-50/80 to-orange-50/80 dark:from-yellow-900/20 dark:to-orange-900/10 scale-[1.03]'
          : 'border-blue-200 bg-white dark:bg-gray-900'
      }`}
    >
      <h4 className={`mb-2 font-bold ${featured ? 'text-yellow-700 dark:text-yellow-400 text-2xl' : 'text-blue-700 dark:text-blue-300 text-xl'}`}>
        {title}
      </h4>
      <div className="flex flex-wrap gap-2 mb-4">
        {technologies.map((tech, idx) => (
          <Badge key={idx} className={`text-xs ${featured ? 'bg-green-600 text-white' : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'}`}>
            {tech}
          </Badge>
        ))}
      </div>
      <p className="text-gray-700 dark:text-gray-200 mb-4 flex-grow text-base">
        {description}
      </p>
      {result && (
        <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-sm text-green-700 dark:text-green-300">
            <span style={{ fontWeight: 600 }}>Résultat : </span>{result}
          </p>
        </div>
      )}
      {pdf && (
        <a href={pdf} target="_blank" rel="noopener noreferrer" className="w-full mt-auto">
          <Button size="lg" className={`w-full gap-2 ${featured ? 'bg-yellow-600 hover:bg-yellow-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
            <Download className="size-5" />
            Télécharger le rapport PDF
          </Button>
        </a>
      )}
    </Card>
  );
}
