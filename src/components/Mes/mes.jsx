import React from 'react';
import { Data } from './Data';
import './mes.css';

export default function Mes() {
  return (
    <section className="mes container section" id="mes" aria-labelledby="mes-title">
      <header className="mes-heading">
        <h2 id="mes-title">MES/LIMS Management Platform</h2>
        <p>Frontend Developer · Commercial Project · In Production</p>
        {/* <ul className="mes-tags" aria-label="Technologies">
          {['React', 'TypeScript', 'Ant Design'].map(tag => <li key={tag}>{tag}</li>)}
        </ul> */}
      </header>
      <div className="mes-cards">
        {Data.map(item => <article className="mes-card" key={item.title}>
          <h3><i className={`uil uil-${item.icon}`} aria-hidden="true" />{item.title}</h3>
          <p>{item.description}</p>
        </article>)}
      </div>
    </section>
  );
}
