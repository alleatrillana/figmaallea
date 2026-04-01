import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <img
        src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-c483f7ab9618a3c1.png"
        alt="Hero background"
        className="hero-bg"
      />
      <img
        src="https://static.codia.ai/api/image-service/proxy/files/llmcode/ffde97/ab7af6.png"
        alt="Hero overlay"
        className="hero-mask"
      />
      <div className="hero-content">
        <h1 className="hero-title">Find Your Perfect <br />Nail Design</h1>
        <p className="hero-sub">Explore Designs</p>
      </div>
    </section>
  );
}
