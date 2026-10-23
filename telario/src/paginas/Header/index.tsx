const Header = ({ titulo }: { titulo: string }) => {

    return (
        <header className="border border-success p-2 m-2">
            <p>{titulo}</p>
        </header>
    )
}

export default Header