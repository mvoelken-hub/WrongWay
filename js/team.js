/* Baut Team-Vorschau (index.html) und Profile (team.html) aus data/team.js.
   Beide Skripte stehen direkt hinter dem jeweiligen Container, damit beim
   Laden nichts springt. */
(() => {
  const FACTS = [
    ['bike', 'Bike'],
    ['pitbike', 'Pitbike'],
    ['lieblingsstrecke', 'Lieblingsstrecke'],
    ['erfahrung', 'Erfahrung'],
    ['funFact', 'Fun Fact'],
  ];

  const el = (tag, className, ...children) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children.filter(Boolean));
    return node;
  };

  const image = ({ gross, klein, breite, hoehe, alt }, sizes, lazy) => {
    const img = new Image(breite, hoehe);
    img.alt = alt;
    img.decoding = 'async';
    if (lazy) img.loading = 'lazy';
    if (klein) {
      const smallWidth = Number(klein.match(/-(\d+)\.\w+$/)?.[1]) || 600;
      img.sizes = sizes;
      img.srcset = `${klein} ${smallWidth}w, ${gross} ${breite}w`;
    }
    img.src = gross;
    return img;
  };

  const hasFacts = (member) => Boolean(member.startnummer) || FACTS.some(([key]) => member[key]);

  // Startnummer, bei neuen Mitgliedern ohne Nummer stattdessen "Neu"
  const number = (member, tag, className) => {
    if (member.startnummer) {
      return el(tag, className, el('span', 'visually-hidden', 'Startnummer '), member.startnummer);
    }
    return member.neu ? el(tag, className, 'Neu') : null;
  };

  const tile = (member) => {
    const fresh = !hasFacts(member);
    const link = el(
      'a',
      `team-tile${fresh ? ' team-tile--new' : ''}`,
      image(member.foto, fresh ? '(min-width: 48rem) 34vw, 100vw' : '(min-width: 48rem) 40vw, 50vw', true),
      el(
        'span',
        'team-tile__label',
        number(member, 'span', 'team-tile__number'),
        ' ',
        el('span', 'team-tile__name', member.name),
      ),
    );
    link.href = `team.html#${member.id}`;
    return link;
  };

  const profile = (member) => {
    const fresh = !hasFacts(member);
    const facts = el('dl', 'facts');
    FACTS.filter(([key]) => member[key]).forEach(([key, label]) => {
      facts.append(
        el('div', key === 'funFact' ? 'facts__quote' : '', el('dt', '', label), el('dd', '', member[key])),
      );
    });

    const article = el(
      'article',
      `profile${fresh ? ' profile--new' : ''}`,
      el('div', 'profile__image', image(member.foto, fresh ? '(min-width: 48rem) 76vw, 100vw' : '(min-width: 48rem) 50vw, 100vw', true)),
      el(
        'div',
        'profile__text',
        number(member, 'p', 'profile__number'),
        el('h2', '', member.name),
        fresh ? el('p', 'lead', member.willkommen || '') : facts,
      ),
    );
    article.id = member.id;
    return article;
  };

  document.querySelectorAll('[data-team]').forEach((container) => {
    const build = container.dataset.team === 'profile' ? profile : tile;
    container.replaceChildren(...TEAM.map(build));
  });
})();
