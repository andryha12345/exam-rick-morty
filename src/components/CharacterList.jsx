import CharacterCard from './CharacterCard.jsx'

export default function CharacterList({ characters }) {
  if (characters.length === 0) {
    return <p>Нічого не знайдено</p>
  }

  return (
    <section>
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </section>
  )
}
