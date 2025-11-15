import { Suspense } from "react";
import styles from "./page.module.css";
import { getArtData } from "./utils";
import ArtGallery from "./ArtGallery";

async function ArtContent() {
  // Using a random department ID for demonstration
  // You can change this to any department ID (1-21)
  const departmentId = "17" // Medieval Art
  const count = 12;

  try {
    const artData = await getArtData(departmentId, count);

    return (
      <main className={styles.container}>
        <h1 className={styles.title}>Metropolitan Museum of Art Collection</h1>
        <h2 className={styles.departmentTitle}>{artData.departmentName}</h2>
        <ArtGallery artObjects={artData.artObjects} />
      </main>
    );
  } catch (error) {
    return (
      <main className={styles.container}>
        <div className={styles.errorContainer}>
          <h1 className={styles.errorTitle}>Error Loading Art Collection</h1>
          <p className={styles.errorMessage}>
            {error instanceof Error
              ? error.message
              : "An unknown error occurred while fetching art data."}
          </p>
          <p className={styles.errorHelp}>
            Please check your internet connection and try again later. If the
            problem persists, the Met Museum API might be temporarily
            unavailable.
          </p>
        </div>
      </main>
    );
  }
}

export default function ArtPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.container}>
          <div className={styles.loadingContainer}>
            <div className={styles.loader}></div>
            <p className={styles.loadingText}>Loading art collection...</p>
          </div>
        </main>
      }
    >
      <ArtContent />
    </Suspense>
  );
}

