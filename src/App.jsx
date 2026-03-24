
import Comments from './CommentsSections.jsx'
import Signup from './signUpPage.jsx'
import Login from './mylogin.jsx';

import Forgotpass from './forgotpass.jsx'

import {
  HashRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';

function App() {

  return (
    <>



      <Router>
        <Routes>
          <Route path='/' element={<Signup />} />
          <Route path='/insta' element={<Comments />} />
          <Route path='/loginpg' element={<Login />} />
          <Route path='/Forgotpass' element={<Forgotpass></Forgotpass>}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
