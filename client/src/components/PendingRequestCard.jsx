import { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'

const PendingRequestCard = ({ request, onApprove, onReject }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">⏳</span>
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                Pending
              </span>
              <p className="text-sm text-gray-500 mt-1">
                {formatDistanceToNow(new Date(request.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <span className="text-xl">{isExpanded ? '−' : '+'}</span>
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-1">Drive Link</h3>
            <a
              href={request.driveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 text-sm break-all"
            >
              {request.driveLink}
            </a>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-1">Information</h3>
            <p className="text-gray-900 text-sm line-clamp-2">{request.infoText}</p>
          </div>

          {isExpanded && (
            <div className="pt-4 border-t border-gray-200">
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Full Information</h3>
                <p className="text-gray-900 text-sm bg-gray-50 p-3 rounded">{request.infoText}</p>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={onApprove}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Approve
                </button>
                <button
                  onClick={onReject}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PendingRequestCard
