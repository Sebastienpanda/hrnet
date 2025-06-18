import DataTable, {type TableColumn} from 'react-data-table-component';
import type {Employee} from "../../../types/employee.ts";
import {useEffect, useMemo, useState} from "react";
import {useEmployeeStore} from "../../../store/useEmployeeStore.ts";
import {NavLink} from "react-router-dom";


const columns: TableColumn<Employee>[] = [
    {name: 'First Name', selector: row => row.firstName, sortable: true},
    {name: 'Last Name', selector: row => row.lastName, sortable: true},
    {name: 'Start Date', selector: row => row.start, sortable: true},
    {name: 'Department', selector: row => row.department, sortable: true},
    {name: 'Date of Birth', selector: row => row.birth, sortable: true},
    {name: 'Street', selector: row => row.street, sortable: true},
    {name: 'City', selector: row => row.city, sortable: true},
    {name: 'State', selector: row => row.state, sortable: true},
    {name: 'Zip Code', selector: row => row.zip, sortable: true},
];

const customStyles = {
    headCells: {
        style: {
            fontWeight: 'bold',
        },
    },
    rows: {
        highlightOnHoverStyle: {
            backgroundColor: '#f1f1f1',
            cursor: 'pointer',
        },
    },
};

export default function EmployeeList() {
    const {employees, loadFromLocalStorage} = useEmployeeStore();
    const [search, setSearch] = useState('');

    useEffect(() => {
        loadFromLocalStorage();
    }, [loadFromLocalStorage]);

    const filtered = useMemo(() => {
        return employees.filter((e) =>
            Object.values(e).some((val) =>
                val.toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [employees, search]);

    return (
        <main className="container employees-list">
            <h2>Current Employees</h2>
            <input
                className="search-input"
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />
            <DataTable
                columns={columns}
                data={filtered}
                pagination
                highlightOnHover
                dense
                responsive
                striped
                customStyles={customStyles}
            />
            <NavLink to="/" className="home-link">Home</NavLink>
        </main>
    );
}
