// src/components/PetDetail/PetDetail.jsx

const PetDetail = (props) => {
  if (!props.selectedPet)
    return (
      <div className="details-container">
        <h1>NO DETAILS</h1>
      </div>
    );

  return (
    <div className="details-container">
      <h1>{props.selectedPet.name}</h1>
      <h2>Breed: {props.selectedPet.breed}</h2>
      <h2>
        Age: {props.selectedPet.age} year{props.selectedPet.age > 1 ? 's' : ''} old
      </h2>

      <div className="button-container">
        <button onClick={() => props.handleFormView(props.selectedPet)}>
          Edit Pet
        </button>
        <button onClick={() => props.handleDeletePet(props.selectedPet._id)}>
          Delete Pet
        </button>
      </div>
    </div>
  );
};

export default PetDetail;
