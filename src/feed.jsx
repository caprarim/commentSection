import { useState } from "react"
import Post from './post.jsx'
import { useNavigate } from "react-router"


function MyFeed() {
    let nav = useNavigate()
    let [isDetailsDisplay, setDetailsDisplay] = useState(false)
    let [currentTime, setCurrentTime] = useState("")

    function openSettings() {
        setDetailsDisplay(true)
    }


    function showTime() {
        let myH = String(new Date().getHours()).padStart(2, '0')
        setCurrentTime(myH)

        let myM = String(new Date().getMinutes()).padStart(2, '0')
        if (currentTime === myH) {
            setCurrentTime(`${myH}:${myM}`)
        }
        let myS = String(new Date().getSeconds()).padStart(2, '0')

        if (currentTime.includes(myM)) {
            setCurrentTime(`${myH}:${myM}:${myS}`)
        }
    }
    setTimeout(showTime, 1200)


    function removeSettings() {
        setDetailsDisplay(false)

    }

    function logOut() {
        nav("/loginpg")
    }

    function deleteAcc() {
        localStorage.clear()
        nav("/")
    }
    return (
        <>
            <div className="myProjectC">
                <h1 className="myproject">my cars</h1>
                <p className="myTime">{currentTime}</p>
            </div>
            <div className="settingsC">
                <div className="settings" onClick={openSettings}>⚙️</div>
                <div className="accountDetails" style={isDetailsDisplay ? { display: "block" } : { display: "none" }}>
                    <p className="name"><span className="n3meMsg">name:</span>{localStorage.getItem("Name")}</p>
                    <p className="user"><span className="n3meMsg">username:</span>{localStorage.getItem("username")}</p>
                    <p className="mail"><span className="n3meMsg">Email:</span>{localStorage.getItem("Email")}</p>
                    <p className="pass"><span className="n3meMsg">Old password:</span>{localStorage.getItem("Pass")}</p>
                    <h1 className="pass">
                        <span className="n3meMsg">
                            New password:</span>{localStorage.getItem("newPass") === null ? <p>No new password</p> : localStorage.getItem("newPass")}</h1>
                    <button className="logOut" onClick={logOut}>Log out</button>
                    <button className="logOut" onClick={deleteAcc}>Delete account</button>
                    <button className="myCross" onClick={removeSettings}>❌</button>
                </div>
            </div>
            <div className="feed-container">
                <Post imageSrc={`${import.meta.env.BASE_URL}bmw916.jpg`}></Post>
                <Post imageSrc={`${import.meta.env.BASE_URL}koeinsegg.jpg`}></Post>
                <Post imageSrc={`${import.meta.env.BASE_URL}mercedes.jpg`}></Post>
            </div>

        </>
    )
}

export default MyFeed
