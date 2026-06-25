import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.hero}>
      <div className={styles.heroContent}>

        <span className={styles.badge}>
          🟢 Disponible pour de nouvelles opportunités
        </span>

        <h1 className={styles.heroTitle}>
          Bonjour, je suis
          <br />
          <span className={styles.highlight}>
            Badr Eddine Nassiri
          </span>
        </h1>

        <p className={styles.heroSubtitle}>
          AI Engineer • Data Scientist • Data Engineer
        </p>

        <p className={styles.heroDescription}>
          Je développe des solutions d'intelligence artificielle,
          des architectures RAG, des applications basées sur les LLMs,
          ainsi que des pipelines ETL sur Azure pour transformer les
          données en valeur métier.
        </p>

        <div className={styles.heroButtons}>
          <a href="#projects" className={`${styles.btn} ${styles.btnPrimary}`}>
            🚀 Voir mes projets
          </a>

          <a href="#contact" className={`${styles.btn} ${styles.btnSecondary}`}>
            📩 Me contacter
          </a>

          <a
            href="/cv.pdf"
            className={`${styles.btn} ${styles.btnSecondary}`}
            download
          >
            📄 Télécharger CV
          </a>
        </div>

        <div className={styles.stats}>

          <div className={styles.stat}>
            <h2>10+</h2>
            <span>Projets IA</span>
          </div>

          <div className={styles.stat}>
            <h2>15+</h2>
            <span>Technologies</span>
          </div>

          <div className={styles.stat}>
            <h2>100%</h2>
            <span>Passion</span>
          </div>

        </div>

        <div className={styles.techStack}>
          <span>Python</span>
          <span>Azure</span>
          <span>LangChain</span>
          <span>LLMs</span>
          <span>TensorFlow</span>
          <span>PyTorch</span>
          <span>Databricks</span>
          <span>FastAPI</span>
          <span>Docker</span>
          <span>SQL Server</span>
          <span>Git</span>
          <span>MLflow</span>
        </div>

      </div>
    </main>
  );
}