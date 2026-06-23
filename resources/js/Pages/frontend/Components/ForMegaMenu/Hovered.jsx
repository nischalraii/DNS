import { Link } from "@inertiajs/react";
import React, { forwardRef } from "react";

const Hovered = forwardRef(({ data }, ref) => {
  return (
    <div ref={ref} className="flex gap-12 p-8">
      {data?.children?.length > 0 &&
        data.children.map((child, index) => (
          <div key={index}>
            <Link className="text-lg font-medium mb-4 cursor-pointer whitespace-nowrap">{child.name}</Link>
            {child.children?.length > 0 ? (
              <ul className="leading-8">
                {child.children.map((grandChild, idx) => (
                  <li key={idx} className="hover:underline">
                    <Link href={grandChild.url} className="cursor-pointer">{grandChild.name}</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500"></p>
            )}
          </div>
        ))}
    </div>
  );
});

export default Hovered;
