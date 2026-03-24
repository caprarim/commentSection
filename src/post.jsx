
import { useState } from "react";

function Post({ imageSrc }) {
    const storageKey = `${imageSrc}`;

    const storageKey2 = `SavedComment_${imageSrc}`


    let [heart, setHeart] = useState(localStorage.getItem(storageKey))

    let [isCommentsDisplay, setCommentsDisplay] = useState(false)

    let [myVal, setMyVal] = useState("")

    let [myComments, setMyComments] = useState(JSON.parse(localStorage.getItem(storageKey2)) || [])

    function likeCar() {
        const newHeart = heart === "🤍" ? "❤️" : "🤍";

        setHeart(newHeart);
        localStorage.setItem(storageKey, newHeart)

    }



    function openComments() {
        setCommentsDisplay(true)
    }

    function handleCommentChange(e) {
        setMyVal(e.target.value)

    }

    function addComment() {
        setMyComments(v => [...v, myVal])
        setMyVal("")

        if (myVal == "") {
            return
        }

        try {


            if (localStorage.getItem(storageKey2) === "") {
                throw new Error("Problem occured")

            }

        }

        catch (error) {
            console.error(error.message)
        }




    }

    localStorage.setItem(storageKey2, JSON.stringify(myComments))


    function closeCommentSection() {
        setCommentsDisplay(false)
    }


    function clearComments() {
        localStorage.removeItem(storageKey2)
        setMyComments([])
        setMyVal("")
    }





    return (
        <>


            <div className="post-card">

                <div className="post-image-container">
                    <img src={imageSrc} className="cars" alt="Car" />
                    <div className="comments-container">
                        <div className="comments"
                            style={isCommentsDisplay ? { display: "block" } : { display: "none" }}>
                            <input placeholder="Enter a comment" className="myInput" value={myVal} onChange={handleCommentChange}></input><br /><br />
                            <button onClick={addComment} className="mySubmit">Submit</button>
                            {localStorage.getItem(storageKey2) == "[]" ? <p>No comments yet</p> : JSON.parse(localStorage.getItem(storageKey2)).map((item) => <p>{item}</p>)}
                            <div className="myCrossContainer">
                                <button className="myCrosss" onClick={closeCommentSection}>❌</button>
                            </div>
                            <button className="clear" onClick={clearComments}>clear</button>
                        </div>

                    </div>

                </div>

                <div className="post-actions">
                    <button onClick={likeCar} className="myBtns">
                        {localStorage.getItem(storageKey) || "🤍"}
                    </button>

                    <button className="myBtns" onClick={openComments}>💬</button>

                </div>
            </div>






        </>
    )
}

export default Post