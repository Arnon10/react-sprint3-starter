import { storageService } from '../../../services/async-storage.service.js'
import {utilService } from '../../../services/util.service.js'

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
    }
]

const NOTES_KEY = 'notesDB'
_createData()

export const noteService = {
    query,

}

function query() {
    return storageService.query(NOTES_KEY)
}


function _createData(){
    let notes = utilService.loadFromStorage(NOTES_KEY)
    if(!notes || !notes.length) {
        notes = demoNotes
        utilService.saveToStorage(NOTES_KEY, notes)
    }
}