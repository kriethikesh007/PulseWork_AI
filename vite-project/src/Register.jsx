import React from 'react'
import { useForm } from 'react-hook-form'
import {z} from "zod"
import {zodResolver} from "@hookform/resolvers/zod"

let schema = z.object({

    name:z.string().min(4,"Min Char should be 3")
})
function Register() {
    let {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver:zodResolver.schema
    })

    function registerUser(data) {
        console.log(data);
        alert("User Created Sucessfully")
    }

    return (

        <>
            <h1>Register</h1>
            <form onSubmit={handleSubmit(registerUser)}>
                <input type="text" placeholder='Enter Name' {...register("name")}/>
                <button type='submit'>Sumbit</button>
            </form>
        </>
    )
}

export default Register


// zod is resposible to add an schema of a form with validations