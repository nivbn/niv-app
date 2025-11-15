import styles from "./page.module.css";
import { ArtObject } from "./utils";
import Image from "next/image";

interface ArtGalleryProps {
  artObjects: ArtObject[];
}

export default function ArtGallery({ artObjects }: ArtGalleryProps) {
  if (artObjects.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No art objects found with images.</p>
      </div>
    );
  }

  return (
    <div className={styles.gallery}>
      {artObjects.map((art) => (
        <ArtCard key={art.objectID} art={art} />
      ))}
    </div>
  );
}

function ArtCard({ art }: { art: ArtObject }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {art.primaryImage ? (
          <Image
            src={art.primaryImage}
            alt={art.title || "Artwork"}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className={styles.placeholderImage}>No Image Available</div>
        )}
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.artTitle}>{art.title || "Untitled"}</h3>
        {art.artistDisplayName && (
          <p className={styles.artistName}>
            <span className={styles.label}>Artist:</span> {art.artistDisplayName}
          </p>
        )}
        {art.objectDate && (
          <p className={styles.artInfo}>
            <span className={styles.label}>Date:</span> {art.objectDate}
          </p>
        )}
        {art.medium && (
          <p className={styles.artInfo}>
            <span className={styles.label}>Medium:</span> {art.medium}
          </p>
        )}
        {art.dimensions && (
          <p className={styles.artInfo}>
            <span className={styles.label}>Dimensions:</span> {art.dimensions}
          </p>
        )}
        {art.culture && (
          <p className={styles.artInfo}>
            <span className={styles.label}>Culture:</span> {art.culture}
          </p>
        )}
        {art.creditLine && (
          <p className={styles.artInfo}>
            <span className={styles.label}>Credit:</span> {art.creditLine}
          </p>
        )}
      </div>
    </div>
  );
}

