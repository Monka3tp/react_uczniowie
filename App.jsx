import {use, useRef, useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

function App() {
    const [students, setStudents] = useState([
        {
            "id": 1,
            "name": "Andrzej",
            "status": true,
            "img": "awatar_2.jpg"
        },
        {
            "id": 2,
            "name": "Karolina",
            "status": false,
            "img": "awatar_1.jpg"
        },
        {
            "id": 3,
            "name": "Anna",
            "status": null,
            "img": "awatar_8.jpg"
        }
    ])

    function addStudent(name, status){
        let newStatus = undefined;
        if (status === "1"){
            newStatus = true;
        }
        else if (status === "0"){
            newStatus = false;
        }
        setStudents([...students,{
            "id": students.length,
            "name": name,
            "status": newStatus
        }])
    }

    function getStatusBadge(status) {
        if (status === true) {
            return <span className="badge text-bg-success">Obecny</span>
        } else if (status === false) {
            return <span className="badge text-bg-danger">Nieobecny</span>
        } else {
            return <span className="badge text-bg-secondary">Nieznany</span>
        }
    }

    function setStatus(id, status){
        const newStudents = students.slice(); //kopia tablicy
        for(const student of newStudents){ //szukam elementu
            if (student.id === id) { //jesli zgadza sie id
                student.status = status; // aktualizuje status
                break; //koniec
            }
        }
        setStudents(newStudents); //aktualizacja stanu

    }

    const [showStudenst, setShowStudents] = useState(null)
    const studentsFiltered = students.filter(student => {
        switch (showStudenst){
            case null:
                return true;
            case true:
                return student.status === true;
            case false:
                return student.status === false
        }
    })

    return (
        <>
            <div className="container">
                <AddStudent addStudent={addStudent} />

                <h1>Lista obecnosci <div className="btn btn-primary" data-bs-toggle="modal"
                                         data-bs-target="#addStudent">Dodaj </div></h1>
                <div className='mb-4'>
                    <span className={'badge rounded-pill text-bg-' + (showStudenst === null ? "primary" : "light")} onClick={() => setShowStudents(null)}>Wszyscy</span>
                    <span className={'badge rounded-pill text-bg-' + (showStudenst === true ? "primary" : "light")} onClick={() => setShowStudents(true)}>Tylko obecni</span>
                    <span className={'badge rounded-pill text-bg-' + (showStudenst === false ? "primary" : "light")} onClick={() => setShowStudents(false)}>Tylko nieobecni</span>
                </div>

                {studentsFiltered.length === 0 ? <NoStudents/> :


                    <table className="table">
                        <thead>
                        <tr>
                            <th scope="col">Imię</th>
                            <th scope="col">Status</th>
                            <th scope="col">Akcje</th>
                        </tr>
                        </thead>
                        <tbody>
                        {studentsFiltered.map(s => <tr key={s.id}>
                            <td><img src={s.img} alt="" style={{height: "3em"}} className="rounded-5"/> {s.name} </td>
                            <td>{getStatusBadge(s.status)}</td>
                            <td>
                                {(s.status === false || s.status === null) && <button className="btn btn-success mx-2" onClick={() => setStatus(s.id, true)}>Ustaw obecny</button>}
                                {(s.status === true || s.status === null) && <button className="btn btn-danger mx-2" onClick={() => setStatus(s.id, false)}>Ustaw nieobecny</button>}
                            </td>
                        </tr>)}
                        </tbody>
                    </table>
                }
            </div>


        </>
    )
}

export default App

function NoStudents() {
    return <div className="d-flex border rounded" style={{textAlign: 'center'}}>
        <div className="align-content-center" style={{margin: '0 auto'}}>
            <i className="bi bi-emoji-frown" style={{fontSize: '100px'}}></i>
            <p>Brak uczniów</p>
        </div>
    </div>
}


function AddStudent({addStudent}) {
    const [name, setName] = useState("");
    const statusRef = useRef();

    function handleSubmit(event) {
        event.preventDefault()
        addStudent(name, statusRef.current.value)
    }



    return <div className="modal fade" id="addStudent" tabIndex="-1" aria-labelledby="exampleModalLabel"
                aria-hidden="true">
        <div className="modal-dialog">


            <form onSubmit={handleSubmit}>
            <div className="modal-content">
                <div className="modal-header">
                    <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Imię</label>
                            <input type="text" name="name" id="name" className="form-control" value={name}
                                   onChange={(e)=> setName(e.target.value)} required/>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="status">Status obecności</label>
                            <select name="status" id="status" className="form-control" ref={statusRef}>
                                <option value="1">Obecny</option>
                                <option value="0">Nieobecny</option>
                                <option value="-1">Nieznany</option>
                            </select>
                        </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Zamknij</button>
                    <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">Dodaj</button>
                </div>
                </div>
            </form>
        </div>
    </div>
}