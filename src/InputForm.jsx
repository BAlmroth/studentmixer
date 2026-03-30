import { useRef, useState } from 'react'

export function InputForm({ onAdd }) {
    const [error, setError] = useState("")

    // Here ref shines! If we had used state for an input field, the component would re-render on every keystroke, but with useRef there's no re-render.
    const inputRef = useRef(null)

    function handleSubmit(e) {
        // No reload of page
        e.preventDefault()
        // UseRef returns an object with the single property "current". Value is because we're create a ref(erence) to an text field.
        const name = inputRef.current.value.trim()

        if (!name) {
            setError("Please enter a name")
            return
        }

        // Call the parent with the function, cleanup form and ref.
        onAdd(name)
        setError("")
        inputRef.current.value = ""
        inputRef.current.focus()
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input ref={inputRef} type="text" name="name" id="name" />
            <button type="submit">Add person</button>
            {error && <p>{error}</p>}
        </form>
    )
}