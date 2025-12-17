
export default function ComponentCard({ data, onOpen }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <img src={data.thumbnailUrl} className="rounded mb-3" />
      <h2 className="text-xl font-semibold">{data.title}</h2>
      <p className="text-gray-600 text-sm mb-3">{data.shortDescription}</p>
      <div className="flex justify-between">
        <button onClick={onOpen} className="text-blue-600 hover:underline">
          View Details
        </button>
        <a href={data.downloadUrl} className="bg-blue-600 text-white px-3 py-1 rounded">
          Download
        </a>
      </div>
    </div>
  )
}
