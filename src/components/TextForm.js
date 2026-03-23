import React, { useState } from 'react'

export default function TextForm(props) {
  const [text, setText] = useState('')

  const handleUpClick = () => {
    const newText = text.toUpperCase()
    setText(newText)
    props.showAlert('Converted to uppercase!', 'success')
  }

  const handleLowClick = () => {
    const newText = text.toLowerCase()
    setText(newText)
    props.showAlert('Converted to lowercase!', 'success')
  }

  const handleClearClick = () => {
    setText('')
    props.showAlert('Text cleared', 'warning')
  }

  const handleCopyClick = () => {
    navigator.clipboard.writeText(text)
    props.showAlert('Copied to clipboard', 'success')
  }

  const handleExtraSpaces = () => {
    const newText = text.split(/\s+/).filter(Boolean).join(' ')
    setText(newText)
    props.showAlert('Extra spaces removed', 'success')
  }

  const handleOnChange = (event) => {
    setText(event.target.value)
  }

  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length
  const chars = text.length
  const readTime = (0.008 * words).toFixed(2)

  return (
    <>
      <div className={`container text-${props.mode === 'dark' ? 'light' : 'dark'}`}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            style={{ backgroundColor: props.mode === 'dark' ? '#2c2f33' : '#ffffff', color: props.mode === 'dark' ? '#ffffff' : '#000000' }}
            value={text}
            onChange={handleOnChange}
            id="myBox"
            rows="8"
          ></textarea>
        </div>
        <button disabled={text.length === 0} className="btn btn-primary my-1 mx-1" onClick={handleUpClick}>Convert to UpperCase</button>
        <button disabled={text.length === 0} className="btn btn-primary my-1 mx-1" onClick={handleLowClick}>Convert to LowerCase</button>
        <button disabled={text.length === 0} className="btn btn-primary my-1 mx-1" onClick={handleCopyClick}>Copy Text</button>
        <button disabled={text.length === 0} className="btn btn-primary my-1 mx-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
        <button disabled={text.length === 0} className="btn btn-danger my-1 mx-1" onClick={handleClearClick}>Clear Text</button>

        <div className="my-4">
          <h2>Your text summary</h2>
          <p>{words} words and {chars} characters</p>
          <p>{readTime} minutes read</p>
          <h2>Preview</h2>
          <p>{text.length > 0 ? text : 'Enter something in the textbox above to preview it here.'}</p>
        </div>
      </div>
    </>
  )
}
