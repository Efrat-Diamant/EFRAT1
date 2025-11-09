import React, { useState, useEffect } from 'react';
import '../TextEditorFolder/TextEditor.css'

const TextEditor = (props) => {
    const [searchChar, setSearchChar] = useState(""); // תו לחיפוש
    const [filesList, setFilesList] = useState([]);

    // useEffect(() => {
    //     if (!props.currentUser || !props.currentUser.notes) return;

    //     const keys = props.currentUser.notes.map(note => note.name); // מחזיר מערך של שמות הנוטים
    //     setFilesList(keys);
    // }, [props.currentUser, props.textBlocks]);

    // TextEditor.jsx
    useEffect(() => {
        // ודא ש-currentUser ו-notes קיימים, אחרת השתמש במערך ריק
        const notes = props.currentUser?.notes || [];

        if (notes.length === 0) {
            setFilesList([]);
            return;
        }

        const keys = notes.map(note => note.name);
        setFilesList(keys);
    }, [props.currentUser, props.textBlocks]);


    const deleteButtons = ["delete char", "delete word", "delete all"];

    //פונקציית שמירה ללוקל סטורג
    // const saveToLocalStorage = (selectedName, text) => {
    //     localStorage.setItem(selectedName, JSON.stringify(text));
    // }

    //כפתורי מחיקה
    const handleDelete = (type) => {
        let newBlocks = [...props.textBlocks];

        if (type === "delete char") {
            props.saveToHistory();
            newBlocks = newBlocks.slice(0, -1);
        } else if (type === "delete word") {
            while (newBlocks.length && newBlocks[newBlocks.length - 1].text !== " ") {
                newBlocks.pop();
            }
            newBlocks.pop();
            props.saveToHistory();
        } else if (type === "delete all") {
            props.saveToHistory();
            newBlocks = [];
        }

        // סנכרון תמידי בין textBlocks ל-openFiles
        props.setTextBlocks(newBlocks);
        props.setOpenFiles(prev =>
            prev.map(f =>
                f.name === props.currentFile ? { ...f, textBlocks: newBlocks } : f
            )
        );
    };

    // חיפוש המופע של התו האחרון וסימון זמני
    const highlightLastChar = () => {
        if (!searchChar) return alert("הכנס תו לחיפוש קודם!");

        const lastIndex = [...props.textBlocks]
            .map(b => b.text)
            .lastIndexOf(searchChar);

        if (lastIndex === -1) {
            alert("התו לא נמצא!");
            return;
        }

        const newBlocks = [...props.textBlocks];
        const originalStyle = newBlocks[lastIndex].style;

        newBlocks[lastIndex] = {
            ...newBlocks[lastIndex],
            style: { ...originalStyle, backgroundColor: "yellow" },
        };

        props.saveToHistory();
        props.setTextBlocks(newBlocks);
        props.setOpenFiles(prev =>
            prev.map(f =>
                f.name === props.currentFile ? { ...f, textBlocks: newBlocks } : f
            )
        );

        setTimeout(() => {
            props.saveToHistory();
            props.setTextBlocks(prev => {
                const reverted = [...prev];
                reverted[lastIndex] = {
                    ...reverted[lastIndex],
                    style: originalStyle,
                };
                return reverted;
            });
            props.setOpenFiles(prev =>
                prev.map(f =>
                    f.name === props.currentFile ? { ...f, textBlocks: newBlocks } : f
                )
            );
        }, 1000);
    };

    // החלפת כל התווים בתו חדש
    const replaceAllChars = () => {
        if (!searchChar) return alert("הכנס תו לחיפוש קודם!");
        const replaceChar = prompt(`הכנס תו חדש במקום "${searchChar}"`);
        if (!replaceChar) return;

        props.saveToHistory();
        const newBlocks = props.textBlocks.map(block =>
            block.text === searchChar
                ? { ...block, text: replaceChar }
                : block
        );

        props.setTextBlocks(newBlocks);
        props.setOpenFiles(prev =>
            prev.map(f =>
                f.name === props.currentFile ? { ...f, textBlocks: newBlocks } : f
            )
        );
    }

    return (
        <>
            {/* סרגל כלים */}
            <div className="keyboard-toolbar">
                {/* פתיחת פתק חדש מסלקט */}
                <select className="select-file"
                    value={props.currentFile || ""}
                    onChange={(e) => {
                        if (e.target.value === "open new file") {
                            const fileName = prompt("Enter file name:");
                            if (!fileName) return;
                            const notes = props.currentUser?.notes || [];
                            const existingNote = notes.find(n => n.name === fileName);

                            if (!existingNote) {//++++++++++++++++++++++++
                                // שמירת פתק חדש בלוקל סטורג'
                                props.setCurrentUser(prev => ({
                                    ...prev,
                                    notes: [
                                        ...prev.notes,
                                        { name: fileName, textBlocks: [], style: { ...props.textDesign } }
                                    ]
                                }));

                                props.setCurrentFile(fileName);

                                // הוספת הפתק החדש ל-openFiles
                                props.setOpenFiles(prev => [...prev, { name: fileName, textBlocks: [] }]);
                                props.setTextBlocks([]); // אתחול ה-textBlocks הנוכחי

                                alert(`File "${fileName}" saved successfully!`);
                            } else {
                                alert("This name already exists");
                            }
                            return;
                        }



                        const fileName = e.target.value;
                        if (!fileName) return;
                        const notes = props.currentUser?.notes || [];
                        const data = notes.find(n => n.name === fileName) || { textBlocks: [], style: {} };


                        props.setCurrentFile(fileName);
                        props.setTextBlocks(data)
                        // אם הפתק כבר קיים ב-openFiles, עדכני את הטקסט שלו
                        if (props.openFiles.some(f => f.name === fileName)) {
                            props.setOpenFiles(prev =>
                                prev.map(f =>
                                    f.name === fileName ? { ...f, textBlocks: data } : f
                                )
                            );
                        } else {
                            // פתק חדש – מוסיפים אותו ל-openFiles
                            props.setOpenFiles([...props.openFiles, { name: fileName, textBlocks: data }]);
                        }

                    }}
                >
                    <option value="">-- Open file --</option>
                    <option value="open new file">open new file</option>
                    {filesList.map((file, i) => (
                        <option key={i} value={file}>{file}</option>
                    ))}
                </select>



                {/* כפתורי עריכת וסגירת פתק */}
                
                {(props.openFiles || []).map((file, i) => (
                    <div
                        key={i}
                        className="note"
                    >
                        <button
                            className="edit-button"
                            key={`edit-${file.name}`}
                            onClick={() => {
                                props.setCurrentFile(file.name);
                                const selected = props.openFiles.find(f => f.name === file.name);
                                if (selected) props.setTextBlocks(selected.textBlocks); //+++++++++++++++

                            }}
                        >
                            ✏️
                        </button>
                        <button
                            className="close-button"
                            key={`close-${file.name}`}
                            onClick={() => {
                                const confirmSave = window.confirm(`Save changes to ${file.name}?`);
                                if (confirmSave) {
                                    props.setCurrentUser(prev => ({
                                        ...prev,
                                        notes: [
                                            ...(prev.notes || []),
                                            { name: file.name, textBlocks: file.textBlocks, style: { ...props.textDesign } } //+++++++++
                                        ]
                                    }));
                                    //saveToLocalStorage(file.name, file.textBlocks);
                                }
                                props.setOpenFiles(prev => prev.filter(f => f.name !== file.name));
                                if (props.currentFile === file.name) {
                                    props.setCurrentFile(null);
                                    props.setTextBlocks([]);
                                }

                            }}
                        >
                            ✖️
                        </button>
                    </div>
                ))}

                {/* כפתור שמירה בשם */}
                <button className="save-as-button" onClick={() => {
                    const fileName = prompt("Enter file name:");
                    const notes = props.currentUser?.notes || [];
                    const existingNote = notes.find(n => n.name === fileName);

                    if (!existingNote) {
                        props.setCurrentUser(prev => ({
                            ...prev,
                            notes: [
                                ...(prev.notes || []),
                                { name: fileName, textBlocks: props.textBlocks, style: { ...props.textDesign } }
                            ]
                        }));
                        //saveToLocalStorage(fileName, props.textBlocks);
                        props.setCurrentFile(fileName);
                        alert(`File "${fileName}" saved successfully!`);
                    } else {
                        alert("this name is alredy exist");
                    }
                }}>save as...</button>

                {/* כפתור שמירה */}
                <button className="save-button" onClick={() => {
                    if (!props.currentFile) {
                        alert("No file is currently open. Use 'Save As' first.");
                        return;
                    }
                    props.setCurrentUser(prev => ({
                        ...prev,
                        notes: [
                            ...(prev.notes || []),
                            { name: props.currentFile, textBlocks: props.textBlocks, style: { ...props.textDesign } }
                        ]
                    }));

                    //saveToLocalStorage(props.currentFile, props.textBlocks);
                    alert(`File "${props.currentFile}" saved successfully!`);
                }}>save</button>

                {/* כפתור רווח */}
                <button className="space-button" onClick={() => {
                    props.saveToHistory();
                    const newBlocks = [...props.textBlocks, { text: " ", style: { ...props.textDesign } }];
                    props.setTextBlocks(newBlocks);
                    props.setOpenFiles(prev =>
                        prev.map(f =>
                            f.name === props.currentFile ? { ...f, textBlocks: newBlocks } : f
                        )
                    );
                }}>Space</button>

                {/* בחירת פונט */}
                <select onChange={(e) =>
                    props.setTextDesign({ ...props.textDesign, fontFamily: e.target.value })
                }>
                    <option value="Times New Roman">Times New Roman</option>
                    <option value="Arial">Arial</option>
                    <option value="Courier New">Courier New</option>
                </select>

                {/* שינוי גודל הכתב */}
                <input
                    type="range"
                    min="10"
                    max="60"
                    value={parseInt(props.textDesign?.fontSize || "16px")}
                    onChange={(e) =>
                        props.setTextDesign({ ...props.textDesign, fontSize: `${e.target.value}px` })
                    }
                />

                {/* שינוי צבע הכתב */}
                <input
                    type="color"
                    onChange={(e) =>
                        props.setTextDesign({ ...props.textDesign, color: e.target.value })
                    }
                />

                {/* כפתור עיצוב על כל הטקסט */}
                <button
                    onClick={() => {
                        props.saveToHistory();
                        const newBlocks = props.textBlocks.map(block => ({
                            ...block,
                            style: { ...props.textDesign }
                        }));
                        props.setTextBlocks(newBlocks);
                        props.setOpenFiles(prev =>
                            prev.map(f =>
                                f.name === props.currentFile ? { ...f, textBlocks: newBlocks } : f
                            )
                        );
                    }}
                >
                    Style all text
                </button>

                {/* כפתור עיצוב מכאן והלאה */}
                <button
                    onClick={() => {
                        props.saveToHistory();
                        const index = props.textBlocks.length;
                        const newBlocks = props.textBlocks.map((block, i) =>
                            i >= index - 1 ? { ...block, style: { ...props.textDesign } } : block
                        );
                        props.setTextBlocks(newBlocks);
                        props.setOpenFiles(prev =>
                            prev.map(f =>
                                f.name === props.currentFile ? { ...f, textBlocks: newBlocks } : f
                            )
                        );
                    }}
                >
                    Style from here
                </button>

                {/* פעולות על תווים*/}
                <input
                    type="text"
                    maxLength="1"
                    placeholder="Enter char"
                    value={searchChar}
                    onChange={(e) => setSearchChar(e.target.value)}
                />

                <button onClick={highlightLastChar}>Find last</button>
                <button onClick={replaceAllChars}>Replace all</button>

            </div>

            {/* כפתור ביטול-undo */}
            <button onClick={() => {
                if (props.history.length === 0) return;
                const prevState = props.history[props.history.length - 1];
                props.setHistory(props.history.slice(0, -1));
                props.setTextBlocks(prevState);
                props.setOpenFiles(prev =>
                    prev.map(f =>
                        f.name === props.currentFile ? { ...f, textBlocks: prevState } : f
                    )
                );
            }}>
                Undo
            </button>

            {/* הצגת כפתורי מחיקה */}
            <div className="delete-text">
                {deleteButtons.map((btn, index) => (
                    <button key={index} onClick={() => handleDelete(btn)}>
                        {btn}
                    </button>
                ))}
            </div>
        </>
    )
}

export default TextEditor;





