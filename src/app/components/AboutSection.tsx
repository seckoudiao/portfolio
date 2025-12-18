import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { User, Network, Shield, Server, Code } from 'lucide-react';
import { Card } from './ui/card';
const meImage = new URL('./me.jpg', import.meta.url).href;




export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const interests = [
    { icon: Network, label: 'Réseaux sécurisés', color: 'text-blue-500' },
    { icon: Server, label: 'Administration systèmes', color: 'text-green-500' },
    { icon: Shield, label: 'Cybersécurité', color: 'text-red-500' },
    { icon: Code, label: 'IoT & Automatisation', color: 'text-purple-500' },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-muted/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <User className="size-6 text-blue-600" />
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>À Propos</h2>
          </div>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                src={meImage}
                alt="Photo de profil Seckou Diao"
               className="w-full h-full object-cover object-top" // ← Ajouté object-center
              />
            </div>
          </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-blue-600 dark:text-blue-400" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Étudiant en Master 1 Systèmes et Réseaux
            </h3>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                Actuellement en Master 1 Systèmes et Réseaux à l'Université Alioune Diop de Bambey (UADB) au Sénégal, 
                je me spécialise dans la conception et la sécurisation d'architectures réseau, l'administration de systèmes 
                Linux et Windows, ainsi que dans le développement de solutions IoT innovantes.
              </p>
              <p>
                Diplômé d'une Licence Professionnelle en Systèmes, Réseaux et Télécommunications avec la mention Très Bien 
                (16/20), j'ai développé une solide expertise technique à travers des projets concrets et une approche 
                orientée résolution de problèmes.
              </p>
              <p>
                Mon parcours académique et mes projets reflètent mon engagement envers l'excellence technique, 
                l'innovation et la recherche appliquée dans les domaines des systèmes, réseaux, sécurité et IoT.
              </p>
            </div>

            {/* Interests Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <Card className="p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3">
                      <interest.icon className={`size-5 ${interest.color}`} />
                      <span className="text-sm">{interest.label}</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
