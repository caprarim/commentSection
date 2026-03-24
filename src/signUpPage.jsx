import { useNavigate } from "react-router-dom"

import { useState } from "react"
function Signup() {
    let navigate = useNavigate()

    let [myEmailValue, setMyEmailValue] = useState("")

    let [myPassValue, setMyPassValue] = useState("")

    let [myNameValue, setMyNameValue] = useState("")

    let [myUserNameValue, setMyuserNameValue] = useState("")

    let [isErrorOutline, setErrorOutline] = useState(false)

    let [isPassOutline, setPassOutline] = useState(false)

    let [isNameOutline, setNameOutline] = useState(false)

    let [isUserNameOutline, setUserNameOutline] = useState(false)

    let [mySubmitColor, setMySubmitColor] = useState(true)

    let [myTest, setMyTest] = useState("")


    function signUp() {
        let indentation = " "

        if (
            myPassValue.length >= 5
            &&
            !myPassValue.includes(indentation)
            &&
            myNameValue.length >= 5
            &&
            !myNameValue.includes(indentation)
            &&
            myUserNameValue.length >= 5
            &&
            !myUserNameValue.includes(indentation)
            &&
            !isErrorOutline
        ) {

            navigate("/insta")

        }

        if (myPassValue == "") {
            setPassOutline(true)

        }

        if (!myPassValue == "" && myPassValue.length > 5) {
            setPassOutline(false)
        }

        if (myEmailValue == "") {
            setErrorOutline(true)
        }

        if (!myEmailValue == "" && myEmailValue.length > 5 && myEmailValue.includes("@") && myEmailValue.includes(".")) {
            setErrorOutline(false)
        }

        if (myNameValue == "") {
            setNameOutline(true)
        }

        if (myNameValue !== "" && myNameValue.length > 5) {
            setNameOutline(false)
        }

        if (myUserNameValue == "") {
            setUserNameOutline(true)
        }

        if (myUserNameValue !== "" && myUserNameValue.length > 5) {
            setUserNameOutline(false)
        }

        if (isUserNameOutline || isNameOutline || isErrorOutline || isPassOutline) {
            setMySubmitColor(false)
        }


    }

    function handleEmailValue(e) {
        let indentation = " "
        let myVal = e.target.value
        setMyEmailValue(myVal)

        console.log(myVal.length)

        if (myVal.length >= 30 && /[abcdefghijklmnopqrstuvwxyz]/.test(myVal)) {
            setMyEmailValue("")
            window.alert("Please make sure your email is 6-30 words!")
        }

        if (myVal.length < 30 && myVal.length >= 5 && /[@]/.test(myVal) && /[.]/.test(myVal) && /[abcdefghijklmnopqrstuvwxyz]/.test(myVal)) {
            setErrorOutline(false)
            setMySubmitColor(true)
            localStorage.setItem("Email", myVal)
        }

        if (myVal.length < 5 || myVal.includes(" ")) {
            setErrorOutline(true)
        }

    }

    function handlePasswordValue(e) {
        setMyPassValue(e.target.value)
        let indentation = " "

        if (myPassValue.length < 5 || myPassValue.includes(indentation)) {
            setPassOutline(true)
            setMySubmitColor(false)
        }
        else {
            setPassOutline(false)
            localStorage.setItem("Pass", e.target.value)
            setMySubmitColor(true)
        }



    }

    function handleNameValue(e) {
        let value = e.target.value
        setMyNameValue(value)
        let indentation = " "
        if (value.length < 5 || value.includes(indentation)) {
            setNameOutline(true)
            setMySubmitColor(false)
        }
        else {
            setNameOutline(false)
            setMySubmitColor(true)
            localStorage.setItem("Name", value)
        }


    }

    function handleUserNameValue(e) {
        let Val = e.target.value
        setMyuserNameValue(Val)

        let indentation = " "

        if (Val.length < 5 || Val.includes(indentation)) {
            setUserNameOutline(true)
            setMySubmitColor(false)
        }
        else {
            setUserNameOutline(false)
            setMySubmitColor(true)
            localStorage.setItem("username", Val)
        }


    }

    function login() {

        navigate("/loginpg")

    }
    return (
        <>
            <div className="mainContainer">

                <div className="h1Container">
                    <h1 className="myH1">Get started</h1>
                </div>

                <div className="signUpContainer">
                    <div className="signUpMsg">Sign up to see photos and videos from your friends.</div>
                </div>


                <div className="emailContainer">
                    <h1 className="emailMsg">Email Address</h1>
                </div>

                <div className="inputContainer1">
                    <input className="myEmail" placeholder="Email address"
                        value={myEmailValue} onChange={handleEmailValue}
                        style={isErrorOutline ? { borderColor: "hsl(6, 79%, 61%)" } : { borderColor: "hsl(203, 92%, 75%)" }}></input>
                </div>

                <div className="passwordMsgContainer">
                    <h1 className="passwordMsg">Password</h1>
                </div>

                <div className="inputContainer2">
                    <input className="myPassword" placeholder="Password" type="password"
                        onChange={handlePasswordValue} value={myPassValue}
                        style={isPassOutline ? { borderColor: "hsl(6, 79%, 61%)" } : { borderColor: "hsl(203, 92%, 75%)" }}></input>
                </div>

                <div className="nameMsgContainer">
                    <h1 className="nameMsg">Name</h1>
                </div>

                <div className="inputContainer3">
                    <input className="myName" placeholder="Name"
                        value={myNameValue} onChange={handleNameValue}
                        style={isNameOutline ? { borderColor: "hsl(6, 79%, 61%)" } : { borderColor: "hsl(203, 92%, 75%)" }}></input>
                </div>

                <div className="userNameMsgContainer">
                    <h1 className="userNameMsg">Username</h1>
                </div>

                <div className="inputContainer4">
                    <input className="myUserName" placeholder="Username" value={myUserNameValue} onChange={handleUserNameValue}
                        style={isUserNameOutline ? { borderColor: "hsl(6, 79%, 61%)" } : { borderColor: "hsl(203, 92%, 75%)" }}></input>
                </div>

                <div className="submitBtnContainer">
                    <button className="submitBtn" onClick={signUp}
                        style={mySubmitColor ? { background: "hsl(214, 90%, 43%)" } : { background: "red" }}>Submit</button>
                </div>

                <div className="loginBtnContainer">
                    <button className="loginBtn" onClick={login}>I already have an account</button>
                </div>
            </div>
        </>
    )
}

export default Signup