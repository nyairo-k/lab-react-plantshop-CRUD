import React from "react";

import { useState } from "react";

function NewPlantForm({ onAddPlant }) {

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);


  function handleSubmit(e) {
  e.preventDefault();

  setIsSubmitting(true);
  setError(null);

  const plantData = {
    name: name,
    image: image,
    price: price
  };

  fetch("http://localhost:6001/plants", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(plantData)
  })
    .then(r => {
      if (!r.ok) {
        throw new Error("Failed to create plant");
      }
      return r.json();
    })
    .then(newPlant => {
      onAddPlant(newPlant);
      setIsSubmitting(false);

      // reset form
      setName("");
      setImage("");
      setPrice("");
    })
    .catch(err => {
      console.log(err);
      setError("Submission failed");
      setIsSubmitting(false);
    });
}


  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Plant name" value={name} onChange={e=>setName(e.target.value)} />
        <input type="text" name="image" placeholder="Image URL" value={image} onChange={e=>setImage(e.target.value)} />
        <input type="number" name="price" step="0.01" placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
       <button disabled={isSubmitting}>
  {isSubmitting ? "Adding..." : "Add Plant"}
</button>

{error && <p style={{color:"red"}}>{error}</p>}

      </form>
    </div>
  );
}

export default NewPlantForm;


