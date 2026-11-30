import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

let schema = z.object({
    email: z.email(),
    pwd: z.string().min(8, "Password should be 8 characters long")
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

    function loginUser(data) {
        console.log(data);
        alert("User Logined Sucessfully")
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
                        <input type="password" placeholder='Enter Password' {...register("pwd")} />

                        {errors.pwd && (
                            <p style={{ color: "#c81e1e" }}>
                                {errors.pwd.message}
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