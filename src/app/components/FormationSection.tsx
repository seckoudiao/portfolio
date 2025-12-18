import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import { Card } from './ui/card';

export function FormationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const formations = [
    {
      degree: 'Master 1 Systèmes et Réseaux',
      institution: 'Université Alioune Diop de Bambey',
      location: 'Bambey, Sénégal',
      period: '2025 – Présent',
      description: 'Formation avancée en systèmes et réseaux, spécialisation en sécurité, IoT et automatisation.',
      status: 'En cours',
    },
    {
      degree: 'Licence Professionnelle Systèmes, Réseaux et Télécommunications',
      institution: 'Université Alioune Diop de Bambey',
      location: 'Bambey, Sénégal',
      period: '2021 – 2024',
      description: 'Formation approfondie en systèmes, réseaux et télécommunications avec une forte orientation pratique.',
      achievement: 'Mémoire soutenu avec Mention Très Bien (16/20)',
      status: 'Diplômé',
    },
  ];

  return (
    <section id="formation" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <GraduationCap className="size-6 text-blue-600" />
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Formation</h2>
          </div>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {formations.map((formation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
            >
              <Card className="p-6 md:p-8 hover:shadow-xl transition-shadow border-l-4 border-l-blue-600">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <GraduationCap className="size-6 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-blue-600 dark:text-blue-400 mb-1" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
                          {formation.degree}
                        </h3>
                        <p className="text-muted-foreground">
                          {formation.institution}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formation.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-start md:items-end gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm">
                      <Calendar className="size-4" />
                      {formation.period}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      formation.status === 'En cours' 
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}>
                      {formation.status}
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-3">
                  {formation.description}
                </p>

                {formation.achievement && (
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-blue-700 dark:text-blue-300" style={{ fontWeight: 600 }}>
                      🎓 {formation.achievement}
                    </p>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
