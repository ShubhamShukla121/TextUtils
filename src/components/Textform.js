import React, { useState } from 'react'

export default function Textform(props) {
    const handleUpClick = () => {
        // console.log("btn was clicked" +Text);
        const newText = Text.toUpperCase();
        setText(newText);
        if (Text !== "") {
            props.showAlert("Converted into UpperCase", "success")
        }
    }
    const handleLoClick = () => {
        // console.log("btn was clicked" +Text);
        const newText = Text.toLowerCase();
        setText(newText);
        if (Text !== "") {
            props.showAlert("Converted into LowerCase", "success")

        }
       
       
    }

    const handleClearClick = (event) => {
        setText(event.target.value = "");
        if (Text !== "") {
            props.showAlert("Text Cleared", "success")
        }
    }
    const handleOnChange = (event) => {
        console.log("On change");
        setText(event.target.value);

    }
    const handleCopy = () => {
        var text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
        if (Text !== "") {
            props.showAlert("Copied to Clipboard ", "success")
        }

    }
    const handleRemoveSpace = () => {
        let newText = Text.split(/[ ]+/);
        setText(newText.join(""));
        if (Text !== "") {
            props.showAlert(" Extra Spaces Removed", "success")
        }
    }

    const [Text, setText] = useState('');
    return (
        <>
            <div className="container">
                <div>
                    <h1 style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>{props.heading}</h1>
                    <div className="mb-3">

                        <textarea className="form-control" value={Text} id="myBox" onChange={handleOnChange} style={{ backgroundColor: props.mode === 'dark' ? 'gray' : 'white', color: props.mode === 'dark' ? 'white' : '#042743' }} rows="8"></textarea>
                    </div>
                    <button className="btn btn-primary mx-3" onClick={handleUpClick}> Convert To UpperCase</button>
                    <button className="btn btn-primary mx-3" onClick={handleLoClick}> Convert To lowerCase</button>
                    <button className="btn btn-primary" onClick={handleClearClick}> Clear</button>
                    <button className="btn btn-primary mx-3" onClick={handleCopy}> Copy</button>
                    <button className="btn btn-primary mx-3" onClick={handleRemoveSpace}>Remove Extra Space</button>
                </div>
            </div>
            <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
                <h2>Your Text Summary</h2>
                <p>{Text.split(" ").length} words and {Text.length} characters</p>
                <h3>Time required for read</h3>
                <p>{0.008 * Text.split(" ").length} min</p>
            </div>
            <div className="container" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
                <h3>Preview</h3>

                <p>{Text.length > 0 ? Text : "Enter some text in the textbox to preview it "}</p>

            </div>





        </>
    )
}


