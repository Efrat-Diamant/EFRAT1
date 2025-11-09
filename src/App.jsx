import React, { useState } from 'react'
import './App.css';
import ContactApp from './components/contact/ContactApp.jsx';
import NoteManagementApp from './components/noteManagement/NoteManagementApp.jsx'



function App() {
  const[isUserContact,setIsUserContact]=useState({})
  return (
    <>
      <ContactApp setIsUserContact={setIsUserContact}/>
      {isUserContact && <NoteManagementApp />}
{      console.log("fdfdef")
}      
    </>
  );
}

export default App;



// currentUser = {
//   name: "שם המשתמש",
//   notes: [
//     {
//       name:"" ,textBlocks: [...],   // המערך של הבלוקים (כל בלוק: {text, style})
//     },
//     // ניתן להוסיף נוטים נוספים
//   ]
// }








// import { useState } from 'react'
// import './App.css'
// import TextDisplay from './components/noteManagement/textDisplayFolder/TextDisplay'
// import TextEditor from './components/noteManagement/textEditorFolder/TextEditor'
// import KeyBoard from './components/noteManagement/keyBoardFolder/KeyBoard'

// function App() {
//   const [textBlocks, setTextBlocks] = useState([]);
//   const [currentKeyboard, setCurrentKeyboard] = useState("hebrew");
//   const [history, setHistory] = useState([]);
//   const [openFiles, setOpenFiles] = useState([]);
//   const [currentFile, setCurrentFile] = useState(null);


//   const [textDesign, setTextDesign] = useState({
//     fontFamily: "Times New Roman",
//     color: "black",
//     fontSize: "20px"
//   });

//   // const saveToHistory = () => {
//   //   setHistory(prev => [...prev, textBlocks]);
//   // };

//   const saveToHistory = () => {
//     setHistory(prev => [...prev, JSON.parse(JSON.stringify(textBlocks))]);
//   };




//   return (
//     <>
//       <TextDisplay
//         setTextBlocks={setTextBlocks}
//         textBlocks={textBlocks}
//         setOpenFiles={setOpenFiles}
//         openFiles={openFiles}
//       />
//       <TextEditor
//         textBlocks={textBlocks}
//         setTextBlocks={setTextBlocks}
//         textDesign={textDesign}
//         setTextDesign={setTextDesign}
//         saveToHistory={saveToHistory}
//         setHistory={setHistory}
//         history={history}
//         setOpenFiles={setOpenFiles}
//         openFiles={openFiles}
//         setCurrentFile={setCurrentFile}
//         currentFile={currentFile}
//       />
//       <KeyBoard
//         setTextBlocks={setTextBlocks}
//         currentKeyboard={currentKeyboard}
//         setCurrentKeyboard={setCurrentKeyboard}
//         textDesign={textDesign}
//         saveToHistory={saveToHistory}
//         setHistory={setHistory}
//         history={history}
//         setCurrentFile={setCurrentFile}
//         currentFile={currentFile}
//         setOpenFiles={setOpenFiles}
//         openFiles={openFiles}
//       />
//     </>
//   )
// }

// export default App





