import PhotoDetails from './pages/photo-details'
import PhotoGrid from './pages/photo-grid'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <div className='text-center font-bold text-xl lg:text-3xl mt-1 mb-3'>IA02 - Nguyen Thanh Nhan - 22127304</div>
      <Routes>
        <Route path='/' element={<PhotoGrid />} />
        <Route path='/photos'>
          <Route index element={<PhotoGrid />} />
          <Route path=':id' element={<PhotoDetails />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
