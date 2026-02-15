import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import PixelateSvgFilter from './pixelateSVG';


interface CardProps {
    image?: string;
    className?: string;
    reveal?: boolean;
    revealSpeed?: 'slow' | 'medium' | 'fast';
    onRevealComplete?: () => void;
    imageScale?: number;
}

const Card: React.FC<CardProps> = ({ image, className, reveal, revealSpeed = 'medium', onRevealComplete, imageScale = 1 }) => {
    const [pixelSize, setPixelSize] = useState(20);
    const filterId = useRef(`pixelate-${Math.random().toString(36).substr(2, 9)}`).current;


    // Map speed strings to decrement values
    const speedMap = {
        slow: 0.2,
        medium: 0.35,
        fast: 1.5
    };
    const step = speedMap[revealSpeed];

    useEffect(() => {
        if (reveal) {
            const interval = setInterval(() => {
                setPixelSize((prev) => {
                    if (prev <= 0) {
                        clearInterval(interval);
                        if (onRevealComplete) onRevealComplete();
                        return 0;
                    }
                    return Math.max(0, prev - step);
                });
            }, 30);
            return () => clearInterval(interval);
        } else {
            setPixelSize(20);
        }
    }, [reveal, step, onRevealComplete]);

    return (
        <StyledWrapper className={className}>
            <div className="card">
                <PixelateSvgFilter id={filterId} size={pixelSize === 0 ? 0 : pixelSize} />
                {image && (
                    <div
                        className="card-image"
                        style={{
                            backgroundImage: `url(${image})`,
                            filter: pixelSize > 0 ? `url(#${filterId})` : 'none',
                            transform: `scale(${imageScale})`
                        }}
                    />
                )}
            </div>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  .card {
    width: 200px;
    height: 300px;
    border-radius: 10px;
    background: lightgrey;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 30px 50px -12px inset, rgba(0, 0, 0, 0.3) 0px 18px 26px -18px inset;
    position: relative;
    overflow: hidden;
  }
  
  .card-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
  }
`;

export default Card;
