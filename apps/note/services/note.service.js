import { storageService } from '../../../services/async-storage.service.js'
import { utilService } from '../../../services/util.service.js'

const demoNotes = [
    {
        id: 'n101',
        createdAt: Date.now(),
        type: 'NoteTxt',
        isPinned: true,
        style: {
            backgroundColor: '#ffffff'
        },
        info: {
            txt: 'Welcome to Appsus!'
        }
    },
    {
        id: 'n102',
        createdAt: Date.now() - 1000,
        type: 'NoteTxt',
        isPinned: false,
        style: {
            backgroundColor: '#fff8b3'
        },
        info: {
            txt: 'Learn React and build cool apps'
        }
    },
    {
        id: 'n103',
        createdAt: Date.now() - 2000,
        type: 'NoteTxt',
        isPinned: false,
        style: {
            backgroundColor: '#d7f9e9'
        },
        info: {
            txt: 'Remember to commit your work'
        }
    },
    {
        id: 'n104',
        createdAt: Date.now() - 3000,
        type: 'NoteImg',
        isPinned: false,
        style: {
            backgroundColor: '#e8f0fe'
        },
        info: {
            url: 'https://picsum.photos/300/200',
            title: 'A nice picture'
        }
    },
    {
        id: 'n105',
        createdAt: Date.now() - 4000,
        type: 'NoteTodos',
        isPinned: false,
        style: {
            backgroundColor: '#fce8e6'
        },
        info: {
            title: 'Things to do',
            todos: [
                { txt: 'Learn React', isDone: false },
                { txt: 'Build Appsus', isDone: false },
                { txt: 'Commit my work', isDone: true }
            ]
        }
    }
]

const NOTES_KEY = 'notesDB'
_createData()

export const noteService = {
    query,
    post,
    remove,
    update,
    put,
}

function query() {
    return storageService.query(NOTES_KEY)
}

function post(note){
    return storageService.post(NOTES_KEY, note)
}

function remove(noteId){
    return storageService.remove(NOTES_KEY, noteId)
}

function update(note) {
    return storageService.put(NOTES_KEY, note)
}

function put(note) {
    return storageService.put(NOTES_KEY, note)
}

function _createData() {
    let notes = utilService.loadFromStorage(NOTES_KEY)
    if (!notes || !notes.length) {
        notes = demoNotes
        utilService.saveToStorage(NOTES_KEY, notes)
    }
}