import './Reviews.css';

const reviews = [
  {
    text: "My custom nails lasted \nweeks and I get constant \ncompliments",
    author: 'Sara D.',
    avatar: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-fb68f9aef5a4a1a7.png',
  },
  {
    text: "The magnetic cat-eye is\neverything I wanted\nflawless application.",
    author: 'Jess K.',
    avatar: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-056ba7ca96175ba3.png',
  },
  {
    text: "The magnetic cat-eye is\neverything I wanted\nflawless application.",
    author: 'Emily R.',
    avatar: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-e1a88d9c3a0c296a.png',
  },
];

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="reviews-header">
        <h2 className="reviews-title">Customer Reviews</h2>
        <p className="reviews-subtitle">Hear from our satisfied customers and their nail transformations.</p>
      </div>
      <div className="reviews-stars">
        <img src="https://static.codia.ai/api/image-service/proxy/files/llmcode/ffde97/1e89a4.png" alt="stars" />
      </div>
      <div className="reviews-grid">
        {reviews.map((r, i) => (
          <div className="review-card" key={i}>
            <p className="review-text">{r.text}</p>
            <div className="review-author-row">
              <img src={r.avatar} alt={r.author} className="review-avatar" />
              <span className="review-name">{r.author}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
