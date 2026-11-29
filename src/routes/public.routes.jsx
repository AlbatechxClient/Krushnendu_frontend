import { Route } from 'react-router-dom'

import MainLayout from '../layout/MainLayout'
import NotFound from '../NotFound'

import Home from '../website/pages/Home'
import Interviews from '../website/pages/Interviews'
import Music from '../website/pages/Music'
import Gallery from '../website/pages/Gallery'
import Contact from '../website/pages/Contact'

const PublicRoutes = (
  <Route path='/' element={<MainLayout />}>
    <Route index element={<Home />} />
    <Route path='interviews' element={<Interviews />} />
    <Route path='music' element={<Music />} />
    <Route path='gallery' element={<Gallery />} />
    <Route path='contact' element={<Contact />} />
    <Route path='*' element={<NotFound />} />
  </Route>
)

export default PublicRoutes
