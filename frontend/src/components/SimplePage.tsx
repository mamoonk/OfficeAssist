import React from 'react';

export function SimplePage({ title, eyebrow, children }: { title: string; eyebrow?: string; children: React.ReactNode }) {
  return (
    <div className="container page">
      <div className="page-header">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
      </div>
      <div className="card card-pad" style={{maxWidth: 860}}>
        <div style={{color:'#3f5568', lineHeight:1.75}}>{children}</div>
      </div>
    </div>
  );
}
