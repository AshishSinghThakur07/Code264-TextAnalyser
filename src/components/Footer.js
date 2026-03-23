import React from 'react'

export default function Footer(props) {
  const footerClass = props.mode === 'dark' ? 'bg-dark text-light' : 'bg-light text-dark';

  return (
    <footer className={`${footerClass} text-center text-lg-start mt-4`}>
      <div className="text-center p-3">
        Made with React JS during the CODE-264 WEB DEV REVISION SERIES.
      </div>
    </footer>
  )
}
