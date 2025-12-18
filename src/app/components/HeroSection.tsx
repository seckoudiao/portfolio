import { motion } from 'motion/react';
import { Download, ChevronDown, Briefcase, Mail } from 'lucide-react';
import { Button } from './ui/button';

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative px-4 pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto text-center">
        {/* Profile Image Placeholder */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-block"
        >
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-4xl mx-auto border-4 border-background shadow-xl">
            SD
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
          style={{ fontSize: '3rem', fontWeight: 800 }}
        >
          Seckou Diao
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-6 text-blue-600 dark:text-blue-400"
          style={{ fontSize: '1.75rem', fontWeight: 600 }}
        >
          Ingénieur Junior Systèmes, Réseaux & Sécurité | IoT & Automatisation
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-muted-foreground max-w-3xl mx-auto mb-12 text-lg"
        >
          Étudiant en Master 1 Systèmes et Réseaux, passionné par la conception d'architectures réseau sécurisées, 
          les systèmes Linux, l'IoT et l'automatisation, avec une forte orientation projets et recherche appliquée.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Download className="size-5" />
            Télécharger mon CV
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2"
            onClick={() => scrollToSection('#projets')}
          >
            <Briefcase className="size-5" />
            Voir mes projets
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2"
            onClick={() => scrollToSection('#contact')}
          >
            <Mail className="size-5" />
            Me contacter
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToSection('#about')}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronDown className="size-8" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
