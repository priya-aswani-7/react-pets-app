import { useState } from "react"

const PetForm = (props) => {
    const {handleAddPet, selectedPet} = props
    const initialState = {
    name: "",
    age: "",
    breed: "",
  }
    const [formData, setFormData] = useState(
    selectedPet ? selectedPet : initialState
  )

    const handleChange = (event) => {
        setFormData({...formData, [event.target.name]: event.target.value})
    }

   const handleSubmit = (evt) => {
     evt.preventDefault();
     if (props.selectedPet) {
       props.handleUpdatePet(formData, props.selectedPet._id);
     } else {
       props.handleAddPet(formData);
     }
   };


    return <div>
        <form>
        <label htmlFor="name"> Name </label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <label htmlFor="age"> Age </label>
        <input
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
        />
        <label htmlFor="breed"> Breed </label>
        <input
          id="breed"
          name="breed"
          value={formData.breed}
          onChange={handleChange}
        />
         <button type="submit" onClick={(event) => handleSubmit(event)}>
          {props.selectedPet ? 'Update Pet' : 'Add New Pet'}
        </button>
        </form>
    </div>
}

export default PetForm