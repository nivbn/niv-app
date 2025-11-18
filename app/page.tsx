import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <div className={styles.welcomeSection}>
        <h1 className={styles.title}>Welcome To My Website</h1>
        <p className={styles.subtitle}>
          Explore the different parts of the application below.
        </p>
      </div>

      <div className={styles.projectsGrid}>
        <Link href="/tic-tac-toe" className={styles.projectCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>1. Tic-Tac-Toe</h2>
            <p className={styles.cardDescription}>
              A classic game of X and O built with React. Play against yourself
              and try to get three in a row!
            </p>
            <span className={styles.cardLink}>Play Game →</span>
          </div>
        </Link>

        <Link href="/art" className={styles.projectCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>2. Art Gallery</h2>
            <p className={styles.cardDescription}>
              Browse beautiful artworks from the Metropolitan Museum of Art
              collection. Discover random pieces from different departments.
            </p>
            <span className={styles.cardLink}>View Gallery →</span>
          </div>
        </Link>

        <Link href="/design" className={styles.projectCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>3. Design Showcase</h2>
            <p className={styles.cardDescription}>
              Explore the DuoGami design implementation - an origami learning
              app concept with beautiful illustrations.
            </p>
            <span className={styles.cardLink}>See Design →</span>
          </div>
        </Link>
      </div>

      <div className={styles.logosSection}>
        <Image
          src="/huji.svg"
          alt="HUJI Logo"
          width="80"
          height="80"
          priority
        />
        <Image
          src="/bezalel.svg"
          alt="Bezalel Logo"
          width="80"
          height="80"
          priority
        />
      </div>
    </main>
  );
}
