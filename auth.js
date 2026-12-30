import { redirect } from "react-router-dom"

export async function oAuth(request){
    const loggedIn = false
    if(!loggedIn){
        const path = new URL(request.url).pathname
        const res = redirect( `/login?redirect=${path}`)
        res.body = true
        return res
    }
    return null
}