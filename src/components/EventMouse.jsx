import { useState } from 'react';

const imgStyle = {
  display: 'block',
  marginInline: 'auto',
  maxWidth: '100%',
  width: 'auto',
  height: 'auto',
  maxHeight: 'min(70vh, 560px)',
  objectFit: 'contain',
};

export default function EventMouse({ defaultSrc, afterSrc, alt, style }) {
  const [current, setCurrent] = useState(defaultSrc);
  const handleEnter = () => setCurrent(afterSrc);
  const handleLeave = () => setCurrent(defaultSrc);
  return (
    <img
      src={current}
      alt={alt}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={style ? { ...imgStyle, ...style } : imgStyle}
    />
  );
}