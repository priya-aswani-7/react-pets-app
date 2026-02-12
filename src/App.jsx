// src/App.jsx

import { useEffect, useState } from "react";
import * as petService from "./services/petService";
import "./App.css";
import PetList from "./components/PetList";
import PetDetail from "./components/PetDetail";
import PetForm from "./components/PetForm";
const App = () => {
  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleUpdatePet = async (formData, petId) => {
  try {
    const updatedPet = await petService.update(petId, formData);

    if (updatedPet.err) {
      throw new Error(updatedPet.err);
    }

    const updatedPetList = pets.map((pet) => (
      pet._id !== updatedPet._id ? pet : updatedPet
    ));
    setPets(updatedPetList);
    setSelectedPet(updatedPet);
    setIsFormOpen(false);
  } catch (err) {
    console.log(err);
  }
};

  const handleSelect = (pet) => {
    setSelectedPet(pet);
  }

  const handleFormView = (pet) => {
    if(!pet._id) setSelectedPet(null)
    setIsFormOpen(!isFormOpen)
  }

  const handleAddPet = async (pet) => {
    try {
      const newPet = await petService.create(pet)
      setPets([...pets, newPet])
      setIsFormOpen(false)
    } catch(err) {
      console.log(err)
    }
  }

  const handleDeletePet = async(id) => {
    try {
      const deletedPet = await petService.destroy(id);

      if (deletedPet.err) {
        throw new Error(deletedPet.err);
      }

      setPets(pets.filter((pet) => pet._id !== deletedPet._id));
      setSelectedPet(null);
      setIsFormOpen(false);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const fetchedPets = await petService.index();
        setPets(fetchedPets);
      } catch(err) {
        console.log(err)
      }
    }
    fetchPets();
  }, [])

  return (
    <>
      <PetList pets={pets} handleSelect={handleSelect} handleFormView={handleFormView}/>
      {isFormOpen ? (
        <PetForm handleAddPet={handleAddPet} handleUpdatePet={handleUpdatePet} selectedPet={selectedPet}/>
      ) : (
        <PetDetail selectedPet={selectedPet} handleFormView={handleFormView} handleDeletePet={handleDeletePet} />
      )}
    </>
  )
};

export default App;
