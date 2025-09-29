export default function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by title..."
      onChange={(e) => onSearch(e.target.value)}
      className="border rounded-lg p-2 w-full"
    />
  )
}
