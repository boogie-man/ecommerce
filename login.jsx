import { Form, Link, redirect, useActionData, useNavigation } from "react-router-dom";
import { userLogIn } from "./api";
import { oAuth } from "./auth";

export default function UserLogin(){
    const errors = useActionData()
    const navState = useNavigation().state
    return(
        <div>
            <Form method="POST" replace >
                {errors && <div>{errors.message}</div> }
                <label htmlFor="email">Email: <input type="email" required id="email" placeholder="name@domain.com" name="email" /></label>
                <label htmlFor="password">Password: <input type="password" required id="password"  name="password" /></label>
                <div><Link><button>{navState === 'idle' ? 'Log In' : 'Logging In'}</button></Link></div>
            </Form>
            <p>Dont Have an Account? Click <LinK>Here</LinK> to sing up</p>
        </div>
    )
}

export async function action({request}){
    const formdata = request.formData()
    try{
        const data = Object.entries(formdata)
        await userLogIn(data)
        const nav = redirect('/')
        nav.body = true
        return nav
    }
    catch(error){
        return error.message
    }
    
}

export async function loader({request}){
    return await oAuth(request)
}