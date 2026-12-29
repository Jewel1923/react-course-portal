import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header/Header';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Inventory from './components/Inventory/Inventory';
import NotFound from './components/NotFound/NotFound';
import Home from './components/Home/Home';
import ShowCourses from './components/ShowCourses/ShowCourses';
import Homepage from './components/HomePage/Homepage';
import Footer from './components/Footer/Footer';
import About from './components/About/About';


function App() {
  return (
    <div className="App">
      <Router>
        <Header></Header>
        <Home></Home>
        <Switch>
          <Route exact path="/">

            <Homepage></Homepage>
            <About></About>
          </Route>
          <Route path="/home">
            <Homepage></Homepage>
            <About></About>
          </Route>
          <Route path="/support">
            <Inventory></Inventory>
          </Route>
          <Route path="/show">
            <ShowCourses></ShowCourses>
          </Route>
          <Route path="/about">
            <About></About>
          </Route>
          <Route path="*">
            <NotFound></NotFound>
          </Route>
        </Switch>
        <Footer></Footer>
      </Router>


    </div>
  );
}

export default App;
