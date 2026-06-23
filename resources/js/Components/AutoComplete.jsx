import React, { useEffect, useState } from "react";

const AutocompleteSelect = ({ items, onSelect, defaultValue }) => {    

  const check = items.find((item)=>item.key===defaultValue)?.name;  

  const [query, setQuery] = useState(""); // For the search query
  const [filteredItems, setFilteredItems] = useState(items); // Filtered list based on query
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Track if the dropdown is open

   // Sync defaultValue with query on initial render or when defaultValue changes
   useEffect(() => {
    const defaultItem = items.find((item) => item.key === defaultValue);
    if (defaultItem) {
      setQuery(defaultItem.name);
    }
  }, [defaultValue, items]);

  // Handle input change to filter items based on the query
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    let matches = []; // Define matches here

    if (value.trim() === "") {
      setFilteredItems(items); // Show all items if query is empty
    } else {
      matches = items.filter(item =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredItems(matches);
    }

    // Open dropdown if there are filtered items
    setIsDropdownOpen(matches.length > 0);
  };

  // Handle item selection from the dropdown
  const handleSelectItem = (item) => {
    setQuery(item.name); // Update the query with the selected item
    setIsDropdownOpen(false); // Close the dropdown
    onSelect(item); // Pass the selected item to the parent
  };

  const handleBlur = () => {
    // Close the dropdown when input loses focus (with a small delay for click events)
    setTimeout(() => setIsDropdownOpen(false), 200);
  };

  // useEffect(() => {
  //   if (defaultValue) {
  //     items.find((item) => item.key === defaultVaue)
  //   }
  // }, [defaultValue])

  return (
    <div className="relative w-full">
      {/* Input field for search */}
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        onFocus={() => setIsDropdownOpen(true)} // Open dropdown when input is focused
        onBlur={handleBlur} // Close dropdown when input loses focus
        placeholder={`Search an option`}
        className="form-control rounded-2 bg-gray-50 mb-2 w-full"
      />

      {/* Autocomplete dropdown */}
      {isDropdownOpen && filteredItems.length > 0 && (
        <ul className="absolute z-10 w-full -mt-2 bg-white border border-gray-300 rounded-md shadow-md max-h-60 overflow-y-auto">
          {filteredItems.map((item) => (
            <li
              key={item.id}
              onClick={() => handleSelectItem(item)}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AutocompleteSelect;
