import React, { useState, useEffect } from 'react';
import Register from './Register';
import Login from './Login';
import TextEditor from '../noteManagement/textEditorFolder/TextEditor';
import TextDisplay from '../noteManagement/textDisplayFolder/TextDisplay';
import './ContactApp.css';

function ContactApp(props) {

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('users', JSON.stringify(users));
    }
  }, [users, currentUser]);

  // const handleLogin=() => {

  // }

  const handleLogout = () => {
    if (!currentUser) return;

    localStorage.setItem('users', JSON.stringify(updatedUsers));

    setCurrentUser(null);
  };

  if (!currentUser) {
    return (
      <div>
        <Register onRegister={(user) => props.setIsUserContact(user)} />
        <Login onLogin={(user) => props.setIsUserContact(user)} />
      </div>
    );
  }

  return (
    <div>
      <h2>שלום, {currentUser.name}</h2>
      <button onClick={handleLogout}>התנתקות</button>
      {/* <TextEditor 
        currentUser={currentUser} 
        setCurrentUser={setCurrentUser}
        textBlocks={textBlocks}
        setTextBlocks={setTextBlocks}
        textDesign={textDesign}
        setTextDesign={setTextDesign}
        saveToHistory={saveToHistory}
        setHistory={setHistory}
        history={history}
        setOpenFiles={setOpenFiles}
        openFiles={openFiles}
        setCurrentFile={setCurrentFile}
        currentFile={currentFile}
      />
      <TextDisplay 
        currentUser={currentUser}
        openFiles={openFiles}
      /> */}
    </div>
  );
}

export default ContactApp;






// import { useState } from 'react';
// import './ContactApp.css'
// import Register from './Register';
// import Login from './LogIn';
// import TextEditor from '../noteManagement/textEditorFolder/TextEditor';

// function ContactApp() {
//   const [currentUser, setCurrentUser] = useState(localStorage.getItem('currentUser'));
//   const handleLogout = () => {
//     localStorage.getItem(currentUser)
//     localStorage.removeItem('currentUser');
//     setCurrentUser(null);
//   };

//   if (!currentUser) {
//     return (
//       <div>
//         {/* {localStorage.setItem("users", [])} */}
//         <Register onRegister={setCurrentUser} />
//         <Login onLogin={setCurrentUser} />
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2>שלום, {currentUser}</h2>
//       <button onClick={handleLogout}>התנתקות</button>
//       <TextEditor currentUser={currentUser} />
//     </div>
//   );
// }

// export default ContactApp;
