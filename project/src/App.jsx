
// import React from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Register from './pages/Register'
// import Login from './pages/Login'
// // import BlogList from './pages/BlogList'        
// // import SingleBlog from './pages/SingleBlog'    
// import CreateEditBlog from './pages/Editblog'
// import Nav from './components/Nav'
// import BlogList from './pages/Bloglist'
// import SingleBlog from './pages/Singleblog'

// export default function App(){
//   return (
//     <div>
//       <Nav />
//       <Routes>
//         {/* <Route path='/' element={<BlogList />} />         */}
//         <Route path='/' element={<BlogList />} />
//         <Route path='/register' element={<Register />} />
//         <Route path='/login' element={<Login />} />
//         <Route path='/posts/create' element={<CreateEditBlog />} />
//         <Route path='/posts/edit/:id' element={<CreateEditBlog edit />} />
//         {/* <Route path='/posts/:id' element={<SingleBlog />} /> */}
//         <Route path='/posts/:id' element={<SingleBlog />}/>
//       </Routes>
//     </div>
//   )
// }
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
// import BlogList from './pages/BlogList'
// import SingleBlog from './pages/SingleBlog'
// import EditBlog from './pages/EditBlog'
import Register from './pages/Register'
import Login from './pages/Login'
import BlogList from './pages/Bloglist'
import SingleBlog from './pages/Singleblog'
import EditBlog from './pages/Editblog'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Routes>
          {/* <Route path="/" element={<BlogList />} /> */}
          <Route path='/' element={<BlogList />}/>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/posts/create" element={<EditBlog edit={false} />} /> */}
          <Route path='/posts/create' element={<EditBlog  edit={false}/>}/>
          <Route path="/posts/edit/:id" element={<EditBlog edit={true} />} />
          {/* <Route path="/posts/:id" element={<SingleBlog />} /> */}
          <Route path='/posts/:id' element={<SingleBlog />}/>
        </Routes>
      </main>
    </div>
  )
}
