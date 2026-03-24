import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
    let nav = useNavigate()
    let indentation = " "
    let [emailOutline, setEmailOutline] = useState(false)

    let [passOutline, setPassOutline] = useState(false)

    let [emailValue, setEmailVal] = useState("")

    let [passValue, setPassVal] = useState("")

    let [isForgotDivDisplay, setForgotDivDisplay] = useState(true)

    function handleEmailChange(e) {
        let val = e.target.value
        setEmailVal(val)
    }

    function handlePassChange(e) {
        let Val = e.target.value
        setPassVal(Val)


    }

    function logged() {
        if (
            emailValue.length >= 5
            && passValue.length >= 5
            && passValue === localStorage.getItem("Pass")
            || passValue === localStorage.getItem("newPass")
            && emailValue === localStorage.getItem("Email")
        ) {
            nav("/insta")
        }
        else {
            setPassOutline(true)
            setEmailOutline(true)
        }
    }

    function redirectToSignUp() {
        nav("/")
    }

    function forgotPass() {
        nav("/Forgotpass")

    }

    return (
        <>
            <div className="loginContainer">
                <h1 className="login">Log in to your account</h1>
            </div>

            <div className="myMailContainer">
                <input className="myE" placeholder="Enter your email or your phone number"
                    style={emailOutline ? { borderColor: "hsl(6, 79%, 61%)" } : { borderColor: "hsl(203, 92%, 75%)" }}
                    value={emailValue} onChange={handleEmailChange}></input>
            </div>

            <div className="myPasssContainer">
                <input type="password" className="myP" placeholder="Enter your password"
                    style={passOutline ? { borderColor: "hsl(6, 79%, 61%)" } : { borderColor: "hsl(203, 92%, 75%)" }}
                    value={passValue} onChange={handlePassChange}></input>
            </div>

            <div className="mySubmitBtnContainer">
                <button className="mySubmittBtn" onClick={logged}>Log in</button>
            </div>


            <div className="forgotPassContainer">
                <button className="forgotPass" onClick={forgotPass}>Forgotten password?</button>

            </div>


            <div className="signUpBtnContainer">
                <button className="signUpBtn" onClick={redirectToSignUp}>Dont have an account? <span className="signUp">Sign up</span></button>
            </div>


        </>

    )
}

export default Login