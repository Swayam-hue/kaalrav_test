import React from 'react';
import styled from 'styled-components';
import GmailIcon from './gmail-icon';
import TelephoneIcon from './telephone-icon';

interface CardProps {
  title?: string;
  description?: React.ReactNode;
  image?: string;
  width?: string;
  height?: string;
  className?: string;
  titleColor?: string;
  post?: string;
  phoneNumber?: string;
  linkedinUrl?: string;
  gmailEmail?: string;
  descriptionAlign?: 'left' | 'center' | 'right' | 'justify';
  descriptionSize?: string;
  descriptionPosition?: 'top' | 'center' | 'bottom';
}

const Card: React.FC<CardProps> = ({
  title = "BACK",
  description = "Leave Me",
  image,
  width = "300px",
  height = "400px",
  className,
  titleColor = "#ffffff",
  post,
  linkedinUrl,
  gmailEmail,
  phoneNumber,
  descriptionAlign = "justify",
  descriptionSize = "1em",
  descriptionPosition = "top"
}) => {
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <StyledWrapper
      width={width}
      height={height}
      className={className}
      titleColor={titleColor}
      descriptionAlign={descriptionAlign}
      descriptionSize={descriptionSize}
      descriptionPosition={descriptionPosition}
    >
      <div
        className={`flip-card ${isFlipped ? 'flipped' : ''}`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className="flip-card-inner">
          <div className="flip-card-front" style={{ backgroundImage: image ? `url(${image})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="front-content">
              <p className="title">{title}</p>
              {post && <p className="post">{post}</p>}
              {!image && <p>Hover Me</p>}
            </div>
          </div>
          <div className="flip-card-back">
            <div className="back-content">
              <p className="description">{description}</p>
              {(linkedinUrl || gmailEmail || phoneNumber) && (
                <div className="linkedin-icon-wrapper">
                  {gmailEmail && <GmailIcon email={gmailEmail} color="#ffffff" size={28} />}
                  {phoneNumber && <TelephoneIcon phoneNumber={phoneNumber} color="#ffffff" size={28} />}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div<{
  width: string;
  height: string;
  titleColor: string;
  descriptionAlign: string;
  descriptionSize: string;
  descriptionPosition: string;
}>`
  .flip-card {
    background-color: transparent;
    width: ${props => props.width};
    height: ${props => props.height};
    perspective: 1000px;
    font-family: sans-serif;
    cursor: pointer;
  }

  .title {
    font-size: 1.5em;
    font-weight: 900;
    margin-bottom: 0.2rem;
    color: ${props => props.titleColor};
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5); /* Add shadow for better visibility on images */
  }
  
  .post {
    font-size: 1em;
    font-weight: 500;
    margin-bottom: 0.5rem;
    color: ${props => props.titleColor};
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
    opacity: 0.9;
  }
  
  .description {
    font-size: ${props => props.descriptionSize};
    line-height: 1.4;
    text-align: ${props => props.descriptionAlign};
    white-space: pre-wrap;
    ${props => props.descriptionPosition === 'center' ? 'margin-top: auto; margin-bottom: auto;' : ''}
    ${props => props.descriptionPosition === 'bottom' ? 'margin-top: auto;' : ''}
  }

  .flip-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.8s;
    transition-timing-function: cubic-bezier(0.61, 0.98, 0.48, 1.01);
    transform-style: preserve-3d;
  }

  @media (hover: hover) {
    .flip-card:hover .flip-card-inner {
      transform: rotate(180deg) rotateX(180deg);
    }
  }

  .flip-card.flipped .flip-card-inner {
    transform: rotate(180deg) rotateX(180deg);
  }

  .flip-card-front,
  .flip-card-back {
    box-shadow: 0 8px 14px 0 rgba(0, 0, 0, 0.2);
    position: absolute;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    height: 100%;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    border-radius: 1rem;
  }

  .flip-card-front {
    background: #fff;
    color: #000;
    align-items: flex-start; /* Align content to the left */
    justify-content: flex-end; /* Align content to the bottom */
    padding: 1rem; /* Add padding */
  }
  
  .front-content {
    text-align: left;
    width: 100%;
  }

  .flip-card-back {
    background: #000;
    color: #fff;
    transform: rotateY(180deg);
    align-items: flex-start;
    padding: 20px;
    text-align: left;
  }
  
  .back-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  
  .linkedin-icon-wrapper {
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    margin-top: auto;
    gap: 1rem;
  }
`;

export default Card;
