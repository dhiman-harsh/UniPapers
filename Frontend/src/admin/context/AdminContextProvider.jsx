import { createContext, useState } from "react";

export const AdminContext = createContext()

const AdminContextProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null)
    const adminLogin = (id) => {
        localStorage.setItem("sessionId", id)
        setAdmin(id)
    }
    const adminLogout = () => {
        localStorage.removeItem("sessionId")
        setAdmin(null)
    }

    const value = {admin, adminLogin, adminLogout}

    return (
        <AdminContext.Provider value={{admin, adminLogin, adminLogout}}>
            {children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider