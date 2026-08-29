import { useContext, createContext, useState, useRef } from 'react'
import './style.css'

const PopoverContext = createContext();

function Popover({ children }) {
 
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  function togglePopover() {
   const newValue = !isOpen;
    setIsOpen(newValue);
    if (newValue) {
        const { top, left, height } = contentRef.current.getBoundingClientRect();
    const contentPosition = top + height ;
    if (contentPosition > window.innerHeight) {
        contentRef.current.style.top = `${top - contentPosition}px`;
    }    }
  }

  return (
    <PopoverContext.Provider value={{ contentRef, isOpen, togglePopover }}>
      <div className="popover">{children}</div>
    </PopoverContext.Provider>
  );
}

function Action({ label, node, children }) {
  const { togglePopover } = useContext(PopoverContext);

  if (node) return <button onClick={togglePopover}>{node}</button>;
  if (children) return <button onClick={togglePopover}>{children}</button>;
  return <button onClick={togglePopover}>{label}</button>;
}

function Content({ children }) {
  const { isOpen, contentRef } = useContext(PopoverContext);

  const className = isOpen ? "content" : "content hidden";

  return (
    <div ref={contentRef} className={className}>
      {children}
    </div>
  );
}

Popover.Action = Action;
Popover.Content = Content;

export default Popover;