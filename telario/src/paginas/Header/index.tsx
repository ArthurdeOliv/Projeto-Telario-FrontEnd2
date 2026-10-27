const Header = ({ titulo }: { titulo: string }) => {

    return (
        <header className="border border-success p-2 m-2">
            <h1>{titulo}</h1>
        </header>
    )
}

export default Header