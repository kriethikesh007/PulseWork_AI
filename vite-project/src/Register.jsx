import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

let schema = z.object({
    name: z.string().min(3, "Min Char should be 3"),
    email: z.email(),
    DOB: z.iso.date()
        .refine(
            (date) => date <= new Date().toISOString().slice(0, 10),
            "DOB cannot be in the future"
        ),
    pwd: z.string().min(8, "Password should be 8 characters long")
        .regex(/[a-z]/, "At least one lowercase letter required")
        .regex(/[A-Z]/, "At least one uppercase letter required")
        .regex(/[!@#$%^&*(),.?":{}|<>]/, "At least one special character required")
})
function Register() {
    let {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema)
    })

    function registerUser(data) {
        console.log(data);
        alert("User Created Sucessfully")
    }

    return (

        <>
            <div className='register_page'>
                <div className="register_card">
                    <h1>Register</h1>
                    <form onSubmit={handleSubmit(registerUser)}>
                        <p>Name :</p>
                        <input type="text" placeholder='Enter Name' {...register("name")} />
                        {errors.name && (
                            <p style={{ color: "red" }}>
                                {errors.name.message}
                            </p>
                        )}
                        <p>Email :</p>
                        <input type="email" placeholder='Enter Email' {...register("email")} />

                        {errors.email && (
                            <p style={{ color: "red" }}>
                                {errors.email.message}
                            </p>
                        )}
                        <p>DOB:</p>
                        <input type="date" {...register("DOB")} />
                        {errors.DOB && (
                            <p style={{ color: "red" }}>
                                {errors.DOB.message}
                            </p>
                        )}
                        <p>Password :</p>
                        <input type="password" placeholder='Enter Password' {...register("pwd")} />
                        {errors.pwd && (
                            <p style={{ color: "red" }}>
                                {errors.pwd.message}
                            </p>
                        )}
                        <br></br>
                        <button type='submit'>Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Register


// zod is resposible to add an schema of a form with validations