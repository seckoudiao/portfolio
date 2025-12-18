import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <span>Développé avec</span>
            <Heart className="size-4 text-red-500 fill-red-500" />
            <span>par Seckou Diao</span>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © {currentYear} Seckou Diao. Tous droits réservés.
          </p>

          <div className="flex items-center justify-center gap-4 text-sm">
            <a 
              href="mailto:seckoudiao04@gmail.com" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Email
            </a>
            <span className="text-muted-foreground">•</span>
            <a 
              href="https://www.linkedin.com/in/seckou-diao" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-muted-foreground">•</span>
            <a 
              href="https://wa.me/221761849640" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
