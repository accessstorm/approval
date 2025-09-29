import { formatDistanceToNow } from 'date-fns'

const RequestCard = ({ request }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'Approved':
        return 'bg-green-100 text-green-800'
      case 'Rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return '⏳'
      case 'Approved':
        return '✅'
      case 'Rejected':
        return '❌'
      default:
        return '📋'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{getStatusIcon(request.status)}</span>
          <div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
              {request.status}
            </span>
            <p className="text-sm text-gray-500 mt-1">
              {formatDistanceToNow(new Date(request.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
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
          <p className="text-gray-900 text-sm">{request.infoText}</p>
        </div>

        {request.status === 'Rejected' && request.rejectionReason && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-1">Rejection Reason</h3>
            <p className="text-red-600 text-sm bg-red-50 p-2 rounded">{request.rejectionReason}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RequestCard
