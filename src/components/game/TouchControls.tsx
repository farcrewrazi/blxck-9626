"use client";

import type { PointerEvent, ReactNode } from "react";

type TouchControlsProps = {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onSoftDrop: () => void;
  onHardDrop: () => void;
  onRotateCW: () => void;
  onRotateCCW: () => void;
  onHold: () => void;
};

function ControlButton({
  label,
  onPress,
  className = "",
  children,
}: {
  label: string;
  onPress: () => void;
  className?: string;
  children: ReactNode;
}) {
  function handlePointerDown(e: PointerEvent<HTMLButtonElement>) {
    e.preventDefault();
    onPress();
  }

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={handlePointerDown}
      onContextMenu={(e) => e.preventDefault()}
      className={`glass-panel flex select-none items-center justify-center text-lg text-[color:var(--text-mid)] transition-[transform,border-color] duration-100 active:scale-95 active:border-[color:var(--accent-border)] active:text-[color:var(--accent)] ${className}`}
      style={{ touchAction: "manipulation" }}
    >
      {children}
    </button>
  );
}

export function TouchControls({
  onMoveLeft,
  onMoveRight,
  onSoftDrop,
  onHardDrop,
  onRotateCW,
  onRotateCCW,
  onHold,
}: TouchControlsProps) {
  return (
    <div className="grid w-full max-w-sm grid-cols-3 gap-2 sm:hidden" aria-label="Touch controls">
      <ControlButton label="Hold piece" onPress={onHold} className="h-12 text-[10px] font-display tracking-arcade">
        HOLD
      </ControlButton>
      <ControlButton label="Rotate counter-clockwise" onPress={onRotateCCW} className="h-12">
        ↺
      </ControlButton>
      <ControlButton label="Rotate clockwise" onPress={onRotateCW} className="h-12">
        ↻
      </ControlButton>

      <ControlButton label="Move left" onPress={onMoveLeft} className="h-14">
        ←
      </ControlButton>
      <ControlButton label="Soft drop" onPress={onSoftDrop} className="h-14">
        ↓
      </ControlButton>
      <ControlButton label="Move right" onPress={onMoveRight} className="h-14">
        →
      </ControlButton>

      <ControlButton
        label="Hard drop"
        onPress={onHardDrop}
        className="col-span-3 h-12 text-[10px] font-display tracking-arcade text-[color:var(--accent)]"
      >
        HARD DROP
      </ControlButton>
    </div>
  );
}
