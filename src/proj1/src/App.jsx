const App = () => {
    const friends = [
        { name: 'Leevi', age: 4 },
        { name: 'Venla', age: 10 },
    ]

    return (
        <div>
            <p>{friends[0]}</p>
            <p>{friends[1]}</p>
        </div>
    )
}

export default App




