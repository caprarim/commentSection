import { useState } from "react"
import { useNavigate } from "react-router"


function Forgotpass() {
    let nav = useNavigate()
    let [myVal, setMyVal] = useState("")

    function redirectToLogin() {
        if (myVal === "" || myVal.length < 5) {
            return
        }
        nav("/loginpg")
        localStorage.setItem("newPass", myVal)
    }

    function handlenewPassChange(e) {
        setMyVal(e.target.value)

    }





    return (
        <>
            <div className="forgotC">
                <div className="forgot">
                    <input placeholder="Enter new password" value={myVal} onChange={handlenewPassChange}></input><br /><br />
                    <button className="submitNewPass" onClick={redirectToLogin}>Create</button>
                </div>
            </div>
        </>
    )
}

export default Forgotpass