import './GuideSection.css';

const steps = [
  {
    img: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-c3993b3e37bc248b.png',
    title: 'Get Inspired by\nBrowsing our Nail Art Gallery',
    arrowImg: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-3488036574c32a31.svg',
  },
  {
    img: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-0275164f950f35a1.png',
    title: 'Choose the Perfect \nNail Design for Your Style',
    arrowImg: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-658397bc21849a5d.svg',
  },
  {
    img: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-d95b0fab963ee572.png',
    title: 'Book an Appointment \nfor Gorgeous Nails',
    arrowImg: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-1852a308171d4230.svg',
  },
  {
    img: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-3e6d243fba28519a.png',
    title: 'Enjoy your Long Lasting Nail Designs,\nand Maintain with Essential  Aftercare',
    arrowImg: 'https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-8b15e83948aa4356.svg',
  },
];

export default function GuideSection() {
  return (
    <section className="guide">
      <div className="guide-header">
        <h2 className="guide-title">Unlock Your Nail Art Potential:<br />A Simple Guide to Stunning Nail Designs</h2>
      </div>
      <div className="guide-steps">
        {steps.map((step, i) => (
          <div className="guide-step" key={i}>
            <div className="guide-step-img-wrap">
              <img src={step.img} alt={step.title} />
            </div>
            <div className="guide-step-divider" />
            <h3 className="guide-step-title">{step.title}</h3>
            <button className="guide-step-btn">
              <span>Learn More</span>
              <img src={step.arrowImg} alt=">" className="guide-step-arrow" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
