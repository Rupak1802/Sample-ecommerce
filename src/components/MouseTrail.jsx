import React, { useEffect, useState } from 'react';

const MouseTrail = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: isHovering ? '60px' : '30px',
        height: isHovering ? '60px' : '30px',
        backgroundColor: 'rgba(67, 56, 202, 0.15)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: `translate(${position.x - (isHovering ? 30 : 15)}px, ${position.y - (isHovering ? 30 : 15)}px)`,
        transition: 'width 0.3s, height 0.3s, transform 0.1s ease-out',
        backdropFilter: 'blur(4px)',
        border: '1px solid rgba(67, 56, 202, 0.3)',
      }} />
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '8px',
        height: '8px',
        backgroundColor: 'var(--primary)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 10000,
        transform: `translate(${position.x - 4}px, ${position.y - 4}px)`,
        transition: 'transform 0.05s ease-out',
      }} />
    </>
  );
};

export default MouseTrail;
