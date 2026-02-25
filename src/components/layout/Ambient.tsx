import React from 'react';

export const Ambient: React.FC = () => {
  return (
    <div className="ambient" aria-hidden="true">
      {/* Ambient background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[1200px] h-[700px] opacity-20 bg-[radial-gradient(ellipse_at_0%_-12%,rgba(78,161,255,0.3),transparent_60%)]" />
        <div className="absolute top-0 right-0 w-[900px] h-[520px] opacity-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(0,255,179,0.2),transparent_55%)]" />
        <div className="absolute top-[10%] left-[60%] w-[700px] h-[260px] opacity-5 bg-[radial-gradient(ellipse_at_60%_10%,rgba(0,255,179,0.15),transparent_72%)]" />
      </div>
    </div>
  );
};
