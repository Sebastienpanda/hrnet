import {states} from "../../utils/state/state.ts";
import {type ChangeEvent, type FocusEvent, type FormEvent, useState} from "react";
import {Modal} from "react-accessible-modal-hrnet";
import {useEmployeeStore} from "../../store/useEmployeeStore.ts";

export default function Employees() {
    const {addEmployee} = useEmployeeStore();
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        birth: "",
        start: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        department: "",
    });
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const requiredFields = Object.keys(formData);

    const validate = (_name: string, value: string) => {
        if (!value.trim()) {
            return "This field is required";
        }
        return "";
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;
        setFormData((prev) => ({...prev, [name]: value}));

        if (touched[name]) {
            setErrors((prev) => ({...prev, [name]: validate(name, value)}));
        }
    };

    const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;
        setTouched((prev) => ({...prev, [name]: true}));
        setErrors((prev) => ({...prev, [name]: validate(name, value)}));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        const newErrors: { [key: string]: string } = {};
        requiredFields.forEach((field) => {
            const error = validate(field, formData[field as keyof typeof formData]);
            if (error) newErrors[field] = error;
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            console.log("✅ Employee created:", formData);
            addEmployee(formData);
            setIsModalOpen(true);
        } else {
            console.log("❌ Form errors:", newErrors);
        }
    };

    return (
        <main className="main container">
            <h2>Create Employee</h2>

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="Enter first name"
                        value={formData.firstName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.firstName ? "input-error" : ""}
                    />
                    {errors.firstName && <p className="error">{errors.firstName}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder="Enter last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.lastName ? "input-error" : ""}
                    />
                    {errors.lastName && <p className="error">{errors.lastName}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="birth">Date of Birth</label>
                    <input
                        type="datetime-local"
                        id="birth"
                        name="birth"
                        value={formData.birth}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.birth ? "input-error" : ""}
                    />
                    {errors.birth && <p className="error">{errors.birth}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="start">Start of Date</label>
                    <input
                        type="date"
                        id="start"
                        name="start"
                        value={formData.start}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.start ? "input-error" : ""}
                    />
                    {errors.start && <p className="error">{errors.start}</p>}
                </div>

                <fieldset className="form-section">
                    <legend>Address</legend>

                    <div className="form-group">
                        <label htmlFor="street">Street</label>
                        <input
                            type="text"
                            id="street"
                            name="street"
                            value={formData.street}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.street ? "input-error" : ""}
                        />
                        {errors.street && <p className="error">{errors.street}</p>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="city">City</label>
                        <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.city ? "input-error" : ""}
                        />
                        {errors.city && <p className="error">{errors.city}</p>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="state">State</label>
                        <select
                            id="state"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.state ? "input-error" : ""}
                        >
                            <option disabled value="">Select state</option>
                            {states.map((state) => (
                                <option key={state.abbreviation} value={state.abbreviation}>
                                    {state.name}
                                </option>
                            ))}
                        </select>
                        {errors.state && <p className="error">{errors.state}</p>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="zip">Zip Code</label>
                        <input
                            type="text"
                            id="zip"
                            name="zip"
                            value={formData.zip}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.zip ? "input-error" : ""}
                        />
                        {errors.zip && <p className="error">{errors.zip}</p>}
                    </div>
                </fieldset>

                <div className="form-group">
                    <label htmlFor="department">Department</label>
                    <select
                        name="department"
                        id="department"
                        value={formData.department}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.department ? "input-error" : ""}
                    >
                        <option value="">Select department</option>
                        <option value="Sales">Sales</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Human Resources">Human Resources</option>
                        <option value="Legal">Legal</option>
                    </select>
                    {errors.department && <p className="error">{errors.department}</p>}
                </div>

                <button type="submit" className="btn-primary">Create Employee</button>
            </form>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <h2 id="modal-title">Employee Created!</h2>
            </Modal>
        </main>
    );
}