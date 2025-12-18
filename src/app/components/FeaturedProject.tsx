import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Download, Radio, Wifi, Server, Leaf } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function FeaturedProject() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const features = [
    { icon: Radio, label: 'Transmission LoRa longue portée' },
    { icon: Server, label: 'Collecte et analyse de données' },
    { icon: Leaf, label: 'Agriculture intelligente' },
    { icon: Wifi, label: 'Système IoT complet' },
  ];

  return (
    <div ref={ref} className="mb-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <Award className="size-6 text-yellow-600" />
          <h3 style={{ fontSize: '2rem', fontWeight: 700 }}>Projet Phare – Mémoire de Licence</h3>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="p-8 border-2 border-yellow-500/50 bg-gradient-to-br from-yellow-50/50 to-orange-50/50 dark:from-yellow-900/10 dark:to-orange-900/10 hover:shadow-2xl transition-shadow">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-4 bg-yellow-500 rounded-lg">
              <Award className="size-8 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-yellow-700 dark:text-yellow-400 mb-2" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                Système IoT de Surveillance des Sols avec Transmission via LoRa
              </h4>
              <Badge className="bg-green-600 text-white mb-4">
                Mention Très Bien (16/20)
              </Badge>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <p className="text-muted-foreground text-lg">
              Conception et développement d'un système IoT complet pour la surveillance intelligente des sols 
              agricoles, utilisant la technologie LoRa pour la transmission longue portée des données.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg"
                >
                  <feature.icon className="size-5 text-yellow-600" />
                  <span className="text-sm">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-6">
            <h5 className="mb-3" style={{ fontSize: '1.125rem', fontWeight: 600 }}>Contexte et Impact</h5>
            <p className="text-muted-foreground mb-3">
              Ce projet répond aux défis de l'agriculture moderne au Sénégal en proposant une solution 
              technologique adaptée aux conditions climatiques locales. Le système permet aux agriculteurs 
              de surveiller en temps réel l'humidité, la température et les nutriments du sol.
            </p>
            <p className="text-muted-foreground">
              La transmission via LoRa garantit une couverture sur de longues distances, essentielle 
              pour les exploitations agricoles de grande taille.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="gap-2 bg-yellow-600 hover:bg-yellow-700 text-white">
              <Download className="size-5" />
              Télécharger le mémoire complet
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Download className="size-5" />
              Voir schémas & illustrations
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
