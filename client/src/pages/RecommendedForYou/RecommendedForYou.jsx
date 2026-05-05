import { useState } from 'react';
import styles from "./RecommendedForYou.module.scss";
import { recommendedDomains } from '../../utils/data';

const RecommendedForYou = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [inputValue, setInputValue] = useState('');
  const searchForYouHandler = (e) => {
    setInputValue(e.target.value);
  };
  const refineHandler = () => {
    setSearchTerm(inputValue);
  };
  const filteredDomains = recommendedDomains.filter(domain => {
    const search = searchTerm.toLowerCase().trim();

    return domain.name.toLowerCase().includes(search);
  });

  return (
    <div className={styles.recommendationPage}>
      <header className={styles.recommendationHeader}>
        <div className={styles.container}>
          <div className={styles.headerContent}>
            <div className={styles.recommendationText}>
              <h1 className={styles.title}>✨ Recommended For You</h1>
              <p className={styles.subTitle}>Personalized picks based on your browsing & favorites</p>
              <p className={styles.searchResult}>Refined for: {searchTerm || ''}</p>
            </div>
            <div className={styles.searchWrapper}>
              <span className={styles.icon}>🔍</span>
              <input
                type="text"
                placeholder="Search domains..."
                className={styles.searchInput}
                value={inputValue}
                onChange={searchForYouHandler}
              />
              <button onClick={refineHandler} className={styles.inputButton}>Refine</button>
            </div>
          </div>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.grid}>
          {filteredDomains.map(el => (
            <div className={styles.card} key={el.id}>
              <div className={styles.cardThumb}>
                <img alt={el.name} src={el.image} />
              </div>
              <div className={styles.cardBody}>
                <h3>{el.name}</h3>
                <p>{el.action}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>

  );
};

export default RecommendedForYou;