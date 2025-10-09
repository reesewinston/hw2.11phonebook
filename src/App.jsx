import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-1234567' }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const addPerson = (event) => {
    event.preventDefault()

    const nameExists = persons.some(
      (person) => person.name.toLowerCase() === newName.toLowerCase()
    )

    if (nameExists) {
      alert(`${newName} is already added to phonebook`)
    } else {
      const personObject = {
        name: newName,
        number: newNumber
      }
      setPersons(persons.concat(personObject))
      setNewName('')
      setNewNumber('')
    }
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  return (
    <div style={{
      backgroundColor: '#ffc0cb',
      minHeight: '100vh',
      padding: '30px',
      fontFamily: 'Arial, sans-serif',
      color: '#4a004e'
    }}>
      <h2 style={{ textAlign: 'center', color: '#d63384' }}>💖 Phonebook 💖</h2>

      <form
        onSubmit={addPerson}
        style={{
          backgroundColor: '#ffe4ec',
          padding: '15px',
          borderRadius: '10px',
          width: '320px',
          margin: '0 auto',
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
        }}
      >
        <div style={{ marginBottom: '10px' }}>
          name:{' '}
          <input
            value={newName}
            onChange={handleNameChange}
            style={{
              padding: '6px',
              borderRadius: '5px',
              border: '1px solid #d63384',
              width: '100%'
            }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          number:{' '}
          <input
            value={newNumber}
            onChange={handleNumberChange}
            style={{
              padding: '6px',
              borderRadius: '5px',
              border: '1px solid #d63384',
              width: '100%'
            }}
          />
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            type="submit"
            style={{
              backgroundColor: '#d63384',
              color: 'white',
              border: 'none',
              padding: '8px 15px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            add
          </button>
        </div>
      </form>

      <h2 style={{ marginTop: '30px', textAlign: 'center', color: '#b30059' }}>Numbers</h2>
      <ul style={{ listStyleType: 'none', padding: 0, textAlign: 'center' }}>
        {persons.map(person => (
          <li
            key={person.name}
            style={{
              backgroundColor: '#ffe6f0',
              margin: '6px auto',
              padding: '8px',
              borderRadius: '5px',
              width: '240px'
            }}
          >
            {person.name} {person.number}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
