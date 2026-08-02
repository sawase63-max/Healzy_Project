import { useEffect, useRef, useState } from "react";

export default function LocationSearch() {
  const [query, setQuery] = useState("");
  const [locations, setLocations] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const selectedRef = useRef(false);

  useEffect(() => {
    if (selectedRef.current) {
      selectedRef.current = false;
      return; // stop API after selection
    }

    if (query.length < 3) {
      setLocations([]);
      return;
    }

    const timer = setTimeout(() => {
      fetchLocations();
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const fetchLocations = async () => {
    try {
      const res = await fetch(
         `https://photon.komoot.io/api/?q=${query}`
      );

      const data = await res.json();

      setLocations(data || []);
      setShowDropdown(true);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSelect = (place) => {
    selectedRef.current = true; // 👈 IMPORTANT FLAG

    setQuery(place.display_name);
    setLocations([]);
    setShowDropdown(false);

    console.log("Selected:", place.display_name);
    console.log("Lat:", place.lat);
    console.log("Lng:", place.lon);
  };

  return (
    <div className="w-full flex justify-center">
      <div className="relative w-[47vh]">

        <input
          type="text"
          placeholder="Search location..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          className="w-full px-4 py-2 border-2 bg-white rounded-xl shadow-md outline-none"
        />

        {showDropdown && locations.length > 0 && (
          <div className="absolute w-full bg-white shadow-xl rounded-xl max-h-72 overflow-y-auto z-50">
            {locations.map((place) => (
              <div
                key={place.place_id}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(place);
                }}
                className="p-3 hover:bg-gray-100 cursor-pointer border-b"
              >
                {place.display_name}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}