import styles from "./ListingCardList.module.scss";

export type ListingCardListProps = { children: React.ReactNode };

const ListingCardList: React.FC<ListingCardListProps> = ({ children }) => {
  return <ul className={styles.listingCards}>{children}</ul>;
};

export default ListingCardList;
