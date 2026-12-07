import { useState } from "react";
import { useForm } from "react-hook-form";
import { signIn } from "../api/auth";
import { useAuthContext } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const{ formState: {errors, isSubmitting}, register, handleSubmit} = useForm({mode: "onTouched"}); 
    const [signInFailed, setSignInFailed] = useState({value: false, message: ""}); 
    const{setUser} = useAuthContext();
    const navigate = useNavigate();
    
    async function onSubmit(formState){
        setSignInFailed({ value: false, message: "" });
        try {
            const res = await signIn(formState.username, formState.password);
            if(res){
            setUser(formState.username);           
                navigate("/");
            }
        } catch (error) {
            setSignInFailed({value: true, message: error.message})
            
        }
    }

    return (
       <div> 
        {signInFailed.value &&
            <p className="error">{signInFailed.message}</p>
        }
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}  >
            <label htmlFor="username"> Username </label>
            <input type="text" {...register('username', {required: true})}/>
            { errors.username &&
                <p className="error"> UserName is required</p>
            }
            <label htmlFor="password"> Password </label>
            <input type="password" {...register('password', {

                required: "Password is required",
                minLength: {value: 6, message: "Password must be at least 6 characters"}
            })}/>
            { errors.password &&
                <p className="error">{errors.password.message}</p>
            }
            <button disabled={isSubmitting} type="submit">submit</button>
        </form>
        </div>
    );
}
