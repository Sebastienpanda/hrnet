import Header from "../components/Header.tsx";
import Navigation from "../components/Navigation.tsx";
import Employees from "../features/employees/Employees.tsx";

export default function Home() {
    return (
        <>
            <Header/>
            <Navigation/>
            <Employees/>
        </>
    );
}