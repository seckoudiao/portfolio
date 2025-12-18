import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Mail, Phone, Linkedin, Download, Send } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'seckoudiao04@gmail.com',
      href: 'mailto:seckoudiao04@gmail.com',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      icon: Phone,
      label: 'WhatsApp',
      value: '+221 76 184 96 40',
      href: 'https://wa.me/221761849640',
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'seckou-diao',
      href: 'https://www.linkedin.com/in/seckou-diao',
      color: 'text-blue-700',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-muted/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Send className="size-6 text-blue-600" />
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Contact</h2>
          </div>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
          <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
            Intéressé par mon profil ? N'hésitez pas à me contacter pour discuter de projets, 
            d'opportunités professionnelles ou de collaboration.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.label}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all cursor-pointer">
                <div className={`w-14 h-14 rounded-lg ${method.bgColor} flex items-center justify-center mb-4 mx-auto`}>
                  <method.icon className={`size-7 ${method.color}`} />
                </div>
                <h4 className="text-center mb-2" style={{ fontWeight: 600 }}>
                  {method.label}
                </h4>
                <p className={`text-center text-sm ${method.color}`}>
                  {method.value}
                </p>
              </Card>
            </motion.a>
          ))}
        </div>

        {/* CV Download */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <Card className="p-8 max-w-2xl mx-auto bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-2 border-blue-200 dark:border-blue-800">
            <h3 className="mb-4" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Téléchargez mon CV complet
            </h3>
            <p className="text-muted-foreground mb-6">
              Consultez mon parcours détaillé, mes compétences et mes réalisations en téléchargeant mon curriculum vitae.
            </p>
            <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white">
              <Download className="size-5" />
              Télécharger mon CV (PDF)
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
