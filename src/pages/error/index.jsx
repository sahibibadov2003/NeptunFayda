import styles from "./style.module.scss";

const ErrorBoundary = () => {
  return (
    <main className={styles.main}>
      <h1>Gözlənilməyən xəta baş verdi</h1>
    </main>
  );
};

export default ErrorBoundary;