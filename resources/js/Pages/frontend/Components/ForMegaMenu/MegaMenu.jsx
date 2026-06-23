import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import Hovered from "./Hovered";

const MegaMenu = () => {
  const menuDisplay = usePage().props.menus;

  const [hovering, setHovering] = useState(null);
  const [popoverLeft, setPopoverLeft] = useState(null);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const found = menuDisplay.find((menu) => menu.name === hovering);
    if (found) {
      setHovered({ ...found }); // Create a shallow copy to avoid frozen object issues
    } else {
      setHovered(null);
    }
  }, [hovering, menuDisplay]);

  return (
    <div className="flex gap-8">
      <ul className="flex gap-8 font-medium">
        <li>
          <Link href={route("index")}>Home</Link>
        </li>
        <li>
          <Link href={route("about")}>About</Link>
        </li>
        <li>
          <Link href={route("contact")}>Contact</Link>
        </li>
        <li>
          <Link href={route("shop")}>Shop</Link>
        </li>
      </ul>

      <nav
        onMouseLeave={() => {
          setHovering(null);
        }}
        className="items-start self-center flex w-full max-w-full relative"
      >
        <ul className="flex gap-8 font-medium">
          {menuDisplay.map((menu, index) => (
            <li
              key={index}
              onMouseEnter={(event) => {
                setHovering(menu.name);
                setPopoverLeft(event.currentTarget.offsetLeft);
              }}
            >
              <Link href={menu.url}>{menu.name}</Link>
            </li>
          ))}
        </ul>

        {hovered && hovered?.children.length>0 && (
          <div
            style={{
              left: popoverLeft || 0,
            }}
            className="absolute top-6 pt-6 -ml-24 w-auto bg-white overflow-hidden shadow border-b border-gray-200 transform-gpu rounded-b transition-all duration-500 z-10"
          >
            <Hovered data={hovered} />
          </div>
        )}
      </nav>
    </div>
  );
};

export default MegaMenu;
