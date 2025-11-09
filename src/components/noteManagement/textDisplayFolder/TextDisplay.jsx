import React from 'react';
import './TextDisplay.css'

const TextDisplay = (props) => {
  const myUser = props.currentUser ? props.currentUser : {};
  const myOpenFiles = props.openFiles ? props.openFiles : [];

  return (
    <>

      {
        myUser && myOpenFiles.map((file, fIndex) => (
          <div key={fIndex} className="note-display">
            {
              file.textBlocks.filter(block => block != null)
                .map((block, i) => (
                  <span key={i} style={block.style}>
                    {block.text}
                  </span>
                ))
            }
          </div>
        ))
      }



      {/* {
        props.openFiles.map((file, fIndex) => (
          <div key={fIndex} className="note-display">
            {file.textBlocks.map((block, i) => (
              <span key={i} style={block.style}>
                {block.text}
              </span>
            ))}
          </div>
        ))
      } */}

      {/* <div className="basic-note">
        {props.textBlocks.map((block, i) => (
          <span key={i} style={block.style}>
            {block.text}
          </span>
        ))}
      </div> */}

      {/* {props.openFiles.map((file, index) => (
        <div key={file.name} className="note-display">
          {file.name === props.currentFile
            ? props.textBlocks.map((block, i) => (
              <span key={i} style={block.style}>{block.text}</span>
            ))
            : file.textBlocks.map((block, i) => (
              <span key={i} style={block.style}>{block.text}</span>
            ))
          }
        </div> 
      ))} */}

    </>
  )
};

export default TextDisplay;
