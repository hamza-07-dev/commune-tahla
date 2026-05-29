import { Link, useLocation } from 'react-router-dom';

/*
|--------------------------------------------------------------------------
| Breadcrumbs
|--------------------------------------------------------------------------
| Auto-generates from route or accepts manual items.
|
| Usage:
|   <Breadcrumbs items={[
|     { label: 'Home',     to: '/'         },
|     { label: 'Articles', to: '/articles' },
|     { label: 'Detail' },                   ← no `to` = current page
|   ]} />
*/

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" style={styles.nav}>
      <ol style={styles.list}>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} style={styles.item}>
              {!isLast && item.to ? (
                <>
                  <Link to={item.to} style={styles.link}>{item.label}</Link>
                  <span style={styles.sep} aria-hidden>›</span>
                </>
              ) : (
                <span style={styles.current} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const styles = {
  nav:  { marginBottom: '20px' },
  list: { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px', listStyle: 'none', padding: 0, margin: 0 },
  item: { display: 'flex', alignItems: 'center', gap: '4px' },
  link: { fontSize: '13px', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '500' },
  sep:  { fontSize: '14px', color: 'var(--color-text-muted)', userSelect: 'none' },
  current: { fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '500' },
};