
export default function Modal({ data, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-xl max-w-lg w-full p-6">
        <h2 className="text-2xl font-bold mb-3">{data.title}</h2>
        <p className="mb-4">{data.fullDescription}</p>
        <div className="flex justify-end gap-3">
          <a href={data.downloadUrl} className="bg-blue-600 text-white px-4 py-2 rounded">
            Download
          </a>
          <button onClick={onClose} className="border px-4 py-2 rounded">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
