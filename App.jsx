import './App.css'
import Home, {loader as HomePageLoader} from './homepage'
import Cart from './cart'
import Category from './categories'
import UserProfile from './user'
import Layout from './layout'
import ProductDetails, {loader as ProductDetailsLoader} from './productdetails'
import UserLogin, {action as loginAction, loader as loginLoader } from './login'
import CreateAccount, {action as signupAction} from './signup'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import './server'
import { oAuth } from './auth'
import ErrorPage from './error'



const ROUTER = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Layout />} errorElement={<ErrorPage />}>
      <Route index element={<Home />} loader={HomePageLoader} errorElement={<ErrorPage />} />
      <Route path='/items/:id' element={<ProductDetails />} loader={ProductDetailsLoader} errorElement={<ErrorPage />} />
      <Route path='cart' element={<Cart />} errorElement={<ErrorPage />} />
      <Route path='categories' element={<Category />} errorElement={<ErrorPage />} />
      <Route path='user' element={<UserProfile />} loader={async ({request}) => {await oAuth(request)}} errorElement={<ErrorPage />} />
      <Route path='login' element={<UserLogin />} action={loginAction} loader={loginLoader} errorElement={<ErrorPage />}  />
      <Route path='signup' element={<CreateAccount />} action={signupAction} errorElement={<ErrorPage />}  />
    </Route> 
))



function App() {

  return <RouterProvider router={ROUTER} />
}

export default App
