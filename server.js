import { createServer, Model, Response } from "miragejs"


createServer({
    models: {
        items: Model,
        users: Model
    },

    seeds(server) {
        server.create('item', {name: 'shirt', imageUrl: `src/assets/images/men_shirt.png`, price: 85, category: 'tops', type:'men' , stock:4 , id:1})
        server.create('item', {name: 'jeans', imageUrl: 'src/assets/images/denims.png', price: 56, category: 'trousers', type: 'ladies', stock: 5, id:2})
        server.create('item', {name: 'shoes', imageUrl: 'src/assets/images/men_shoes.png', price: 52, category: 'footwears' , type:'men' , stock: 5, id:3})
        server.create('item', {name: 'shorts', imageUrl: 'src/assets/images/shorts_men.png', price:63 , category: 'trousers', type:'ladies' , stock: 0, id:4})
        server.create('item', {name: 'hat', imageUrl: 'src/assets/images/long_skirt.png', price:54 , category: 'bottoms' , type:'all' , stock:12 , id:5})
        server.create('item', {name: 'jacket', imageUrl: 'src/assets/images/mens_jacket.png', price: 22, category:'tops' , type:'men' , stock: 2, id:6})
        server.create('item', {name: 'skirt', imageUrl: 'src/assets/images/skirt.png', price:42 , category: 'bottoms' , type: 'ladies', stock:5 , id:7})
        server.create('item', {name: 'boots', imageUrl: 'src/assets/images/black_shoes.png', price:85 , category: 'footwears' , type:'all' , stock:17 , id:8})
        server.create('item', {name: 'jeans', imageUrl: 'src/assets/images/men_jeans.png', price: 63, category:'trousers' , type: 'men', stock:7 , id:9})
        server.create('item', {name: 'shirt', imageUrl: 'src/assets/images/men_shirt_long.png', price: 23, category:'tops' , type:'men' , stock:25 , id:10})
    },

    routes() {
        this.namespace = "api"
        this.logging = false
        // this.timing = 2000

        this.get("/", (schema, request) => {
            // return new Response(400, {}, {error: "Error fetching data"})
            return schema.items.all()
        })

        this.get("/items/id", (schema, request) => {
            const id = request.params.id
            return schema.items.find(id)
        })

       this.post('/signup',(schema, request) => {
        let attrs = JSON.parse(request.requestBody)
        
        if(attrs.password.length < 6){
            return Response(400, {}, {message: 'password must be at least 6 characters long'} )
        }

        if(attrs.password != attrs.password_confirm){
            return Response(400, {}, {message: 'Passwords do not match'})
        }
        return schema.users.create(attrs)
       } )
       this.post('/login',(schema,request) => {
        let attrs = JSON.parse(request.requestBody)
        let user = schema.items.findBy(attrs)
        if(!user){
            return Response(400, {}, {message: 'invalid email and or password. please try again'} )
        }
        return 
       } )
    }
})