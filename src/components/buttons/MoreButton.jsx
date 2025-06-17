import { MoreVertOutlined } from '@mui/icons-material';
import React, { useState, useRef, useEffect, cloneElement } from 'react';

export const MoreButton = ({ items }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  const toggleMenu = () => setOpen(prev => !prev);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block z-[886]" ref={menuRef}>
      <div onClick={toggleMenu} className="cursor-pointer p-2 rounded hover:bg-gray-100">
        <MoreVertOutlined />
      </div>

      {open && (
        <div className="absolute right-5 top-0 mt-2 w-40 bg-white shadow-sm rounded border border-gray-200 z-[887]">
          <ul className="flex flex-col">
            {items.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-800 flex">
                {cloneElement(item, {
                  onClick: (e) => {
                    setOpen(false);
                    item.props?.onClick?.(e);
                  },
                })}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
