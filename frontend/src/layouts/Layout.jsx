import Navbar  from '../components/Navbar';
import Footer  from '../components/Footer';

/*
|--------------------------------------------------------------------------
| Layout
|--------------------------------------------------------------------------
| Standard page wrapper: Navbar → {children} → Footer.
| Admin pages should NOT use this (they use AdminLayout instead).
|
| Usage:
|   <Layout>
|     <Articles />
|   </Layout>
*/

export default function Layout({ children }) {
  return (
    <div style={styles.root}>
      <Navbar />
      <main style={styles.main}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

const styles = {
  root: {
    display:       'flex',
    flexDirection: 'column',
    minHeight:     '100vh',
  },
  main: {
    flex: 1,
  },
};