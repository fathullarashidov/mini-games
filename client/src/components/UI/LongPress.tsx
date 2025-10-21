import React, { useRef } from "react";

interface LongPressProps {
  onLongPress: () => void;
  onClick?: () => void;
  delay?: number; // длительность в мс (по умолчанию 500мс)
  children: React.ReactNode;
}

export const LongPressButton: React.FC<LongPressProps> = ({
  onLongPress,
  onClick,
  delay = 500,
  children,
}) => {
  const timerRef = useRef<number | null>(null);
  const isLongPress = useRef(false);

  const start = () => {
    isLongPress.current = false;
    timerRef.current = window.setTimeout(() => {
      onLongPress();
      isLongPress.current = true;
    }, delay);
  };

  const clear = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  return (
    <div
      onTouchStart={start}
      onTouchEnd={() => {
        clear();
        if (!isLongPress.current && onClick) {
          onClick();
        }
      }}
      onTouchMove={clear}
      onMouseDown={start}
      onMouseUp={() => {
        clear();
        if (!isLongPress.current && onClick) {
          onClick();
        }
      }}
      onMouseLeave={clear}
    >
      {children}
    </div>
  );
};
