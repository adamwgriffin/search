import styles from "./ListingMapBody.module.scss";

export default function ListingMapBody({ children }: React.PropsWithChildren) {
  return <div className={styles.listingMapBody}>{children}</div>;
}
