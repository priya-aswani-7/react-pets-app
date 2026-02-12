const PetDetail = (props) => {
    const {selectedPet, handleFormView, handleDeletePet} = props

    if(!selectedPet){
        return <div>
            <h1>No Details</h1>
        </div>
    }

    return <div>
        <h1>{selectedPet.name}</h1>
        <h2>Breed: {selectedPet.breed}</h2>
        <h2>Age: {selectedPet.age}</h2>

         <div>
        <button onClick={() => handleFormView(selectedPet)}>
          Edit Pet
        </button>
        <button onClick={() => handleDeletePet(selectedPet._id)}>
          Delete Pet
        </button>
      </div>
    </div>
}

export default PetDetail