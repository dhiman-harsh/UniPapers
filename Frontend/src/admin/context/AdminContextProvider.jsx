import { createContext, useState } from "react";

export const AdminContext = createContext()

const AdminContextProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null)
    const adminLogin = (data) => {
        localStorage.setItem("sessionId", data.id)
        setAdmin(data)
    }
    const adminLogout = (data = null) => {
        data ? localStorage.removeItem(data.id) : null
        setAdmin()
    }

    const value = {admin, adminLogin, adminLogout}

    return (
        <AdminContext.Provider value={{admin, adminLogin, adminLogout}}>
            {children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider