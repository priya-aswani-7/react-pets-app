const PetList = (props) => {
    const {pets, handleSelect, handleFormView} = props;

    return <div>
        <h1>Pet List</h1>
        { pets.length === 0 ? 
            <h2>No Pets Yet</h2>
            : 
            <ul>
                {pets.map((pet) => 
                <li key={pet._id} 
                style={{ cursor: 'pointer', color: "#646CFF" }} 
                onClick={() => handleSelect(pet)}>{pet.name}</li>)}
            </ul>
        }
         <button onClick={handleFormView}>
        {props.isFormOpen ? 'Close Form' : 'New Pet'}
      </button>
    </div>
}

export default PetList;