import './FeaturedDesigns.css';

const cards = [
  {
    img: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-69e0d4e5459a8cc4.png',
    title: 'Stunning Nail Designs',
    desc: 'Discover Beautiful nail art\ntailored to your style.',
  },
  {
    img: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-b7a7e8620a20b713.png',
    title: 'Trendy and Elegant Styles',
    desc: 'Stay ahead with the latest trends and chic styles.\nWe combine classic beauty with the latest styles to help you feel your best.\nStay trendy, stay elegant, and let your hands do the talking.',
    wide: true,
  },
  {
    img: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-9edad43a67cb7f31.png',
    title: 'Custom Nail Art',
    desc: 'Get personalized, unique nail\ndesigns just for you.',
  },
];

export default function FeaturedDesigns() {
  return (
    <section className="featured">
      <div className="featured-header">
        <h2 className="featured-title">Elevate Your Nail Art</h2>
        <p className="featured-subtitle">Unlock your potential with our exquisite nail designs</p>
      </div>
      <div className="featured-cards">
        {cards.map((card, i) => (
          <div className={`featured-card${card.wide ? ' featured-card--wide' : ''}`} key={i}>
            <div className="featured-card-img-wrap">
              <img src={card.img} alt={card.title} />
            </div>
            <div className="featured-card-body">
              <div className="featured-card-divider" />
              <h3 className="featured-card-title">{card.title}</h3>
              <p className="featured-card-desc">{card.desc}</p>
              <button className="featured-card-btn">Explore</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
