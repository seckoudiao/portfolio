import { ProjectCard } from './ProjectCard';
import { Briefcase } from 'lucide-react';

// Exemple de données (à adapter selon tes projets)
const projets = [
  {
    title: 'Projet Phare – Mémoire de Licence',
    description: "Système IoT de Surveillance des Sols avec Transmission LoRa. Conception d'un système complet pour l'agriculture intelligente.",
    technologies: ['IoT', 'LoRa', 'React', 'Node.js'],
    result: 'Mention Très Bien (16/20)',
    pdf: '/Projet_memoire_licence.pdf',
    isFeatured: true,
  },
  {
    title: 'Configuration et vérification des ACL',
    description: "Mise en place et tests de listes de contrôle d'accès (ACL) pour sécuriser les communications réseau.",
    technologies: ['ACL', 'Cisco', 'Sécurité réseau'],
    pdf: '/Securite_ACL.pdf',
  },
  {
    title: 'Administration Windows Server 2019',
    description: "Gestion complète d'un environnement Windows Server (utilisateurs, groupes, permissions).",
    technologies: ['Windows Server', 'Active Directory', 'PowerShell'],
    pdf: '/RapportAdminWS2K19-2024.pdf',
  },
  {
    title: 'Serveur DNS sous Ubuntu',
    description: "Installation et sécurisation d'un serveur DNS sous Linux Ubuntu.",
    technologies: ['Ubuntu', 'DNS', 'Linux'],
    pdf: '/rapport-services-reseaux-DNS.pdf',
  },
  {
    title: 'Architecture réseau multizones',
    description: "Déploiement d'une architecture réseau segmentée avec PfSense, Snort et OpenVPN.",
    technologies: ['PfSense', 'Snort', 'OpenVPN'],
    pdf: '/Rapport-TP-SEC-Pfsense-2025-SRT3.pdf',
  },
  {
    title: 'Serveur Apache SSL (HTTPS)',
    description: "Configuration d'un serveur web Apache avec certificats SSL/TLS.",
    technologies: ['Apache', 'SSL/TLS', 'Linux'],
    pdf: '/Serveur-Apache-SSL-2024.pdf',
  },
  {
    title: 'ADCS – Windows Server',
    description: "Déploiement d'une infrastructure PKI avec Active Directory Certificate Services.",
    technologies: ['ADCS', 'Windows Server', 'PKI'],
    pdf: '/ADCS-TP-Securite-2024.pdf',
  },
  {
    title: 'Cryptographie et signatures',
    description: "Étude et mise en pratique des principes cryptographiques (RSA, AES, SHA, signatures numériques).",
    technologies: ['Cryptographie', 'RSA', 'AES', 'SHA'],
    pdf: '/Rpport TP3Securite-Crypto-2024.pdf',
  },
];

export function ProjetsSection() {
  return (
    <section id="projets" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Briefcase className="size-6 text-blue-600" />
            <h2 className="text-4xl font-bold">Projets</h2>
          </div>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projets.map((projet, idx) => (
            <ProjectCard
              key={idx}
              title={projet.title}
              description={projet.description}
              technologies={projet.technologies}
              result={projet.result}
              pdf={projet.pdf}
              featured={projet.isFeatured}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
