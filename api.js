
export async function getItems(id){
    const url = id ? `api/items/${id}` : 'api/'
    
    const res = await fetch(url)

    const data = await res.json()

    if(!res.ok){
        throw {
            message: res.message,
            status: res.status,
            statusText: res.statusText
        }
    }

    return data.items 
}

export async function userLogIn(info){
    const res = await fetch('api/login', {
        method: POST, body: json.parse(info)
    })

    if(!res.ok){
        throw{
            message: res.message,
            status: res.status,
            statusText: res.statusText
        }
    }
    return await res.json()
}

export async function userSignUp(info){
    const res = await fetch('api/signup', {
        method: POST, body: json.parse(info)
    })
    
    if(!res.ok){
        throw{
            message: res.message,
            status: res.status,
            statusText: res.statusText
        }
    }
    return await res.json()
}