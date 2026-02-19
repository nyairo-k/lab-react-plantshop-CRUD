import React, { useEffect, useState } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";



function PlantPage() {

  // state lives here
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlants = React.useMemo(() => {
    if (!searchTerm.trim()) {
      return plants;
    }
    return plants.filter(plant =>
      plant.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [plants, searchTerm]);



  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then(r => r.json())
      .then(data => setPlants(data));
  }, []);

  function handleAddPlant(newPlant) {
  setPlants([...plants, newPlant]);
}

function handleToggleStock(id) {
  const updatedPlants = plants.map(p =>
    p.id === id ? { ...p, soldOut: !p.soldOut } : p
  );

  setPlants(updatedPlants);
}


  return (
    <main>
      <NewPlantForm onAddPlant={handleAddPlant} />
      <Search onSearchChange={setSearchTerm} />
      <PlantList plants={filteredPlants} onToggleStock={handleToggleStock} />

    </main>
  );
}

export default PlantPage;
