import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader(): JSX.Element {
  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <Heading as="h1" className={styles.titleWrapper}>
          <img
            src="/img/logo.png"
            alt="CampusEats Logo"
            className={styles.logo}
          />
          <span>CampusEats</span>
        </Heading>

        <p className={styles.subtitle}>
          Platform Pemesanan Makanan Online Kampus
        </p>

        <div className={styles.buttons}>
          <Link
            className={clsx('button button--lg', styles.primaryButton)}
            to="/docs/intro"
          >
            Mulai Sekarang
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="CampusEats"
      description="Platform pemesanan makanan online khusus lingkungan kampus"
    >
      <HomepageHeader />
      <main />
    </Layout>
  );
}
