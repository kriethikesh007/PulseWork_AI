import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from 'axios'
import { Navigate } from 'react-router-dom'

let schema = z.object({
    email: z.email(),
    password: z.string().min(8, "Password should be 8 characters long")
        .regex(/[a-z]/, "At least one lowercase letter required")
        .regex(/[A-Z]/, "At least one uppercase letter required")
        .regex(/[!@#$%^&*(),.?":{}|<>]/, "At least one special character required")
})
function Login() {
    let {
        register,
        handleSubmit,  
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema)
    })

    async function loginUser(userCred)
    {   
        try
        {
            let response = await axios.post("http://localhost:3000/login",userCred)
            console.log(response.data)
            localStorage.setItem("token", response.data.Token)
            console.log(response)
            alert("LOGIN SUCCESSFULL")
            Navigate("/")
        }
        catch(err)
        {
            console.log(err)
        }
        
    }

    return (
        <>
            <div className='login_page'>
                <div className="login_card">
                    <form onSubmit={handleSubmit(loginUser)}>
                        <h1>Login</h1>

                        <p>Email :</p>
                        <input type="email" placeholder='Enter Email' {...register("email")} />

                        {errors.email && (
                            <p style={{ color: "#c81e1e" }}>
                                {errors.email.message}
                            </p>
                        )}

                        <p>Password :</p>
                        <input type="password" placeholder='Enter Password' {...register("password")} />

                        {errors.password && (
                            <p style={{ color: "#c81e1e" }}>
                                {errors.password.message}
                            </p>
                        )}


                        <button type='submit'>Submit</button>
                    </form>
                </div>
            </div >
        </>
    )
}

export default Login