import styles from './NamingAgencySection.module.scss';

const features = [
  {
    id: 1,
    title: 'Consultant Led',
    text: 'Work one-on-one with a Atom branding consultant.',
    icon: '/handshake.png',
  },
  {
    id: 2,
    title: 'Crowd Powered',
    text: 'Work with our top rated Creatives and receive a huge breadth of ideas.',
    icon: '/team.png',
  },
  {
    id: 3,
    title: 'Trademark Reports',
    text: 'Comprehensive trademark screening on your shortlisted names.',
    icon: '/diagram.png',
  },
  {
    id: 4,
    title: 'Audience Testing',
    text: 'Get rapid feedback from real people on your shortlist of business names.',
    icon: '/megaphone.png',
  },
];

const NamingAgencySection = () => {
  return (
    <section className={styles.namingAgency}>
      <h2 className={styles.title}>Like A Naming Agency, But Better</h2>

      <p className={styles.subtitle}>
        With Atom's managed contests, leverage our team's naming expertise and
        our pool of 300K+ naming experts. Our hybrid-solution partners you with
        a trained Atom branding consultant who will guide your crowdsourcing
        process step-by-step to get the best results possible.
      </p>

      <div className={styles.features}>
        {features.map(feature => (
          <div key={feature.id} className={styles.card}>
            <div className={styles.iconBox}>
              <img src={feature.icon} alt={feature.title} />
            </div>
           <div className={styles.featureText}>
             <h3 className={styles.featureTextTitle}>{feature.title}</h3>
             <p className={styles.featureTextContent}>{feature.text}</p>
           </div>
          </div>
        ))}
      </div>

      <button className={styles.button}>Learn More</button>
    </section>
  );
};

export default NamingAgencySection;