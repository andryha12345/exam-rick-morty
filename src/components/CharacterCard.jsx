import { formatStatus } from '../utils/formatStatus.js'

export default function CharacterCard({ character }) {
  return (
    <article>
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>Статус: {formatStatus(character.status)}</p>
      <p>Вид: {character.species}</p>
    </article>
  )
}
