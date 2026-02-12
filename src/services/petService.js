// src/services/petService.js

const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/pets`;

// GET all pets
export const index = async () => {
    try {
        const res = await fetch(BASE_URL);
        return res.json();
    } catch(err){
        console.log(err);
    }
}

// GET one pet
export const show = async(id) => {
    try {
        const res = await fetch(`${BASE_URL}/${id}`)
        return res.json()
    } catch(err){
        console.log(err)
    }
}

// POST a pet
export const create = async(pet) => {
    try {
        const res = await fetch(BASE_URL, 
            {   
                method: 'POST', 
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pet)
            })
        return res.json();
    } catch(err){
        console.log(err)
    }
}

export const update = async(id, newPet) => {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newPet)
        })

        return res.json()
    } catch(err) {
        console.log(err)
    }
}

export const destroy = async (id) => {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        })

        return res.json();
    } catch(err){
        console.log(err)
    }
}