import React, { useState } from "react";

function Dropdown() {
  const [activeMenu, setActiveMenu] = useState(null);

  const items = {
    new: {
      title: "New",
      columns: [
        {
          heading: "",
          links: ["All New", "New This Week"],
        },
        {
          heading: "",
          links: [
            "New Dresses",
            "New Tops",
            "New Denim",
            "New Sweaters",
            "New Outerwear",
            "New Shoes",
            "New Bags",
          ],
        },
        {
          heading: "",
          links: [
            "The Fall Edit",
            "Fall Dresses",
            "The Essentials Edit",
            "Date Night",
            "Lace",
            "Silk",
            "Polka Dots",
          ],
        },
      ],
      images: [
        { src: "./images/n2.webp", caption: "The Fall Edit" },
        { src: "./images/n1.webp", caption: "Ref x Camille Rowe" },
      ],
    },
    clothing: {
      title: "Clothing",
      columns: [
        {
          links: ["All Clothing", "New Clothing", "Bestsellers", "Back in Stock"],
        },
        {
          links: ["Dresses", "Tops", "Pants", "Skirts", "Jeans", "Shorts", "Jumpsuits"],
        },
        {
          links: ["Sweaters", "Outerwear", "Swim", "Loungewear", "Socks"],
        },
        {
          links: ["Petites", "Extended Sizes"],
        },
      ],
      images: [
        { src: "./images/c1.webp", caption: "Bestsellers" },
        { src: "./images/c2.webp", caption: "Two-Piece Sets" },
      ],
    },
    // ...add the other menus here
  };

  return (
    <nav className="relative bg-white border-b border-gray-200">
      <div className="flex justify-center space-x-8 py-4 font-medium text-gray-800">
        {Object.entries(items).map(([key, item]) => (
          <div
            key={key}
            className="relative"
            onMouseEnter={() => setActiveMenu(key)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button className="hover:underline">{item.title}</button>

            {activeMenu === key && (
              <div
                className="absolute left-0 top-full w-screen bg-white shadow-md border-t border-gray-200 z-50"
                onMouseEnter={() => setActiveMenu(key)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <div className="max-w-6xl mx-auto grid grid-cols-4 gap-8 py-8 px-10">
                  {item.columns.map((col, i) => (
                    <div key={i}>
                      {col.heading && <h4 className="font-semibold mb-2">{col.heading}</h4>}
                      <ul className="space-y-2">
                        {col.links.map((link, j) => (
                          <li key={j}>
                            <a href="#" className="hover:underline">
                              {link}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className="col-span-1 flex gap-4">
                    {item.images.map((img, idx) => (
                      <div key={idx} className="w-40">
                        <img src={img.src} alt="" className="w-full mb-2" />
                        <p className="text-sm">{img.caption}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}

export default Dropdown;
