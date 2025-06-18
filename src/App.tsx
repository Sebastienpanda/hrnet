import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from "./pages/Home.tsx";
import EmployeeList from "./features/employees/lists/EmployeesList.tsx";

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/employee-list" element={<EmployeeList/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
