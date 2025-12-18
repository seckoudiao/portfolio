import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Network, Shield, Server, Code } from 'lucide-react';
import { Card } from './ui/card';

export function CompetencesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const competences = [
    {
      category: 'Réseaux',
      icon: Network,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      skills: [
        'TCP/IP, VLANs, ACLs, QoS',
        'Routage et commutation',
        'Cisco Packet Tracer, GNS3',
        'Conception d\'architectures réseau',
        'Sécurisation des réseaux',
      ],
    },
    {
      category: 'Sécurité',
      icon: Shield,
      color: 'text-red-600',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
      skills: [
        'PfSense, Snort, OpenVPN',
        'Cryptographie (chiffrement, hachage)',
        'Signatures et certificats numériques',
        'Ethical Hacking (bases)',
        'Analyse de vulnérabilités',
      ],
    },
    {
      category: 'Systèmes',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      skills: [
        'Linux Ubuntu (administration, services)',
        'Windows Server (AD, DNS, DHCP, ADCS)',
        'Automatisation et planification',
        'Configuration serveurs (Apache, SSL)',
        'Virtualisation',
      ],
    },
    {
      category: 'Programmation',
      icon: Code,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      skills: [
        'Algorithmique (maîtrisé)',
        'Pascal, C, Java',
        'HTML / CSS',
        'Python (intermédiaire), Django',
        'Dart (débutant), Flutter',
      ],
    },
  ];

  return (
    <section id="competences" className="py-20 px-4 bg-muted/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Code className="size-6 text-blue-600" />
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Compétences Techniques</h2>
          </div>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {competences.map((comp, index) => (
            <motion.div
              key={comp.category}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-lg ${comp.bgColor}`}>
                    <comp.icon className={`size-6 ${comp.color}`} />
                  </div>
                  <h3 className={comp.color} style={{ fontSize: '1.5rem', fontWeight: 600 }}>
                    {comp.category}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {comp.skills.map((skill, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: 0.2 + index * 0.1 + idx * 0.05 }}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <span className={`inline-block w-2 h-2 rounded-full ${comp.color.replace('text-', 'bg-')} mt-2 flex-shrink-0`} />
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
