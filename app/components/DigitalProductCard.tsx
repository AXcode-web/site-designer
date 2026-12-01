
type DigitalProductCardProps = {
  number: string;
  category: string;
  title: string;
  description: string;
};

export default function DigitalProductCard({
  number,
  category,
  title,
  description,
}: DigitalProductCardProps) {
  return (
    <article className="digital-product-card">
      <div className="product-preview">
        <div className="preview-sheet">
          <span className="preview-small">
            DESIGN STUDIO
          </span>

          <span className="preview-title">
            {title}
          </span>

          <span className="preview-decoration"></span>
        </div>
      </div>

      <div className="product-card-top">
        <span className="product-number">{number}</span>
        <span className="product-status">Em breve</span>
      </div>

      <span className="product-category">{category}</span>

      <h3>{title}</h3>

      <p>{description}</p>

      <span className="product-link">
        Saiba mais <span aria-hidden="true">↗</span>
      </span>
    </article>
  );
}
