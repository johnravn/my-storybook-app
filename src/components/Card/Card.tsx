import './Card.css';

export interface CardProps {
  /**
   * The title of the card
   */
  title?: string;
  /**
   * The content/body of the card
   */
  children: React.ReactNode;
  /**
   * Optional footer content
   */
  footer?: React.ReactNode;
  /**
   * Whether the card has a shadow
   */
  shadow?: boolean;
  /**
   * Optional image URL to display at the top
   */
  imageUrl?: string;
}

export const Card = ({
  title,
  children,
  footer,
  shadow = true,
  imageUrl,
}: CardProps) => {
  return (
    <div className={`card ${shadow ? 'card--shadow' : ''}`}>
      {imageUrl && (
        <div className="card__image">
          <img src={imageUrl} alt={title || 'Card image'} />
        </div>
      )}
      {title && <div className="card__title">{title}</div>}
      <div className="card__content">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
};
