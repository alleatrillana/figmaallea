import './PromoSection.css';

export default function PromoSection() {
  return (
    <section className="promo">
      <img
        src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-fbfb9c6a1e2b67f7.png"
        alt="Nail art background"
        className="promo-bg"
      />
      <img
        src="https://static.codia.ai/api/image-service/proxy/files/llmcode/ffde97/61632d.png"
        alt="Overlay"
        className="promo-mask"
      />
      <div className="promo-content">
        <h2 className="promo-title">Unlock Your Nail Art<br />with our Beautiful<br /> Designs</h2>
        <p className="promo-desc">
          Our talented nail artist are experts at creating<br />
          beautiful, trendy, and personalized nail art to make<br />
          you feel fabulous.
        </p>
        <button className="promo-btn">Learn More</button>
      </div>
    </section>
  );
}
