import { createPortal } from "react-dom";

export function Dropdown({ options, position, isOpen, onSelect, onClose }) {
  if (!isOpen) return null;

  return createPortal(
    <>
      {/* invisible full-screen overlay — catches outside clicks to close */}
      <div
        style={{ position: "fixed", inset: 0, zIndex: 999 }}
        onClick={onClose}
      />
      <ul
        className="dropdown-list"
        style={{
          position: "absolute",
          top:      position.top,
          left:     position.left,
          width:    position.width,
          zIndex:   1000,
        }}
      >
        {options.map((opt) => (
          <li key={opt} onClick={() => onSelect(opt)}>
            {opt}
          </li>
        ))}
      </ul>
    </>,
    document.body
  );
}
