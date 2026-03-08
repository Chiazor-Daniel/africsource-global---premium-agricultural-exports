
import React from 'react';

interface ImageCTAProps {
  title: string;
  subtitle: string;
  image: string;
  reversed?: boolean;
  tag: string;
  onAction?: () => void;
  actionLabel?: string;
}

const ImageCTA: React.FC<ImageCTAProps> = ({ title, subtitle, image, reversed, tag, onAction, actionLabel }) => {
  return (
    <section className="py-24 px-6 bg-canvas overflow-hidden">
      <div className={`max-w-7xl mx-auto flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 lg:gap-24`}>
        <div className="w-full lg:w-1/2 space-y-8 animate-in fade-in duration-1000">
          <div className="inline-block px-4 py-1.5 bg-primary/5 text-primary rounded-full text-xs font-bold uppercase tracking-[0.2em]">
            {tag}
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-primary leading-tight">
            {title.split(' ').map((word, i) => i === 1 ? <span key={i} className="text-secondary italic">{word} </span> : word + ' ')}
          </h2>
          <p className="text-lg text-zinc-600 leading-relaxed font-medium">
            {subtitle}
          </p>
          {onAction && (
            <button onClick={onAction} className="btn-secondary group">
              {actionLabel ?? 'Learn More'}
              <span className="material-icons-round group-hover:translate-x-1 transition-transform">east</span>
            </button>
          )}
        </div>

        <div className="w-full lg:w-1/2 relative">
          <div className="relative animate-float">
            <div className={`absolute -inset-4 bg-secondary/20 organic-blob -z-10 rotate-12`}></div>
            <div className={`absolute -inset-2 bg-accent/20 organic-blob -z-10 -rotate-6`}></div>
            <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-video lg:aspect-square">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageCTA;
