import { Form, redirect, useActionData, useNavigation, Link } from "react-router-dom";
import { userSignUp } from "./api";


export default function CreateAccount(){
    const errors = useActionData()
    const navState = useNavigation().state
    return(
        <Form method="POST" replace>
            {
                <div>
                    {errors && <div>{errors.message}</div>}
                </div>
            }
            <label htmlFor="first"><input type="text" required id="first" placeholder="Adam" name="firstname" /></label>
            <label htmlFor="last"><input type="text" required id="last" placeholder="Abdullah" name="lastname" /></label>
            <label htmlFor="email"><input type="email" required id="email" placeholder="name@domain.com" name="email" /></label>
            <label htmlFor="password"><input type="password" required id="password"  name="password" /></label>
            <label htmlFor="password_confirm"><input type="password" required id="password_confirm"  name="password_confirm" /></label>
            <Link><button disabled={navState === 'idle'} >{navState === 'submitting' ? 'Signing Up': 'Sign Up'}</button></Link>
        </Form>
    )
}
export async function action({request}){
    //const path = new URL(request.url).pathname

    const data = request.formData()
    try{
        const formData = Object.entries(data)
        await userSignUp(formData)
        const res = redirect('/login') 
        res.body = true
        return res
    }
    catch(error){
        return error.message
    }
    
}
