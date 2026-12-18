import React from 'react';
import { Data } from './Data';
import './ipainfree.css';

export default function IPainfree() {
  return (
    <section className="mes container section" id="ipainfree" aria-labelledby="ipainfree-title">
      <header className="mes-heading">
        <h2 id="ipainfree-title">iPainfree</h2>
        <p>Mobile Developer · Enterprise Project · In Production</p>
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
